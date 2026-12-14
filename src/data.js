export const modules = [
  ["Le basi dell'elettricità", "Tensione, corrente, resistenza e sicurezza"],
  ["Grandezze elettriche", "Volt, ampere, watt e ohm"],
  ["Colori dei conduttori", "Identificazione e funzione dei fili"],
  ["Attrezzi dell'elettricista", "Utensili, strumenti e protezioni"],
  ["Scatole da incasso", "503, 504, 506 e supporti"],
  ["Scatole di derivazione", "Tipi, coperchi e organizzazione"],
  ["Tubi e canaline", "Corrugati, tubi rigidi e percorsi"],
  ["Cavi e sezioni", "Tipologie, sigle e sezioni dei cavi"],
  ["Morsetti e giunzioni", "Connessioni e accessori"],
  ["Interruttori", "Comando semplice di una luce"],
  ["Prese elettriche", "Prese italiane e standard Schuko"],
  ["Deviatori", "Comandare una luce da due punti"],
  ["Invertitori", "Comandare una luce da tre o più punti"],
  ["Pulsanti e relè", "Comandi impulsivi e relè"],
  ["Punti luce", "Punti luce e corpi illuminanti"],
  ["Quadro elettrico", "Centralino, guida DIN e componenti"],
  ["Protezioni elettriche", "Magnetotermico e differenziale"],
  ["Impianto di una stanza", "Lettura e organizzazione dei circuiti"],
  ["Ricerca guasti", "Metodo, misure e diagnosi"],
  ["Progetto finale", "Progettazione e verifica dell'impianto"]
].map(([title, description], index) => ({
  id: index + 1,
  title,
  description,
  lessons: Array.from({ length: 5 }, (_, lessonIndex) => ({
    id: `${index + 1}.${lessonIndex + 1}`,
    title: [
      "Conosciamo i componenti",
      "A cosa servono",
      "Riconosci gli elementi",
      "Esercizio guidato",
      "Verifica del modulo"
    ][lessonIndex]
  }))
}));

export const wireColors = [
  { name: "Blu", value: "#2585e8", purpose: "Neutro (N)" },
  { name: "Marrone", value: "#8b552f", purpose: "Fase (L)" },
  { name: "Nero", value: "#20242b", purpose: "Conduttore di fase / comando, secondo progetto" },
  { name: "Grigio", value: "#9299a2", purpose: "Conduttore di fase / comando, secondo progetto" },
  { name: "Giallo/verde", value: "linear-gradient(90deg, #f3d52e 0 50%, #35a65a 50% 100%)", purpose: "Protezione (PE)" },
  { name: "Rosso", value: "#e34b4b", purpose: "Colore personalizzato per esercizi" },
  { name: "Arancione", value: "#f28a3c", purpose: "Colore personalizzato per esercizi" }
];
