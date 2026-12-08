import type { EventData } from "@/app/types/EventData";
import { basicEvents } from "@/app/data/basic";
import birthdayFlash from "@/app/data/flash/birthday";
import arismael from "./birthday/arismael";
import freddyKarel from "./christening/freddy-karel";
import christeningFlash from "@/app/data/flash/christening";
import graduationFlash from "@/app/data/flash/graduation";
import jose from "@/app/data/birthday/jose";
import mia from "@/app/data/birthday/mia";
import mateo from "@/app/data/birthday/mateo";
import santiagoFutbol from "@/app/data/birthday/santiago-futbol";
import eduardo from "@/app/data/birthday/eduardo";
import victoria from "@/app/data/birthday/victoria";
import nataliaDaliz from "@/app/data/birthday/natalia-daliz";
import camila from "@/app/data/christening/camila";
import renataSofia from "@/app/data/christening/renata-sofia";
import erikDavid from "@/app/data/christening/erik-david";
import kevinyjuana from "@/app/data/wedding/kevin-y-juana";
import kevinyjuanalight from "@/app/data/wedding/kevin-y-juana-light";
import leonYClara from "@/app/data/wedding/leon-y-clara";
import carlosYYazmin from "@/app/data/wedding/carlos-y-yazmin";
import valentina from "@/app/data/xv/valentina";
import julia from "@/app/data/xv/julia";
import deny from "@/app/data/xv/deny";
import alexaMarbella from "@/app/data/xv/alexa-marbella";
import karina from "@/app/data/graduation/karina";
import sofia from "@/app/data/firstcommunion/sofia";
import inesYBruno from "@/app/data/firstcommunion/ines-y-bruno";
import isabella from "@/app/data/firstcommunion/isabella";
import christmasDinner from "@/app/data/seasonal/christmas-dinner";
import christmasPosada from "@/app/data/seasonal/christmas-posada";
import newYearEve from "@/app/data/seasonal/new-year-eve";

const events: Record<string, EventData> = {
  ...basicEvents,
  arismael,
  "freddy-karel": freddyKarel,
  "cumple-flash": birthdayFlash,
  "bautizo-flash": christeningFlash,
  "graduacion-flash": graduationFlash,
  mateo,
  "santiago-futbol": santiagoFutbol,
  eduardo,
  mia,
  camila,
  "renata-sofia": renataSofia,
  "erik-david": erikDavid,
  jose,
  victoria,
  nataliaDaliz,
  kevinyjuana,
  kevinyjuanalight,
  "leon-y-clara": leonYClara,
  "carlos-y-yazmin": carlosYYazmin,
  valentina,
  julia,
  deny,
  "alexa-marbella": alexaMarbella,
  karina,
  sofia,
  "ines-y-bruno": inesYBruno,
  isabella,
  "cena-navidad": christmasDinner,
  "posada-navidena": christmasPosada,
  "ano-nuevo": newYearEve,
};

export default events;
