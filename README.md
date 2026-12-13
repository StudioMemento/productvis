# ProductVis · Proposta per la scheda Avanzate

ProductVis si apre in modalità semplice. Puoi provare la scena demo o caricare un modello con **Carica GLB**. Su telefono il comando è l’icona di caricamento accanto al logo. Puoi anche trascinare un file GLB o un progetto `.pvis` sulla scena.

Tocca **Sparkle** sopra LIGHT per variare insieme tutti gli elementi sbloccati. Tocca una delle cinque icone per cambiare solo quell’elemento. Trascina l’icona verso l’alto per aumentare l’intensità della variazione e verso il basso per ridurla.

Il chevron in alto a destra apre e chiude i controlli avanzati. Tornando alla vista semplice conservi la scheda, la scena e le regolazioni. Il progetto include le funzioni delle revisioni precedenti, documentate nelle rispettive note storiche.

## Avvio

Con Node.js 22 o successivo:

```sh
npm ci
npm run dev -- --host 0.0.0.0
```

Aprire l'indirizzo indicato da Vite in un browser con WebGL 2 disponibile. I file del prodotto vengono elaborati localmente dal browser; il prototipo non richiede account o backend.

La cartella `dist/client` contiene anche la build statica. Va servita via HTTP: l'apertura diretta di `index.html` come file locale non carica correttamente moduli e modello.

```sh
npm run build:vercel
npm run preview -- --host 0.0.0.0
npm test
```

## Ottimizzazioni

Il motore 3D si carica dopo la UI. La scena ferma si ridisegna solo quando necessario; movimento, particelle visibili e interazioni mantengono il rendering attivo. Cambiare finestra sospende i frame. La qualità Auto limita i pixel interni a circa 2 milioni, Fluida a 1 milione, Alta a 4 milioni.

Le immagini di riserva WebP si caricano solo quando WebGL non è disponibile. Viene montata soltanto la pagina attiva, con un’unica area di scroll locale. Il font comprende il sottoinsieme latino; altri alfabeti usano il font di sistema. Dettagli e misure in `OPTIMIZATION.md`.

## Assi, delta e controlli tattili

Nella vista semplice, **MAT, ENV, LIGHT, CAM, FX** controllano materiale, ambiente, luci, camera ed effetti. Il riempimento di ogni icona indica il delta da 0 a 100%. La percentuale esatta compare durante il trascinamento. Un tocco sull’etichetta seleziona la scheda da usare nel pannello avanzato. Sotto ogni etichetta trovi il lucchetto e il ripristino.

## Pannello avanzato

Icona e nome dei cinque assi aprono la sezione corrispondente. La barra è unica anche su desktop. Per creare una variante della sola camera, seleziona CAM e premi **Varia CAM**. Per regolare l’intensità, trascina quel pulsante in verticale oppure premi Δ e modifica il valore. Accanto trovi il lucchetto e il ripristino dell’asse. Lo Sparkle al centro della scena agisce sugli assi sbloccati.

Le intestazioni mostrano i valori principali. Toccale per aprire o chiudere ogni gruppo. **Apri tutte le sezioni** espande i parametri della scheda in uso. Il pannello ricorda i gruppi e la posizione di scorrimento durante la sessione.

- In **MAT** puoi scegliere la parte del modello senza uscire dalla scheda. Il collegamento Superfici apre anche l’elenco completo in Modello.
- In **CAM** trovi la profondità di campo in Fuoco, condivisa con FX. La sezione Movimento include Ritmo, Percorso e il collegamento al Playblast.
- In alto trovi **Modello**, **Progetto**, **Esporta** e Schermo intero. Progetto si apre sui comandi Salva copia e Apri. Per tornare alla scheda creativa precedente, usa il comando Torna oppure tocca di nuovo lo strumento attivo.
- Per ridimensionare il pannello usa la maniglia, a sinistra su desktop e in alto su telefono, oppure scegli Progetto → Workspace.

## Cronologia e variazioni

La **cronologia** è centrata in alto. Le tacche a sinistra indicano gli stati precedenti, quelle a destra gli stati recuperabili. Trascina verso destra per tornare indietro e verso sinistra per avanzare. Puoi anche toccare una tacca, usare le frecce o azionare la rotella. La scena cambia al rilascio o dopo 140 ms di pausa della rotella. Escape annulla il gesto. La cronologia conserva fino a 80 modifiche. Una nuova modifica dopo Annulla cancella le modifiche successive.

La vista 3D semplice tiene conto dello spazio occupato dalla barra superiore e dai pulsanti in basso. Le impostazioni salvate della camera e la proiezione di registrazione restano indipendenti da questo adattamento.

Il delta locale parte da 100, il globale da 35. Sparkle usa `delta effettivo = delta globale × delta asse / 100` sui soli assi sbloccati. Il tap locale usa esclusivamente il delta dell’asse. Zero, tutti gli assi bloccati o nessuna superficie idonea producono un vero no-op. I lucchetti proteggono dalle generazioni; i controlli manuali rimangono disponibili. Delta e lock sono salvati nel `.pvis`, ma restano fuori dalla history.

A delta effettivo basso (<40) si rifinisce il setup corrente; da 40 si reinterpretano finiture, rig e FX nello stesso stage; da 70 ENV e CAM possono esplorare un nuovo stage e una nuova inquadratura. La generazione combina palette, rapporti key/fill/rim, ottiche e movimenti contenuti. L’esposizione appartiene a CAM; FX preserva il DOF. Cambiare ENV non reinquadra CAM né riavvia movimento o scie.

- **MAT:** superficie selezionata, colori, finiture, PBR, ottica ed emissione. Il random modifica solo una superficie opaca idonea, conservando alpha, UV e gli altri materiali.
- **ENV:** Amber Halo, Water, Cloud, Aurora, Dust, Void, Cube, Studio, Rain, Ring, Velocity Lines. Stage modulari, atmosfera, palette, composizione e flusso ambientale. I progetti legacy migrano gli stage ritirati conservando gli altri assi.
- **LIGHT:** 13 rig studio, incluso Halo Studio; key/fill/rim, direzione, altezza, morbidezza, temperatura, colori, ambiente e riflessi.
- **CAM:** inquadratura, ottica, esposizione, fuoco, bokeh e movimento di presentazione.
- **FX:** effetti di superficie, particelle e scie; mix, trasporto, parametri avanzati e post-produzione.

La **mesh** contiene modello, trasformazioni, superfici, facce/alpha, UV, Ispeziona e clip GLB. L’**ingranaggio** contiene rendering, qualità, MSAA, FPS, adattamento e progetto `.pvis`. Il **rec-square** contiene PNG, sfondo alpha e playblast. Le impostazioni rimangono in memoria cambiando pagina.

Ogni generazione e reset è una sola modifica annullabile. Reset cambia solo l’asse scelto, anche se bloccato, conservando delta e lucchetto. MAT ripristina il look originale della superficie; CAM ripristina ripresa e movimento; FX conserva il master Post e il DOF. Un reset senza cambiamenti non aggiunge history. Il random preserva trasformazioni, clip native, qualità, sezioni e alpha. Il movimento ridotto si applica solo agli assi generati.

Knob: drag verticale, frecce, Home/End; Shift per regolazioni fini e numero modificabile nei pannelli. Delta: drag, frecce, Page Up/Down, Home/End. Tab: tap, frecce orizzontali, Home/End. History: frecce, Page Up/Down, Home/End. Shortcut: `1–5` assi, `H` modalità semplificata, `Spazio` trasporto, `Ctrl/Cmd Z` annulla, `Ctrl/Cmd Shift Z` e `Ctrl/Cmd Y` ripeti.

I numeri si editano nell’unità visibile: 25% si scrive 25, la virgola e il punto decimale sono accettati. Un valore fuori intervallo mostra un errore senza applicarsi. Invio conferma una volta; Escape annulla e restituisce il focus. Anche i drag lunghi restano una sola modifica; un gesto annullato o tornato al valore iniziale conserva il ramo redo.

Il titolo della scheda resta visibile durante lo scorrimento. Il delta locale ha un’alternativa numerica nel titolo; delta globale e dimensione del pannello hanno controlli a tap in Progetto. L’orbita conserva pannello e scroll. Il picking apre MAT solo se le proprietà sono già aperte.

Il progetto segnala le modifiche rispetto all’ultima apertura o copia. Demo, importazione GLB, apertura .pvis e ricaricamento del 3D chiedono come gestire il lavoro modificato. **Salva copia** crea il file e avvia il download; l’app non può attestare che sia stato conservato sul dispositivo. Il salvataggio non cancella la history.

## Effetti sul prodotto

Gli shader modificano la resa senza riscrivere texture o materiali salvati. Il ripristino rimuove gli effetti; i progetti precedenti partono senza shader attivi. Punti, dispersioni e scie seguono le mesh animate e i ritagli alpha della texture colore. Ghost echo usa sagome puntinate delle pose precedenti; Ribbon registra il movimento reale del prodotto. La sola orbita della camera non crea scie. I filamenti avvolgono l’ingombro del prodotto, senza simulazione fisica.

Pausa e fase sono indipendenti dalle clip GLB. Il .pvis conserva la fase attuale; il playblast valuta il tempo shader ed alla fine ripristina anche la storia delle scie. Densità e risorse hanno limiti inferiori su mobile e mesh deformate. Nessuna nuova dipendenza, texture o pass fullscreen; i parametri non ricreano i campioni della superficie. Prestazioni e resa WebGL richiedono comunque collaudo su dispositivo reale.

## Modello nello spazio

In **Modello**, Carica modello sostituisce il modello attivo; Demo ripristina la NSX. L’importazione conserva i materiali originali e normalizza la dimensione massima a 4.7 unità di scena: i valori di posizione sono unità normalizzate, non metri. Le tre sezioni sempre visibili Posizione / Rotazione / Scala espongono knob tattili e valori modificabili. Posizione ±10, rotazione ±180°, scala 0.1–3×. La scala è uniforme per conservare le proporzioni.

Centra allinea l’ingombro reale agli assi X/Z; Appoggia porta la parte inferiore sul piano della scena, dopo eventuali rotazioni. Inquadra ritrova l’intero modello nella vista Hero, anche dopo spostamento o ridimensionamento. Reset ripristina la posa e ferma l’animazione. Le trasformazioni mettono in pausa il movimento, sono annullabili e si salvano nel `.pvis`; sparkle le conserva. Sostituire il modello le azzera, mentre aprire un progetto le ripristina. I vecchi file restano compatibili.

## Lookdev

L'hover sul modello mostra un piccolo rombo/crosshair e soltanto il nome della superficie, senza il suffisso UV1. Il click (tap su touch) seleziona la superficie e il contesto MAT, conservando la modalità semplificata. MAT mostra il materiale; i canali disponibili sono in Modello → Coordinate UV. Se un materiale è condiviso, le modifiche valgono per tutte le mesh che lo usano. Non è un editor di unwrap o di singole isole UV.

Finiture e colori usano campioni circolari compatti. Overlay, rugosità, metallo, vernice e rilievo sono raccolti in una griglia. Facce Esterno / Due lati / Interno, modalità alpha Solido / Taglio / Blend, opacità e soglia sono in Modello, riferiti alla superficie selezionata. Ottica ed emissione espandono trasmissione, IOR, spessore ed emissione. Le proprietà non supportate sono disabilitate. Lo sfondo della UI usa un solo livello di blur reale con maschera alpha non lineare, senza attenuazione della luminosità o pannello colorato.

Nel modello NSX tutti i materiali risultano già double-sided. Le texture ritagliate di interni, cerchi e decal erano marcate Blend: vengono trattate come ritagli alpha con scrittura della profondità, evitando la sovrapposizione da ordinamento trasparente. I tre materiali di vetro mantengono il blending; i modelli GLB importati conservano la propria configurazione. La selezione attraversa i pixel trasparenti dei ritagli usando il canale UV corrente. Le texture sorgenti vengono lette una volta e memorizzate; il viewport non viene letto. Il confronto visivo finale resta da eseguire con WebGL attivo.


**Ispeziona**, nella riga tecnica superiore, usa tre toggle esclusivi: Wire (wireframe triangolato), Mix (overlay) e Normali. Spegnere la vista attiva ripristina PBR. Abilita gli assi X/Y/Z e sposta ogni taglio; Piano elimina un lato invertibile, Fascia mantiene un intervallo e permette tre fasce simultanee. Le guide sono facoltative. Sono sezioni aperte, senza superfici di chiusura o modifica della geometria.

**Post** limita il Bloom a **0.1**, anche tramite valore numerico. Preset e random rispettano lo stesso massimo; i vecchi progetti vengono limitati al caricamento, incluso l’eventuale override delle revisioni precedenti. Il knob permette incrementi di 0.005.

L’**ombra di contatto** viene proiettata dalla parte inferiore del modello sul piano o sul basamento. Tiene conto dei ritagli alpha e si attenua se il prodotto è sollevato. Sul cubo è ritagliata ai bordi del basamento e scompare quando il modello è fuori dalla sua superficie. È nascosta in Void, Alpha, viste diagnostiche e durante le sezioni. La proiezione è in cache: camera e luci non la ricalcolano, la rotazione del prodotto sì. Non è una simulazione completa di occlusione ambientale.

**Sfondo alpha** nasconde ambiente, basamento e pavimento nel render e nel PNG; il motivo a scacchi appartiene soltanto alla UI. Bloom e DOF vengono sospesi per conservare il canale alpha, e riprendono dalle regolazioni precedenti disattivando Alpha. DOF è sospeso anche durante il taglio; le guide non vengono esportate. Non è un export vettoriale o della mesh.

**MSAA** regola entrambi i render target HDR: Auto, Off, 2×, 4×, 8×. Sono selezionabili soltanto i campioni dichiarati dalla GPU; il valore effettivo è visibile. Auto preferisce 4× desktop, 2× touch, Off in qualità Fluida, scegliendo un valore supportato non superiore alla richiesta.

**FPS** limita l'animazione a 30/60 (Auto: 30 con puntatore touch, 60 con mouse). Le modifiche dirette rimangono immediate. Risoluzione 50–100% moltiplica il budget della qualità scelta; Adattiva può ridurla ulteriormente fino al 60% di quel valore e recupera gradualmente. Non cambia l'inquadratura. Il monitor misura FPS consegnati e intervallo p95 tra i frame, non durata GPU; Idle indica che il renderer dorme. È un obiettivo di fluidità, non una garanzia di FPS.

Telefoni e tablet verticali usano un dock inferiore: default max(400 px, 46% dell’altezza), minimo di resize max(340 px, 34%), entrambi limitati al 65% dello schermo. Anche sotto 636 px di larghezza si usa il dock. La colonna laterale ha minimo 336 px e conserva almeno 300 px al player. Doppio click o Invio sulla maniglia ripristinano la dimensione iniziale; frecce regolano 16 px, Shift+frecce 40 px, Home/End i limiti, Escape annulla il drag. Compatto / Standard / Ampio offrono un’alternativa a tap. Le preferenze di layout sono ricordate nel browser, fuori dal .pvis; il renderer si reinquadra al rilascio. Il blur sfuma dal basso o da destra secondo il layout. L’inquadratura usa gli angoli proiettati dell’ingombro del prodotto. Ottica ed emissione condividono una griglia di cinque elementi, su una riga quando c’è spazio e 3+2 centrati nelle colonne strette.

## Animazioni e playblast

In CAM → Movimento, Ciclo stabilisce la durata nominale, Velocità la moltiplica, Fase permette di scrubbiare la posa in pausa. Curva Smooth o Lineare, verso e loop completano il controllo; Riavvolgi torna all’inizio. Il sistema controlla i movimenti di presentazione del prodotto e della camera, non le animazioni scheletriche incorporate nei GLB.

Esporta → Playblast esporta **solo il canvas**, senza UI, guide o evidenza del materiale. Formati 16:9, 9:16 e 1:1; lato corto 720 o 1080 px; richiesta 24, 30 o 60 FPS; durata da 2 a 20 secondi. La clip parte dalla fase iniziale e usa il movimento configurato, anche se l’anteprima è in pausa. Per un ciclo completo imposta la durata della clip a Ciclo / Velocità, entro il limite di 20 secondi.

Il riepilogo mostra pixel effettivi, durata, FPS richiesti e codec disponibile. **Guide formato nel player** applica il rapporto del video alla camera e mostra il rettangolo di uscita; la guida DOM non entra nel file. Il PNG cattura l’intero viewport alla risoluzione indicata e riporta lo stato alpha.

MP4 o WebM vengono scelti tra i codec supportati dal browser. La cattura è **in tempo reale**: i frame dipendono da GPU e encoder; non è una render queue offline e non garantisce gli FPS richiesti. Mantieni visibile la scheda. Annulla o Esc interrompono la registrazione; camera, dimensioni e stato vengono ripristinati anche in caso di errore. Le modifiche e il caricamento di altri modelli sono bloccati durante la cattura. Per la trasparenza usa PNG: il video richiede sfondo alpha disattivato.

Le dimensioni e la logica di cattura/ripristino sono testate; codec effettivo, qualità e riproduzione del file richiedono ancora una prova con WebGL su browser reale.

## Limiti dichiarati

- WebGL 2 è necessario per il render, il picking e l'esportazione PNG. In sua assenza compare esplicitamente una **anteprima statica**: cambiarne i controlli modifica lo stato ma non l'immagine. I simboli rimangono statici, anche con WebGL attivo.
- Shader, luce, DOF, riflessi, orientamento/inquadratura del modello e fluidità su GPU reali restano da verificare. Il renderer non è un path tracer; apertura e morbidezza sono regolazioni di una simulazione in tempo reale.
- La configurazione agisce sui materiali GLB. Un canale UV è una mappatura, non identifica automaticamente parti o isole selezionabili. Maschere indipendenti per isola UV e decal richiedono un'estensione dedicata.
- Importazione GLB con risorse incorporate fino a 120 MB; progetto fino a 180 MB. Clip, skin e morph GLB sono supportati; KTX2/Basis e asset che dipendono da file esterni non sono il target di questa versione.
- Salvataggio e apertura del formato sono coperti dai test di roundtrip; avvio del download verificato nella UI. Il file scaricato e la riapertura completa con un GLB importato richiedono ancora una verifica sul dispositivo.
- Undo riguarda lo stato del setup, non la sostituzione del modello. Non sono presenti autosalvataggio cloud, collaborazione o backend.
- Le nuove scene sono composizioni procedurali stilizzate; non sono ambienti fotorealistici o asset esterni.

## Struttura

- `src/quick-controls.css`, `src/DeltaIcon.jsx` e `src/HistoryRail.jsx` gestiscono la barra superiore, gli indicatori di livello e le interazioni rapide.
- `src/cameraFraming.js` calcola l’area visibile nella modalità semplice.

- `src/App.jsx`: interfaccia, storia delle modifiche, file e controlli.
- `src/state.js`: preset, formato progetto e validazione.
- `src/axisState.js`, `src/axisGeneration.js`, `src/axisReset.js`: proprietà degli assi, validazione, delta, generazione e reset indipendenti. `src/presentation.js` conserva le ricette condivise e il precedente helper per compatibilità dei test.
- `src/engine.js`: renderer, modello, materiali, scene, luci e camera.
- `src/environmentStage.js`, `src/CreativeControls.jsx`: set procedurali e controlli creativi.
- `src/AxisControls.jsx`, `src/ControlBlocks.jsx`, `src/axis-workspace.css`: console mobile, blocchi, delta, lock e navigazione.
- `src/VariantGrid.jsx`, `src/EffectSymbol.jsx`: cataloghi aperti con simboli vettoriali per i 15 VFX.
- `src/TechnicalPanel.jsx`, `src/SurfacePolicyControls.jsx`: pagine tecniche e proprietà facce/alpha.
- `src/playblast.js`, `src/PlayblastControls.jsx`: cattura canvas, codec e export video.
- `src/ModelControls.jsx`, `src/modelTransform.js`, `src/modelPlacement.js`: gestione, validazione e trasformazioni del modello.
- `src/lookdev.js`, `src/inspection.js`, `src/GradeShader.js`: policy dei pass, sezioni e color grading.
- `src/LookControls.jsx`, `src/MeshEditor.jsx`, `src/CategoryNavigation.jsx`: controlli lookdev, editor e navigazione tipografica.
- `src/materialSurface.js`, `src/surfacePicking.js`: facce, alpha, depth e selezione delle superfici visibili.
- `src/ProgressiveBlur.jsx`, `src/blurProfile.js`, `src/WorkspaceResize.jsx`, `src/workspaceLayout.js`: maschera non lineare, grip accessibile e layout adattivo.
- `src/performanceMonitor.js`: adattamento della risoluzione e misure dei frame.
- `src/CategoryPager.jsx`, `src/MaterialPicker.jsx` e `src/navigation.js`: categorie, catalogo visibile e raggruppamento delle superfici.
- `src/Controls.jsx` e `src/controlMath.js`: controlli tattili e quantizzazione.
- `src/cubeStage.js`: basamento e composizioni cubiche.
- `src/motion.js`: cicli di movimento.
- `public/models/demo.glb`: modello demo originale.
- Decoder Draco/Meshopt: caricati dal bundle locale solo quando richiesti dal modello; nessun CDN esterno.
- `public/assets`: immagini statiche di riserva, non render dal motore.
- `tests`: test dello stato, roundtrip, movimento e packaging.

Il progetto di sviluppo è gestito in **Sites**, con anteprima privata e sorgenti versionati. Lo ZIP per Vercel contiene una copia portabile senza identificativi di hosting privati. `vercel.json` usa `npm run build:vercel` e pubblica `dist/client`; non servono variabili d’ambiente. La copia statica già compilata è inclusa. La preparazione dello ZIP non effettua il deploy su Vercel.

## Crediti

Modello: **2015 Rocket Bunny Racing Honda NSX**, **Ddiaz Design**.

- Autore: https://sketchfab.com/ddiaz-design
- Fonte: https://sketchfab.com/3d-models/2015-rocket-bunny-racing-honda-nsx-e30ef65ebbcc4526bc727edcce93c9b3
- Licenza dichiarata dal GLB: **CC BY-NC-SA 4.0** — https://creativecommons.org/licenses/by-nc-sa/4.0/

Modello recuperato dalla demo ProductVis fornita dall'utente; geometria e texture originali sono conservate. Il colore grafite iniziale è un overlay in fase di rendering, ripristinabile con “Originale”.

Icone: Phosphor Icons (`@phosphor-icons/react` 2.1.10, MIT), peso Light e import individuali. Logo Memento: vettore originale fornito dall’utente. Font: Inter. Immagini statiche di riserva generate per questa esplorazione; non attestano la resa del renderer Three.js.
