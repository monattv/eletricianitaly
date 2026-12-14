# Elettricista Academy

Prima versione di una piattaforma didattica gratuita per imparare i fondamenti degli impianti elettrici domestici italiani.

## Avvio in locale

Serve Node.js installato.

```bash
npm install
npm run dev
```

Apri l'indirizzo mostrato da Vite (di solito `http://localhost:5173`).

## Compilazione

```bash
npm run build
npm run preview
```

## Pubblicazione su GitHub e Vercel

1. Crea un repository GitHub e carica tutti i file di questa cartella.
2. In Vercel scegli **Add New → Project** e importa il repository.
3. Vercel riconosce Vite. Imposta:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Premi Deploy.

## Cosa include questa prima versione

- Interfaccia responsive per computer e smartphone.
- 20 moduli con 5 lezioni ciascuno (100 lezioni segnaposto).
- Completamento lezioni e punti esperienza.
- Salvataggio locale dei progressi con LocalStorage.
- Banco libero dimostrativo con selezione del colore e posizionamento di punti.

## Limiti da conoscere

Questa è una base iniziale, non un simulatore elettrico completo: il banco non verifica circuiti e i contenuti delle lezioni sono ancora da scrivere. I progressi sono salvati nel browser e non si sincronizzano automaticamente tra dispositivi. Le attività sono didattiche: non usare il simulatore come istruzione per lavorare su impianti reali sotto tensione.
