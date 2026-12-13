# ProductVis · Vercel

Estrai lo ZIP. La cartella **productvis**, che contiene `package.json` e `vercel.json`, è la radice del progetto.

## Aggiornare il progetto esistente

Dalla cartella estratta, con Node.js 22:

```sh
npm ci
npm run build
npm test
npx vercel
```

Durante il collegamento scegli il tuo team e il progetto Vercel esistente. Controlla l’anteprima restituita dal comando. Per pubblicare quella revisione in produzione:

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

Per una verifica locale dopo la build:

```sh
npm run preview
```

Apri l’indirizzo HTTP indicato da Vite. Il doppio clic su `index.html` non esegue correttamente moduli e modello.

## Verifica della V005

1. Apri la pagina e controlla che la scena sia in modalità semplice. La cronologia è in alto e Sparkle è sopra LIGHT.
2. Tocca Sparkle una volta e verifica che la cronologia avanzi di una posizione. Trascina un’icona in verticale per cambiare il delta senza aggiungere una variante.
3. Blocca un elemento, genera una variante e controlla che il blocco sia rispettato. Prova Annulla e Ripeti.
4. Apri i controlli avanzati con il chevron in alto a destra. Seleziona un’altra scheda e richiudi il pannello dallo stesso punto. Riaprilo e verifica la scheda selezionata.
5. Ricarica la pagina. La vista iniziale torna semplice anche se prima della ricarica erano visibili i controlli avanzati.

La scena interattiva richiede WebGL 2. Quando il browser non lo rende disponibile, l’app segnala il passaggio a un’immagine statica.

Crediti del modello demo in `licenses/MODEL.md`: CC BY-NC-SA 4.0. Phosphor in `licenses/PHOSPHOR.txt`.

Documentazione: [Vite su Vercel](https://vercel.com/docs/frameworks/frontend/vite), [Vercel CLI](https://vercel.com/docs/cli), [configurazione](https://vercel.com/docs/project-configuration).
