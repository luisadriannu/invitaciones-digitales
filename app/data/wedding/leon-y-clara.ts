import type { EventData } from "@/app/types/EventData";

const leonYClara: EventData = {
  tipo: "boda",
  plan: "premium",
  seo: {
    title: "Boda de León y Clara",
    description:
      "Nos casamos. Acompaña a León y Clara a celebrar el día más importante de sus vidas.",
    image: "/pictures/wedding/azure/blue-floral.webp",
  },
  event: {
    timeZone: "America/Mexico_City",
    name: "León y Clara",
    date: "27 Noviembre 2027",
    ceremonyHour: "7:30 PM",
    partyHour: "6:00 PM",
    dressCode: "Formal",
    giftMessage:
      "Contar con ustedes en nuestra boda es el mejor regalo. Pero si desean pueden hacernos un obsequio en efectivo.\n\n¡Lluvia de sobres! Habrá un buzón en recepción.",
    itinerary: [
      {
        hour: "6:00 PM",
        title: "Cóctel de Bienvenida",
      },
      {
        hour: "7:30 PM",
        title: "Ceremonia Civil",
        description:
          " Nos gustaría contar con tu presencia en la ceremonia civil a las 7:30 p. m.",
      },
      {
        hour: "8:00 PM",
        title: "Protocolo",
      },
      {
        hour: "9:00 PM",
        title: "Cena",
      },
    ],
  },
  media: {
    coverImage: "/pictures/wedding/azure/blue-floral.webp",
    gallery: [],
    music: "/music/joan-sebastian-me-gustas.mp3",
  },
  location: {
    reception: "Jardín de las Acacias",
  },
  contact: {
    phone: "",
  },
  family: {
    toastGodparents: [
      "Andrea Solís",
      "Tomás Vera",
    ],
    groomParents: {
      father: "Julián Ríos",
      mother: "Elena Solís",
    },
    brideParents: {
      father: "Emilio Vega",
      mother: "Amalia Luna",
    },
  },
  design: {
    variant: "azure",
    colors: {
      primary: "#0096C7",
      secondary: "#CAF0F8",
      accent: "#0077B6",
      background: "#E0F7FA",
    },
  },
};

export default leonYClara;
