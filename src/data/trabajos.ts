import type { ImageMetadata } from "astro";
import fachada from "../assets/trabajos/fachada.jpg";
import escalera from "../assets/trabajos/escalera.jpg";
import cocina from "../assets/trabajos/cocina.jpg";
import salon from "../assets/trabajos/salon.jpg";

// Para añadir un trabajo: guarda la foto en src/assets/trabajos/,
// impórtala arriba y añade una entrada a la lista.
type Trabajo = {
  titulo: string;
  detalle: string;
  foto: ImageMetadata;
  alt: string;
};

export const trabajos: Trabajo[] = [
  {
    titulo: "Fachada",
    detalle: "Andamio alrededor de la casa para llegar bien a todas las zonas.",
    foto: fachada,
    alt: "Casa de dos plantas con andamio y botes de pintura delante",
  },
  {
    titulo: "Salón",
    detalle: "Juntas y tornillos tapados antes de dar la primera mano.",
    foto: salon,
    alt: "Salón en obra, con las juntas de las placas de yeso tapadas",
  },
  {
    titulo: "Cocina",
    detalle: "Muebles, encimera y campana cubiertos con plástico.",
    foto: cocina,
    alt: "Cocina con todos los muebles cubiertos con plástico",
  },
  {
    titulo: "Escalera",
    detalle: "Peldaños y pasamanos protegidos uno a uno.",
    foto: escalera,
    alt: "Escalera con los peldaños y el pasamanos cubiertos con papel y cinta",
  },
];
