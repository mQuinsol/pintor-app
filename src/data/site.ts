// Datos del negocio: se cambian aquí y se actualizan en toda la web.
export const site = {
  nombre: "Pinturas y Decoraciones Juan",
  descripcion:
    "Pintores con más de 10 años en el oficio. Mira nuestros trabajos, prueba colores y pide presupuesto por escrito.",
  experiencia: "Más de 10 años en el oficio",
  telefono: "630 657 208",
  whatsapp: "34630657208",
  email: "pinturasydecojuan@gmail.com",
  zona: "Moraña, Pontevedra y alrededores",
};

export const enlaces = [
  { texto: "Cómo trabajamos", href: "#como-trabajamos" },
  { texto: "Trabajos", href: "#trabajos" },
  { texto: "Colores", href: "#colores" },
  { texto: "Proceso", href: "#proceso" },
  { texto: "Contacto", href: "#contacto" },
];

export const enlaceWhatsapp = (mensaje: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}`;
