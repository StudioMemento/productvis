# ProductVis · Vercel

Estrai lo ZIP. La cartella **productvis**, che contiene `package.json` e `vercel.json`, è la radice del progetto.

## Aggiornare il progetto esistente

Esegui i seguenti comandi nella cartella estratta con Node.js 22.

```sh
npm ci
npm run build
npm test
npx vercel
```

Durante il collegamento scegli il tuo team e il progetto Vercel esistente. Controlla l’anteprima restituita dal comando. Dopo la verifica puoi pubblicare la revisione in produzione con il seguente comando.

```sh
npx vercel --prod
```

In alternativa carica i sorgenti nel repository Git collegato a Vercel. Imposta la Root Directory sulla cartella che contiene `package.json`; verifica questi valori:

| Impostazione | Valore |
| --- | --- |
| Framework | Vite |
| Install | `npm ci` |
| Build | `npm run build:vercel` |
| Output | `dist/client` |
| Node.js | 22 |
| Variabili d’ambiente | Nessuna |

`vercel.json` include già i comandi. Nel pacchetto anche `npm run build` compila la sola app Vercel. Vercel ricostruisce dai sorgenti: la build inclusa non richiede di essere caricata separatamente.

## Contenuto

Sorgenti, lockfile, test, asset locali, licenze e copia statica compilata in `dist/client`. Nessun backend o chiave API; i modelli importati rimangono nel browser. Il pacchetto non contiene dipendenze installate o credenziali.

Puoi verificare in locale il risultato della compilazione con il comando di anteprima.

```sh
npm run preview
```

Apri l’indirizzo HTTP indicato da Vite. Per aprire una copia locale con un doppio clic, esegui `npm run build:offline` e apri `dist/ProductVis-V011.html`. La versione Vercel usa i file separati in `dist/client`.

## Verifica della V011

1. Apri il progetto in modalità semplice. I riquadri MAT e VFX si allineano ai due estremi del logo. Sparkle rimane sopra LIGHT. Trascina un’icona e osserva il livello nel riquadro. La scena sfuma dietro la navbar senza un velo colorato.
2. Tocca una parte opaca sulla scena e verifica la selezione aprendo la freccia sopra MAT. Scegli una seconda parte e usa l’icona a strati per variare quella superficie. La modalità resta semplice.
3. Prova Annulla e Ripristina da tastiera. Blocca un asse e tocca Sparkle per verificare che la variante rispetti il blocco.
4. Apri i controlli avanzati con il chevron in alto a destra. Seleziona un’altra scheda e richiudi il pannello dallo stesso punto. Riaprilo e verifica la scheda selezionata.
5. In CAM trascina Genera in orizzontale. Il riempimento e il valore Δ seguono il dito. Tocca Genera per creare una variante e controlla che blocco e ripristino siano alla sua destra. Trascina una manopola, poi tocca il valore per modificarlo.
6. Sotto i cinque assi apri Modello → Facce · trasparenza e scegli Taglio. Chiudi con la X per tornare a CAM. Prova anche Progetto ed Esporta.
7. Cambia stage in ENV e verifica che i controlli mantengano la palette blu anche con Amber Halo e Studio.
8. Passa con il mouse dalla scena alle manopole e a Genera. Il puntatore resta visibile e cambia forma. Con il touch scompare.
9. Verifica che la scena resti visibile attraverso il pannello e che il logo risulti nitido sopra la sfocatura.
10. Ricarica la pagina. La vista iniziale torna semplice anche se prima della ricarica erano visibili i controlli avanzati.
11. Con una scena di prova modificata carica un GLB e torna alla Demo. Entrambe le operazioni avviano il caricamento senza chiedere conferma. Modifica un parametro e apri un .pvis per verificare la richiesta di conferma.

La scena interattiva richiede WebGL 2. Quando il browser non lo rende disponibile, l’app segnala il passaggio a un’immagine statica.

Crediti del modello demo in `licenses/MODEL.md`: CC BY-NC-SA 4.0. Phosphor in `licenses/PHOSPHOR.txt`.

Documentazione: [Vite su Vercel](https://vercel.com/docs/frameworks/frontend/vite), [Vercel CLI](https://vercel.com/docs/cli), [configurazione](https://vercel.com/docs/project-configuration).
