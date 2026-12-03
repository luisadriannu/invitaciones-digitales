import type { EventData } from "@/app/types/EventData";

const invitation: EventData = {
  tipo: "primeracomunion",
  plan: "basic",
  design: { variant: "basicDual" },
  seo: {
    title: "Inés y Bruno · Dos motivos para celebrar",
    description:
      "Primera Comunión de Inés y cumpleaños de Bruno. 20 de noviembre de 2027. ¡Te esperamos!",
    image: "/pictures/christening/erik-david/bautizo-cielo.webp",
  },
  event: {
    name: "Inés",
    date: "20 Noviembre 2027",
    timeZone: "America/Mexico_City",
    ceremonyHour: "12:00 pm",
    partyHour: "4:00 pm",
    dressCode: "Sin código de vestimenta",
    dressCodeNote: "Ser puntual y divertirse",
  },
  companionBirthday: {
    name: "Bruno",
    age: 6,
    phrase: "¡Alerta de rugidos! Un gran dinosaurio cumple 6 años.",
    image: "/pictures/duo/aventura-jurasica.webp",
  },
  family: {
    parents: {
      mother: "Camila Robles",
      father: "Andrés Marín",
    },
    godparents: {
      woman: "Lidia Alba",
      man: "Daniel Soto",
    },
  },
  location: {
    church: "Capilla de las Azucenas",
    reception: "Terraza Los Olivos",
  },
  contact: {
    phone: "",
    confirmationDeadline: "14 de noviembre de 2027",
  },
  media: {
    coverImage: "/pictures/christening/erik-david/bautizo-cielo.webp",
    music: "/music/un-mundo-ideal.mp3",
    gallery: [],
  },
};

export default invitation;
