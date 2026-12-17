import type { ImageMetadata } from "astro";
import pistaAntes from "../assets/trabajos/pista-antes.jpg";
import pistaDespues from "../assets/trabajos/pista-despues.jpg";
import piscinaAntes from "../assets/trabajos/piscina-antes.jpg";
import piscinaDespues from "../assets/trabajos/piscina-despues.jpg";
import fachadaAntes from "../assets/trabajos/fachada-antes.jpg";
import fachadaDespues from "../assets/trabajos/fachada-despues.jpg";
import pasilloAntes from "../assets/trabajos/pasillo-antes.jpg";
import pasilloDespues from "../assets/trabajos/pasillo-despues.jpg";
import guarderiaAntes from "../assets/trabajos/guarderia-antes.jpg";
import guarderiaDespues from "../assets/trabajos/guarderia-despues.jpg";
import bajanteAntes from "../assets/trabajos/bajante-antes.jpg";
import bajanteDespues from "../assets/trabajos/bajante-despues.jpg";

// Para añadir un trabajo: guarda sus dos fotos en src/assets/trabajos/,
// impórtalas arriba y añade una entrada a la lista.
type Foto = {
  etiqueta: string;
  imagen: ImageMetadata;
  alt: string;
};

type Trabajo = {
  titulo: string;
  detalle: string;
  fotos: [Foto, Foto];
};

export const trabajos: Trabajo[] = [
  {
    titulo: "Pista deportiva",
    detalle: "Suelo, muros, líneas y hasta la canasta con su marco: todo pintado de nuevo.",
    fotos: [
      { etiqueta: "Antes", imagen: pistaAntes, alt: "Pista con el suelo verde gastado y con manchas" },
      { etiqueta: "Después", imagen: pistaDespues, alt: "La misma pista con el suelo verde uniforme y las líneas marcadas" },
    ],
  },
  {
    titulo: "Piscina",
    detalle: "El borde de piedra, pintado de blanco.",
    fotos: [
      { etiqueta: "Antes", imagen: piscinaAntes, alt: "Piscina con el borde de piedra gris y oscurecido" },
      { etiqueta: "Después", imagen: piscinaDespues, alt: "La misma piscina con el borde pintado de blanco" },
    ],
  },
  {
    titulo: "Fachada",
    detalle: "Primero la lavamos y después cambiamos el amarillo por un tono crema.",
    fotos: [
      { etiqueta: "Antes", imagen: fachadaAntes, alt: "Casa de dos plantas pintada de amarillo, con el andamio montado" },
      { etiqueta: "Casi terminada", imagen: fachadaDespues, alt: "La misma casa pintada de color crema, todavía con el andamio" },
    ],
  },
  {
    titulo: "Pasillo",
    detalle: "Paredes reparadas con masilla antes de pasar del azul al blanco.",
    fotos: [
      { etiqueta: "Antes", imagen: pasilloAntes, alt: "Pasillo azul con las zonas dañadas tapadas con masilla" },
      { etiqueta: "Después", imagen: pasilloDespues, alt: "Pasillo con las paredes lisas y blancas" },
    ],
  },
  {
    titulo: "Guardería",
    detalle: "Paredes con manchas y desconchones, ahora lisas y blancas.",
    fotos: [
      { etiqueta: "Antes", imagen: guarderiaAntes, alt: "Entrada de la guardería Pequenecos con la pared manchada y desconchada" },
      { etiqueta: "Casi terminada", imagen: guarderiaDespues, alt: "La misma entrada con la pared blanca, todavía con la escalera de trabajo" },
    ],
  },
  {
    titulo: "Bajantes y canalones",
    detalle: "Aquí cambiamos el tubo y dejamos la pared lisa. También arreglamos y pintamos canalones.",
    fotos: [
      { etiqueta: "Antes", imagen: bajanteAntes, alt: "Pared abierta con el tubo de la bajante cortado" },
      { etiqueta: "Después", imagen: bajanteDespues, alt: "La misma columna cerrada, lisa y pintada" },
    ],
  },
];
