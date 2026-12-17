// Datos del negocio: se cambian aquí y se actualizan en toda la web.
export const site = {
  nombre: "Pinturas y Decoraciones Juan",
  titulo: "Pintor en Moraña y Pontevedra | Pinturas y Decoraciones Juan",
  descripcion:
    "Pintores en Moraña, Pontevedra y alrededores, con 15 años en el oficio: interiores, fachadas, suelos y canalones. Mira nuestras obras y pide presupuesto.",
  experiencia: "15 años en el oficio",
  telefono: "630 657 208",
  whatsapp: "34630657208",
  email: "pinturasydecojuan@gmail.com",
  zona: "Moraña, Pontevedra y alrededores",
  horario: "Lunes a viernes, de 9:00 a 17:00",
};

// Datos del titular para el aviso legal
export const titular = {
  nombre: "Juan Antonio Gómez Calvo",
  nif: "77406025P",
  domicilio: "Calvo, 3 - 36669 - Moraña (Pontevedra)",
};

export const enlaces = [
  { texto: "Servicios", href: "/#servicios" },
  { texto: "Proceso", href: "/#proceso" },
  { texto: "Trabajos", href: "/#trabajos" },
  { texto: "Colores", href: "/#colores" },
  { texto: "Contacto", href: "/#contacto" },
];

export const enlaceWhatsapp = (mensaje: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}`;
