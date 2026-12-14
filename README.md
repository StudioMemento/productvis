# ProductVis · V013

ProductVis si apre in modalità semplice. Puoi provare la scena demo o caricare un modello con **Carica GLB**. Su telefono il comando è l’icona di caricamento in alto a sinistra. Puoi anche trascinare un file GLB o un progetto `.pvis` sulla scena.

Tocca **Sparkle** sopra **LIGHT** per variare insieme tutti gli elementi sbloccati. Tocca una delle cinque icone per cambiare solo quell’elemento. Trascina l’icona verso l’alto per aumentare l’intensità della variazione e verso il basso per ridurla.

Il chevron in alto a destra apre e chiude i controlli avanzati. Tornando alla vista semplice conservi la scheda, la scena e le regolazioni. Il progetto include le funzioni delle revisioni precedenti, documentate nelle rispettive note storiche.

## Prima scena in V013

La cartella **examples** contiene sette progetti .pvis. I primi cinque usano il modello demo. Gli altri due contengono il vaso di Poly Haven e la moto di Kenney con le loro texture e possono essere riaperti offline. Scegli **Progetto → Apri .pvis** oppure trascina un file nella scena.

1. Apri **Avanzate → ENV** e scegli **Eclipse**. Con **Applica luce e camera** richiami gli abbinamenti dello stage. Se vuoi conservare un’impostazione, blocca LIGHT o CAM prima di applicare il suggerimento.
2. In **ENV → Atmosfera** regola nebbia, riflesso e rugosità. In **Effetti dello stage** trovi la foschia e gli elementi in movimento. Prova **Rain Veil** per la pioggia, **Ignition** per le scintille o **Flux** per le scie.
3. Per il dettaglio posteriore passa a **Rosso** e scegli **CAM → Firma posteriore**. Per una ripresa in movimento seleziona **CAM → Movimento → Arco**. Ampiezza regola la rotazione e Corsa la variazione di distanza. Puoi cambiare il punto di fuoco con un doppio clic sulla superficie.
4. In **Esporta → Frame PNG** scegli il rapporto e la risoluzione. Attiva le guide per controllare i margini. Ottieni 3840 × 2160 in orizzontale, 2160 × 3840 in verticale o 2160 × 2160 nel quadrato scegliendo 2160p.

## Set, luci e contatto

I 20 ambienti cinematografici e i quattro studi usano geometrie 3D con superfici e cielo procedurali. Le immagini delle schede in ENV sono render del set per la sola interfaccia. La fotocamera resta libera e le strutture più vicine vengono aperte sul lato della ripresa durante l’orbita. Per riprodurre le viste della galleria scegli **Applica luce e camera**.

In **LIGHT → HDRI · Poly Haven**, **Automatica** abbina una delle dieci illuminazioni al set cinematografico. Puoi scegliere una mappa, regolarne la potenza, ruotare il gruppo luci con **Direzione** o tornare a **Solo luci**. Le mappe sono locali e illuminano i materiali attraverso la sonda di riflessione. I file RGBE del browser sono filtrati a 512 × 256 in spazio lineare. Fonti e autori si trovano in [licenses/HDRI.md](licenses/HDRI.md).

Il contatto prende il vertice più basso dopo rotazioni e scala. In **Modello**, l’altezza Y rappresenta lo scostamento intenzionale dalla quota dello stage. Azzera Y per rimettere a terra un prodotto sollevato. L’opzione **Fluida** rinuncia al riflesso planare. Auto e Alta usano una riflessione satinata filtrata su più livelli, con controllo di intensità e rugosità in ENV.

## Modelli online

Apri **Libreria 3D** dal cubo vicino a **Carica GLB** o dal menu **Modello**. Cerca ad esempio “occhiali”, seleziona **Sunglasses** e premi **Usa modello**. La scena conserva ambiente e illuminazione e adatta l’inquadratura al nuovo soggetto.

Le 44 anteprime sono incluse nel pacchetto. Il selettore della fonte include 23 modelli della raccolta [Khronos](https://github.com/KhronosGroup/glTF-Sample-Assets), 16 da [Poly Haven](https://polyhaven.com/models) e 5 da [Kenney](https://github.com/KenneyNL/Starter-Kit-Racing). È una selezione curata. Le schede riportano fonti, licenze e autori. Prima dell’uso di un modello CC BY conserva i crediti. I dettagli sono in [licenses/ONLINE.md](licenses/ONLINE.md) e [licenses/EXTRA.md](licenses/EXTRA.md).

Scegli un oggetto e premi **Usa modello**. Per un nuovo download serve Internet. Il browser verifica le dimensioni, confronta SHA-256 quando disponibile e incorpora le texture esterne in un GLB. In caso di problemi di rete rimane disponibile il modello precedente.

Con **Progetto → Salva copia** il GLB importato viene incorporato nel file .pvis insieme alle impostazioni. Riapri la copia nella versione HTML autonoma per continuare offline con tutti gli stage. Per le attribuzioni consulta la scheda del modello e [licenses/ONLINE.md](licenses/ONLINE.md). La NSX di Ddiaz Design conserva la licenza [CC BY-NC-SA 4.0](licenses/MODEL.md).

## Avvio

Usa Node.js 22 o successivo e avvia il server di sviluppo.

```sh
npm ci
npm run dev -- --host 0.0.0.0
```

Aprire l'indirizzo indicato da Vite in un browser con WebGL 2 disponibile. I file del prodotto vengono elaborati localmente dal browser; il prototipo non richiede account o backend.

Per generare l’anteprima da aprire con un doppio clic, esegui `npm run build:offline`. Il file `dist/ProductVis-V013.html` incorpora il modello demo, i font, le miniature, gli HDRI e i decodificatori. Per visualizzare la scena interattiva serve un browser con WebGL 2 e supporto a DecompressionStream.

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

I cinque assi sono **MAT** (materiali), **ENV** (ambiente), **LIGHT** (luci), **CAM** (camera) e **VFX** (effetti). I bordi esterni di MAT e VFX coincidono con gli estremi del logo Memento. LIGHT resta al centro sotto Sparkle.

Trascina un riquadro in verticale per regolare il delta da 0 a 100%. Il colore sale dal basso e il simbolo scuro resta visibile. Durante il gesto appare la percentuale. Tocca **MAT** o la freccia sopra l’icona per scegliere il materiale. Le altre sigle selezionano la scheda da usare in Avanzate. Sotto ogni sigla trovi il lucchetto e il ripristino.

## Scegliere una superficie

Tocca una parte del modello o apri l’elenco dalla freccia sopra **MAT**. La spunta identifica la superficie attiva. Le frecce della tastiera spostano il focus, Invio conferma ed Esc chiude l’elenco. Tocca l’icona con i tre strati per generare una variante del materiale scelto. L’orbita e il gesto di zoom con due dita lasciano invariata la selezione.

Le superfici indicate con **Solo avanzate** si selezionano in entrambi i modi. Per modificarle apri Avanzate. La variazione automatica protegge i vetri, le superfici luminose, quelle trasparenti e i materiali senza illuminazione.

Quattro angoli formano il puntatore. Al passaggio sul modello appare un cubo. Nei comandi il puntatore si trasforma in un rombo, in una croce o in frecce che indicano la direzione di regolazione. Il cursore e le etichette restano fuori dagli export.

## Pannello avanzato

I cinque assi restano in basso mentre scorri i parametri. Seleziona un asse e premi **Genera** per creare una variante. Il lucchetto e il ripristino a destra agiscono sull’asse selezionato. Il riempimento di **Genera** mostra il delta. Trascina orizzontalmente per posizionarlo o verticalmente per regolarlo dal valore attuale. Puoi anche usare le frecce o scrivere il valore nel campo Δ in basso a destra. Premi Esc durante il trascinamento per annullarlo. Modificare il delta lascia invariata la scena fino alla prossima generazione. Sparkle continua ad agire su tutti gli assi sbloccati.

Ogni intestazione riepiloga i valori correnti. Tocca il titolo per aprire o chiudere il gruppo oppure usa **Apri tutto** e **Chiudi tutto** per la scheda intera. Il pannello ricorda i gruppi e la posizione di scorrimento durante la sessione.

- In **MAT** puoi scegliere la parte del modello senza uscire dalla scheda. Il collegamento Superfici apre anche l’elenco completo in Modello.
- In **CAM** trovi la profondità di campo in Fuoco, condivisa con Effetti. La sezione Movimento include Ritmo, Percorso e il collegamento al Playblast.
- Sotto i cinque assi, **Modello**, **Progetto** ed **Esporta** aprono tre menu dedicati. Solo la scheda visibile è evidenziata. Usa la X, premi Esc fuori dai campi di testo o seleziona di nuovo il menu attivo per tornare all’asse precedente. Puoi anche scegliere direttamente uno dei cinque assi.
- In modalità avanzata, il comando **Schermo intero** è in alto a sinistra.
- Per ridimensionare il pannello usa la maniglia, a sinistra su desktop e in alto su telefono, oppure scegli Progetto → Workspace.

## Cronologia e variazioni

La cronologia conserva fino a 80 modifiche. I comandi da tastiera per annullare e ripetere una modifica sono disponibili in entrambe le viste. La barra della cronologia è stata rimossa. Cambiare superficie lascia intatte le modifiche recuperabili.

La vista 3D semplice tiene conto dello spazio occupato dalla barra superiore e dai pulsanti in basso. Le impostazioni salvate della camera e la proiezione di registrazione restano indipendenti da questo adattamento.

Il delta locale parte da 100, il globale da 35. Sparkle usa `delta effettivo = delta globale × delta asse / 100` sui soli assi sbloccati. Il tap locale usa esclusivamente il delta dell’asse. Zero, tutti gli assi bloccati o nessuna superficie idonea producono un vero no-op. I lucchetti proteggono dalle generazioni; i controlli manuali rimangono disponibili. Delta e lock sono salvati nel `.pvis`, ma restano fuori dalla history.

A delta effettivo basso (<40) si rifinisce il setup corrente; da 40 si reinterpretano finiture, rig e VFX nello stesso stage; da 70 ENV e CAM possono esplorare un nuovo stage e una nuova inquadratura. La generazione combina palette, rapporti key/fill/rim, ottiche e movimenti contenuti. L’esposizione appartiene a CAM; VFX preserva il DOF. Cambiare ENV non reinquadra CAM né riavvia movimento o scie.

- **MAT** controlla colore, finitura, parametri PBR, ottica ed emissione della superficie selezionata. Il random modifica solo una superficie opaca idonea, conservando alpha, UV e gli altri materiali.
- **ENV** comprende i 24 set cinematografici e gli 11 ambienti precedenti, tra cui Amber Halo, Water, Cloud, Aurora, Dust, Void, Cube, Studio, Rain, Ring, Velocity Lines. Stage modulari, atmosfera, palette, composizione e flusso ambientale. I progetti legacy migrano gli stage ritirati conservando gli altri assi.
- **LIGHT** offre 16 configurazioni di luci, tra cui Strip Light, Low Key, Prism e Halo Studio. Puoi regolare direzione, altezza, morbidezza, temperatura, colori, ambiente e riflessi.
- **CAM** gestisce inquadratura, ottica, esposizione, fuoco, bokeh e movimento di presentazione.
- **VFX** comprende effetti di superficie, particelle, scie, parametri di riproduzione e post-produzione.

**Modello** raccoglie importazione e trasformazioni, superfici, facce, alpha, UV, ispezione e clip GLB. **Progetto** raccoglie salvataggio e apertura dei file `.pvis`, rendering, qualità, MSAA, FPS, risoluzione e preferenze del pannello. In **Esporta** trovi il frame PNG, lo sfondo alpha e il playblast. Le impostazioni rimangono in memoria quando cambi scheda.

Ogni generazione e reset è una sola modifica annullabile. Reset cambia solo l’asse scelto, anche se bloccato, conservando delta e lucchetto. MAT ripristina il look originale della superficie; CAM ripristina ripresa e movimento; VFX conserva il master Post e il DOF. Un reset senza cambiamenti non aggiunge history. Il random preserva trasformazioni, clip native, qualità, sezioni e alpha. Il movimento ridotto si applica solo agli assi generati.

Trascina in verticale le manopole. Per regolazioni più fini tieni premuto Shift mentre trascini. Tocca il numero al centro per scriverlo oppure usa frecce, Home ed End. Nelle barre di scelta, incluse Facce e Alpha, puoi passare da un’opzione all’altra con le frecce orizzontali.

I tasti `1–5` selezionano gli assi. `H` richiude i controlli avanzati e `Spazio` controlla la riproduzione. Usa `Ctrl/Cmd Z` per annullare, `Ctrl/Cmd Shift Z` o `Ctrl/Cmd Y` per ripetere.

Scrivi i numeri nell’unità visibile. Per il 25% inserisci 25. I campi delle manopole accettano la virgola e il punto decimale. Un valore fuori intervallo mostra un errore. Invio conferma, Esc annulla e restituisce il focus. Un trascinamento genera una sola modifica. Un gesto annullato o tornato al valore iniziale conserva le modifiche ancora recuperabili.

Il titolo della scheda e la barra dell’asse restano visibili durante lo scorrimento. Puoi regolare il delta globale e le dimensioni del pannello in Progetto → Workspace. L’orbita conserva pannello e scorrimento. Selezionare una superficie apre MAT solo se i controlli avanzati sono già aperti.

Il progetto segnala le modifiche rispetto all’ultima apertura o copia. Il caricamento di un GLB, anche tramite trascinamento, e il ritorno alla Demo sostituiscono il modello senza conferma. Se vuoi conservare il lavoro precedente, usa **Salva copia** prima del cambio. L’apertura di un progetto .pvis e la ricarica del 3D chiedono come gestire le modifiche in sospeso. **Salva copia** crea il file e avvia il download. Il salvataggio non cancella la history.

## Effetti sul prodotto

Gli shader modificano la resa senza riscrivere texture o materiali salvati. Il ripristino rimuove gli effetti; i progetti precedenti partono senza shader attivi. Punti, dispersioni e scie seguono le mesh animate e i ritagli alpha della texture colore. Ghost echo usa sagome puntinate delle pose precedenti; Ribbon registra il movimento reale del prodotto. La sola orbita della camera non crea scie. I filamenti avvolgono l’ingombro del prodotto, senza simulazione fisica.

Pausa e fase sono indipendenti dalle clip GLB. Il .pvis conserva la fase attuale; il playblast valuta il tempo shader ed alla fine ripristina anche la storia delle scie. Densità e risorse hanno limiti inferiori su mobile e mesh deformate. Nessuna nuova dipendenza, texture o pass fullscreen; i parametri non ricreano i campioni della superficie. Prestazioni e resa WebGL richiedono comunque collaudo su dispositivo reale.

## Modello nello spazio

In **Modello**, Carica modello sostituisce il modello attivo; Demo ripristina la NSX. L’importazione conserva i materiali originali e normalizza la dimensione massima a 4.7 unità di scena: i valori di posizione sono unità normalizzate, non metri. In **File e trasformazioni** trovi le manopole per posizione, rotazione e scala. Posizione ±10, rotazione ±180°, scala 0.1–3×. La scala è uniforme per conservare le proporzioni.

Centra allinea l’ingombro reale agli assi X/Z; Appoggia porta la parte inferiore sul piano della scena, dopo eventuali rotazioni. Inquadra ritrova l’intero modello nella vista Hero, anche dopo spostamento o ridimensionamento. Reset ripristina la posa e ferma l’animazione. Le trasformazioni mettono in pausa il movimento, sono annullabili e si salvano nel `.pvis`; sparkle le conserva. Sostituire il modello le azzera, mentre aprire un progetto le ripristina. I vecchi file restano compatibili.

## Lookdev

L'hover sul modello mostra un mirino e soltanto il nome della superficie, senza il suffisso UV1. Il click (tap su touch) seleziona la superficie e il contesto MAT, conservando la modalità semplificata. MAT mostra il materiale; i canali disponibili sono in Modello → Coordinate UV. Se un materiale è condiviso, le modifiche valgono per tutte le mesh che lo usano. Non è un editor di unwrap o di singole isole UV.

Le finiture usano campioni circolari e i colori campioni a taglio diagonale. Overlay, rugosità, metallo, vernice e rilievo sono raccolti in una griglia. Facce Esterno / Due lati / Interno, modalità alpha Solido / Taglio / Blend, opacità e soglia sono in Modello, riferiti alla superficie selezionata. Ottica ed emissione espandono trasmissione, IOR, spessore ed emissione. Le proprietà non supportate sono disabilitate. Lo sfondo del pannello utilizza una sfocatura con maschera non lineare e un velo scuro. I menu dedicati e le schede condividono sfondo e margini. La sfumatura verso la scena usa una maschera con dithering. In vista semplice sotto la navbar si applica soltanto la sfocatura progressiva.

Nel modello NSX tutti i materiali risultano già double-sided. Le texture ritagliate di interni, cerchi e decal erano marcate Blend: vengono trattate come ritagli alpha con scrittura della profondità, evitando la sovrapposizione da ordinamento trasparente. I tre materiali di vetro mantengono il blending; i modelli GLB importati conservano la propria configurazione. La selezione attraversa i pixel trasparenti dei ritagli usando il canale UV corrente. Le texture sorgenti vengono lette una volta e memorizzate; il viewport non viene letto. La selezione delle superfici della demo è stata verificata con WebGL attivo.


**Ispeziona**, nel menu Modello, usa tre toggle esclusivi: Wire (wireframe triangolato), Mix (overlay) e Normali. Spegnere la vista attiva ripristina PBR. Abilita gli assi X/Y/Z e sposta ogni taglio; Piano elimina un lato invertibile, Fascia mantiene un intervallo e permette tre fasce simultanee. Le guide sono facoltative. Sono sezioni aperte, senza superfici di chiusura o modifica della geometria.

**Post** limita il Bloom a **0.1**, anche tramite valore numerico. Preset e random rispettano lo stesso massimo; i vecchi progetti vengono limitati al caricamento, incluso l’eventuale override delle revisioni precedenti. Il knob permette incrementi di 0.005.

L’**ombra di contatto** viene proiettata dalla parte inferiore del modello sul piano o sul basamento. Tiene conto dei ritagli alpha e si attenua se il prodotto è sollevato. Sul cubo è ritagliata ai bordi del basamento e scompare quando il modello è fuori dalla sua superficie. È nascosta in Void, Alpha, viste diagnostiche e durante le sezioni. La proiezione è in cache: camera e luci non la ricalcolano, la rotazione del prodotto sì. Non è una simulazione completa di occlusione ambientale.

**Sfondo alpha** nasconde ambiente, basamento e pavimento nel render e nel PNG; il motivo a scacchi appartiene soltanto alla UI. Bloom e DOF vengono sospesi per conservare il canale alpha, e riprendono dalle regolazioni precedenti disattivando Alpha. DOF è sospeso anche durante il taglio; le guide non vengono esportate. Non è un export vettoriale o della mesh.

**MSAA** regola entrambi i render target HDR: Auto, Off, 2×, 4×, 8×. Sono selezionabili soltanto i campioni dichiarati dalla GPU; il valore effettivo è visibile. Auto preferisce 4× desktop, 2× touch, Off in qualità Fluida, scegliendo un valore supportato non superiore alla richiesta.

**FPS** limita l'animazione a 30/60 (Auto: 30 con puntatore touch, 60 con mouse). Le modifiche dirette rimangono immediate. Risoluzione 50–100% moltiplica il budget della qualità scelta; Adattiva può ridurla ulteriormente fino al 60% di quel valore e recupera gradualmente. Non cambia l'inquadratura. Il monitor misura FPS consegnati e intervallo p95 tra i frame, non durata GPU; Idle indica che il renderer dorme. È un obiettivo di fluidità, non una garanzia di FPS.

Telefoni e tablet verticali usano un dock inferiore: default max(400 px, 46% dell’altezza), minimo di resize max(340 px, 34%), entrambi limitati al 65% dello schermo. Anche sotto 636 px di larghezza si usa il dock. La colonna laterale ha minimo 336 px e conserva almeno 300 px al player. Doppio click o Invio sulla maniglia ripristinano la dimensione iniziale; frecce regolano 16 px, Shift+frecce 40 px, Home/End i limiti, Escape annulla il drag. Compatto / Standard / Ampio offrono un’alternativa a tap. Le preferenze di layout sono ricordate nel browser, fuori dal .pvis; il renderer si reinquadra al rilascio. Il blur sfuma dal basso o da destra secondo il layout. L’inquadratura usa gli angoli proiettati dell’ingombro del prodotto. Ottica ed emissione condividono una griglia di cinque elementi, su una riga quando c’è spazio e due righe nelle colonne strette.

## Animazioni e playblast

In **CAM → Movimento** scegli un percorso. Con **Ciclo** regoli la durata, con **Velocità** il ritmo e con **Fase** la posa in pausa. **Arco** combina la rotazione della camera e la variazione della distanza. Puoi invertire il verso, attivare il loop e scegliere una curva morbida o lineare. Le animazioni del modello hanno comandi indipendenti in Modello.

**Esporta → Playblast** genera una clip senza interfaccia nei formati 16:9, 9:16 o 1:1, con lato corto di 720 o 1080 pixel. Sono disponibili 24, 30 o 60 fps e durate da 2 a 20 secondi. Il video riparte dalla fase iniziale anche se l’anteprima è in pausa. Per ottenere un ciclo intero dividi il valore di Ciclo per Velocità.

- **Tempo reale** usa MediaRecorder. Il numero di fotogrammi effettivi dipende dalle prestazioni del dispositivo.
- **Per frame** è disponibile nei browser che espongono WebCodecs. Il motore elabora ogni fotogramma alla posizione temporale esatta. Ad esempio, a 24 fps un video di 6 secondi richiede 144 render. L’operazione può durare più della clip. L’encoder tenta prima H.264 in MP4 e poi VP9 o VP8 in WebM secondo il supporto del browser.

Per entrambe le modalità tieni visibile la scheda e disattiva lo sfondo alpha. Puoi interrompere l’esportazione con Esc o **Annulla**. La codifica avviene sul dispositivo. La modalità per frame utilizza [Mediabunny](licenses/MEDIABUNNY.txt).

**Guide formato nel player** mostra l’inquadratura scelta. Il PNG condivide il rapporto del playblast e ha un selettore di risoluzione indipendente. Durante il rendering le porzioni del fotogramma condividono la stessa proiezione dello specchio.

## Limiti dichiarati

- Con WebGL 2 attivo puoi orbitare, selezionare un materiale ed esportare il frame. Se WebGL 2 non è disponibile il browser mostra solo l’anteprima statica.
- Il motore usa rasterizzazione in tempo reale. Profondità di campo, nebbia e riflessi si adattano alle impostazioni di qualità. Le verifiche browser sono state eseguite su Chromium con WebGL software e viewport desktop e mobile. La fluidità su GPU e smartphone fisici può variare.
- Per i file locali usa GLB con risorse incorporate fino a 120 MB. Per i progetti .pvis il limite è 180 MB. Le texture KTX2 e le dipendenze esterne dei file locali richiedono una conversione preventiva.
- Le finiture si applicano ai materiali. Le isole UV separate richiedono una maschera dedicata.
- Per importare nuovi modelli dalla raccolta serve accesso alla rete. Le origini esterne possono cambiare un file. In tal caso la verifica di integrità può bloccarlo finché il catalogo viene aggiornato. Salva il progetto per riutilizzare i modelli già scaricati.
- Annulla agisce sul setup. Salva una copia prima di sostituire il modello.

## Linguaggio visivo Memento

I due menu condividono gli stessi cinque tracciati SVG e le stesse sigle. Nella vista semplice il simbolo è ritagliato nel riquadro che mostra il delta. In Avanzate il colore individua la scheda aperta. Sotto il logo e nel pannello avanzato la sfocatura progressiva si combina con un gradiente scuro traslucido. Una grana fissa attenua le bande di colore e resta fuori da immagini e video esportati.

La palette dei comandi comprende `#A4C8FF`, `#80BEFF`, `#4B7EBA`, `#1F4C7A` e `#0F2F4D`. Quando modifichi l’accento di ENV, il colore cambia nella scena. La UI conserva la palette blu. Michroma identifica i titoli. Le etichette, i valori e i comandi usano Inter.

## Struttura

- `src/MementoMarks.jsx` definisce le icone degli assi, Sparkle e i chevron.

- `src/styles.css` definisce i colori, la tipografia, gli stati di interazione e la barra superiore. `src/history.js` gestisce Annulla e Ripristina.
- `src/surfaceInput.js` distingue selezione, orbita e zoom. `src/QuickMaterials.jsx` gestisce l’elenco in vista semplice.
- `src/StudioCursor.jsx`, `src/cursor.js` e `src/cursor.css` gestiscono un unico cursore vettoriale. Il suo centro coincide con il punto di clic anche durante la trasformazione. Il touch lo nasconde e la modalità a contrasto forzato usa il puntatore di sistema.
- `node scripts/grain.mjs` rigenera la grana a dimensione nativa delle sfumature.
- `src/dock.css` definisce i contorni, le righe del pannello avanzato e il riempimento di Genera.
- `src/quick-controls.css` e `src/DeltaIcon.jsx` gestiscono i comandi rapidi e il riempimento dei riquadri.
- `src/cameraFraming.js` calcola l’area visibile nella modalità semplice.

- `src/App.jsx`: interfaccia, storia delle modifiche, file e controlli.
- `src/state.js`: preset, formato progetto e validazione.
- `src/axisState.js`, `src/axisGeneration.js`, `src/axisReset.js`: proprietà degli assi, validazione, delta, generazione e reset indipendenti. `src/presentation.js` conserva le ricette condivise e il precedente helper per compatibilità dei test.
- `src/engine.js`: renderer, modello, materiali, scene, luci e camera.
- `src/cinemaCatalog.js`, `src/stages/cinema*.js` e `src/haloReflection.js` gestiscono gli stage, i riflessi e i banchi luce.
- `src/onlineModels.js`, `src/models.json` e `src/ModelLibrary.jsx` collegano le schede ai GLB e ai crediti.
- `src/still.js` e `src/exportFrame.js` gestiscono l’esportazione dei fotogrammi.
- `src/environmentStage.js`, `src/CreativeControls.jsx`: set procedurali e controlli creativi.
- `src/ControlBlocks.jsx`, `src/WorkspaceContext.jsx`, `src/InspectorNav.jsx` e `src/inspector.css` gestiscono i gruppi, i menu e la barra degli assi. Le regole comuni per i controlli sono in `src/controls.css`.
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

Lo ZIP per Vercel contiene una copia portabile senza identificativi di hosting privati. `vercel.json` usa `npm run build:vercel` e pubblica `dist/client`; non servono variabili d’ambiente. La copia statica già compilata è inclusa. La preparazione dello ZIP non effettua il deploy su Vercel.

## Crediti

Modello: **2015 Rocket Bunny Racing Honda NSX**, **Ddiaz Design**.

- Autore: https://sketchfab.com/ddiaz-design
- Fonte: https://sketchfab.com/3d-models/2015-rocket-bunny-racing-honda-nsx-e30ef65ebbcc4526bc727edcce93c9b3
- Licenza dichiarata dal GLB: **CC BY-NC-SA 4.0** — https://creativecommons.org/licenses/by-nc-sa/4.0/

Modello recuperato dalla demo ProductVis fornita dall'utente; geometria e texture originali sono conservate. La finitura argento iniziale e gli altri ritocchi alla demo sono applicati nel renderer. Puoi ripristinare il materiale con “Originale”.

I simboli di navigazione sono disegnati per ProductVis. Le icone funzionali sono di Phosphor Icons (`@phosphor-icons/react` 2.1.10, MIT). Il logotipo e il monogramma Memento sono i vettori originali. I font Inter e Michroma sono inclusi con le licenze in `licenses/INTER.txt` e `licenses/MICHROMA.txt`. Immagini statiche di riserva generate per questa esplorazione; non attestano la resa del renderer Three.js.
