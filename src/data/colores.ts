// Dos filas de seis en la paleta
export const colores = [
  { nombre: "Blanco", valor: "#ffffff" },
  { nombre: "Marfil", valor: "#eadfcb" },
  { nombre: "Arena", valor: "#d3b88f" },
  { nombre: "Amarillo", valor: "#ecd27c" },
  { nombre: "Rosa", valor: "#dfb0ae" },
  { nombre: "Terracota", valor: "#b9694a" },
  { nombre: "Salvia", valor: "#a9bfa0" },
  { nombre: "Verde agua", valor: "#6d9d92" },
  { nombre: "Azul", valor: "#7fa6c4" },
  { nombre: "Petróleo", valor: "#24576a" },
  { nombre: "Esmeralda", valor: "#2a7d66" },
  { nombre: "Verde botella", valor: "#17614a" },
];

// Color con el que arranca la web. Debe ser uno de los nombres de arriba.
export const colorInicial = colores.find((c) => c.nombre === "Verde botella")!;
