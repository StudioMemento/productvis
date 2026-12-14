import { Box3, Matrix4, Vector3, MathUtils } from 'three';
import { validateTransform } from './modelTransform.js';

export function applyModelTransform(group, transform) {
  const t = validateTransform(transform);
  group.position.set(t.x, t.y, t.z);
  group.rotation.set(MathUtils.degToRad(t.rx), MathUtils.degToRad(t.ry), MathUtils.degToRad(t.rz));
  group.scale.setScalar(t.scale);
  group.updateWorldMatrix(true, true);
}

export function worldBounds(model) {
  model.updateWorldMatrix(true, true);
  return new Box3().setFromObject(model);
}

export function placementAction(transform, bounds, action, ground = 0) {
  const t = validateTransform(transform);
  if (!bounds || bounds.isEmpty()) return t;
  if (action === 'center') {
    const center = bounds.getCenter(new Vector3());
    t.x -= center.x; t.z -= center.z;
  }
  if (action === 'ground') t.y += ground - bounds.min.y;
  return validateTransform(t);
}

// Apply a world-space vertical correction in the animated group's parent space.
// This keeps the chosen support height even with a rotated, scaled placement.
export function keepModelHeight(product, model, height) {
  const delta = height - lowestVertex(model);
  if(!Number.isFinite(delta)||Math.abs(delta)<1e-8)return;
  const inverse = product.parent ? product.parent.matrixWorld.clone().invert() : new Matrix4();
  const origin = new Vector3().applyMatrix4(inverse);
  product.position.add(new Vector3(0, delta, 0).applyMatrix4(inverse).sub(origin));
  product.updateWorldMatrix(true, true);
}

// A rotated local bounding box can have an empty corner below the mesh.
// Evaluate only the Y row of each world transform, including indexed ranges,
// morphs, skinning and instances. The common path runs only on pose changes.
export function lowestVertex(root){
  root.updateWorldMatrix(true,true);
  let min=Infinity;
  const local=new Matrix4(),world=new Matrix4(),p=new Vector3();
  root.traverseVisible(mesh=>{
    if(!mesh.isMesh||mesh.material?.visible===false)return;
    const g=mesh.geometry, pos=g?.attributes?.position;
    if(!pos)return;
    const {index,drawRange}=g,first=drawRange.start,end=Math.min(first+drawRange.count,index?index.count:pos.count);
    const deformation=mesh.isSkinnedMesh||mesh.morphTargetInfluences?.some(x=>x!==0);
    if(mesh.isSkinnedMesh)mesh.skeleton.update();
    for(let n=0;n<(mesh.isInstancedMesh?mesh.count:1);n++){
      if(mesh.isInstancedMesh){mesh.getMatrixAt(n,local);world.multiplyMatrices(mesh.matrixWorld,local);}
      const e=(mesh.isInstancedMesh?world:mesh.matrixWorld).elements;
      const x=e[1],y=e[5],z=e[9],d=e[13];
      if(!deformation&&!pos.normalized&&!pos.isInterleavedBufferAttribute&&pos.itemSize===3){
        const arr=pos.array,indices=index?.array;
        for(let i=first;i<end;i++){
          const j=3*(indices?indices[i]:i);
          const height=x*arr[j]+y*arr[j+1]+z*arr[j+2]+d;
          if(height<min)min=height;
        }
      }else for(let i=first;i<end;i++){
        mesh.getVertexPosition(index?index.getX(i):i,p);
        min=Math.min(min,p.x*x+p.y*y+p.z*z+d);
      }
    }
  });
  return Number.isFinite(min)?min:worldBounds(root).min.y;
}
