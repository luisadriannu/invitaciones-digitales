import type { EventData } from "@/app/types/EventData";

const freddyKarel: EventData = {
  tipo: "bautizo",
  plan: "basic",
  seo: {
    title: "Bautizo de Freddy Karel Mateo Duque",
    description: "Acompáñanos a celebrar mi bautizo el 27 de diciembre de 2026. Un día de fe, amor y gratitud.",
    image: "/pictures/christening/freddy-karel/freddy-04.jpg",
    imageWidth: 1600,
    imageHeight: 1292,
  },
  event: {
    name: "Freddy Karel Mateo Duque",
    date: "27 Diciembre 2026",
    timeZone: "America/Mexico_City",
    ceremonyHour: "10:00 AM",
    partyHour: "5:30 PM",
    dressCode: "",
    phrase: "Doy gracias a Dios por haberme dado la vida.\n\nA mis papás por esperarme con tanto amor.\n\nA mis padrinos porque me guiarán por el camino de la Fe.\n\nY a ustedes por acompañarme en este día tan importante.",
  },
  media: {
    music: "/pictures/christening/freddy-karel/la-cancion-mas-bella.mp3",
    coverImage: "/pictures/christening/freddy-karel/freddy-04.jpg",
    gallery: [
      "/pictures/christening/freddy-karel/freddy-01.jpg",
      "/pictures/christening/freddy-karel/freddy-02.jpg",
      "/pictures/christening/freddy-karel/freddy-03.jpg",
      "/pictures/christening/freddy-karel/freddy-04.jpg",
    ],
  },
  family: {
    parents: { father: "Fredi Mateo Miguel", mother: "Mónica Duque Pérez" },
    godparents: { man: "Arquímedes Lozano Flores", woman: "Tania Núñez Andrés" },
  },
  location: {
    church: "Parroquia Esquipulas",
    churchMapUrl: "https://maps.app.goo.gl/4WyJnxZzp6ZcFvWe7",
    reception: "Salón Maestra Gloria · Tanganhuato",
    receptionDirections: "Por la entrada del centro de salud, tres cuadras hacia abajo.",
    receptionMapUrl: "https://maps.app.goo.gl/C9FZmLSEpKRzi1MQ8",
  },
  contact: { phone: "524438709603" },
  design: {
    variant: "basic", opening: true, motif: "olive",
    colors: { primary: "#42543B", secondary: "#758063", accent: "#A88A4D", background: "#F7F4E9" },
  },
};

export default freddyKarel;
