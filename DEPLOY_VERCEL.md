# ProductVis V013 su Vercel

Estrai l’archivio. Nella cartella **productvis** trovi il progetto Vite con i sorgenti, le licenze, i test, il lockfile e una copia già compilata in `dist/client`.

## Configurazione

Se usi il repository esistente, la radice del progetto deve contenere direttamente `package.json`, `src` e `vercel.json`. Mantieni l’eventuale collegamento Git locale e copia il contenuto della cartella estratta. Verifica le modifiche con un deploy di anteprima.

| Impostazione | Valore |
| --- | --- |
| Framework | Vite |
| Runtime | Node.js 22 |
| Install | `npm ci` |
| Build | `npm run build:vercel` |
| Output | `dist/client` |
| Variabili d’ambiente | Nessuna |

Per verificare la versione locale esegui questi comandi dalla radice.

```sh
npm ci
npm test
npm run build:vercel
npm run preview
```

Per una copia HTML autonoma usa `npm run build:offline`. Puoi aprire `dist/ProductVis-V013.html` con un doppio clic in un browser con WebGL 2 e DecompressionStream.

## Controlli prima della pubblicazione

- Prova **Libreria 3D → Sunglasses → Usa modello**. Se il sito usa una Content Security Policy personalizzata, la direttiva `connect-src` deve consentire `https://raw.githubusercontent.com` e `https://dl.polyhaven.org` per l’importazione di un nuovo GLB online.
- Da **Avanzate → ENV** scegli **Eclipse** o **Borealis**. Usa **Applica luce e camera**. In **CAM** prova il movimento **Arco**.
- Con **Progetto → Salva copia** crea un .pvis e riaprilo. Controlla il modello e i crediti. Con **Esporta → Frame PNG** prova i formati orizzontale e verticale.
- Su un dispositivo poco potente puoi selezionare **Fluida** per ridurre il carico. Questa modalità sospende anche riflessi planari, bloom e profondità di campo.

Le licenze dei modelli sono in [licenses/MODEL.md](licenses/MODEL.md) e [licenses/ONLINE.md](licenses/ONLINE.md). La NSX demo di Ddiaz Design è distribuita con licenza CC BY-NC-SA 4.0. Le altre due raccolte sono documentate in [licenses/EXTRA.md](licenses/EXTRA.md). Le mappe per l’illuminazione sono incluse in [licenses/HDRI.md](licenses/HDRI.md) con link alle fonti CC0.
