import type { Metadata } from "next";
import Image from "next/image";
import { DynaPuff } from "next/font/google";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import MobileOnly from "@/app/components/MobileOnly";
import MonarqueSignature from "@/app/components/MonarqueSignature";
import styles from "./leonel.module.css";

const portrait = {
  src: "/pictures/birthday/leonel/retrato.webp",
  width: 384,
  height: 432,
  alt: "Leonel con su peto verde",
};
const storybook = DynaPuff({
  subsets: ["latin"],
  weight: "600",
  display: "swap",
});
const street = "Paseos del Alba 121";
const city = "Cuautitlán Izcalli";
const map =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${street}, ${city}, Estado de México, México`);
const whatsapp =
  "https://wa.me/525548829740?text=" +
  encodeURIComponent(
    "¡Hola! Quiero confirmar mi asistencia al primer cumpleaños de Leonel. Mi nombre es ",
  );

export const metadata: Metadata = {
  title: "Leonel · Mi primer cumpleaños",
  description:
    "Acompáñame a celebrar mi primer año el 26 de diciembre de 2026.",
  openGraph: {
    title: "Leonel · Mi primer cumpleaños",
    images: [
      {
        url: portrait.src,
        width: portrait.width,
        height: portrait.height,
        alt: portrait.alt,
      },
    ],
  },
  robots: { index: false, follow: false },
};

export default function LeonelBirthday() {
  return (
    <MobileOnly>
      <main className={styles.page}>
        <article
          className={styles.card}
          aria-label="Primer cumpleaños de Leonel"
        >
          <div className={styles.poster}>
            <div className={styles.copy}>
              <header>
                <p className={styles.kicker}>¡Te invito a mi fiesta!</p>
                <div className={styles.identity}>
                  <div className={styles.portraitFrame}>
                    <Image
                      className={styles.portrait}
                      {...portrait}
                      sizes="(max-width: 460px) 25vw, 115px"
                      preload
                    />
                    <span className={styles.dinoTracks} aria-hidden="true" />
                    <span className={styles.dinoEgg} aria-hidden="true" />
                  </div>
                  <div>
                    <h1 className={storybook.className}>Leonel</h1>
                    <p className={styles.age}>
                      Cumple <strong>1 año</strong>
                    </p>
                  </div>
                </div>
              </header>
              <section
                className={styles.details}
                aria-label="Datos de la fiesta"
              >
                <time
                  className={styles.date}
                  dateTime="2026-12-26T15:00:00-06:00"
                  aria-label="Sábado 26 de diciembre de 2026 a las 3 de la tarde"
                >
                  Sábado 26 de diciembre de 2026
                  <span>A las 3:00 p. m.</span>
                </time>
                <address>
                  <a
                    className={styles.map}
                    href={map}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver ubicación de ${street}, ${city} en Google Maps`}
                  >
                    <MapPin size={16} aria-hidden="true" />
                    <span>
                      {street}
                      <small>{city}</small>
                    </span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </address>
              </section>
            </div>
          </div>
          <footer className={styles.footer}>
            <a
              className={styles.confirm}
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" /> Confirmar
              asistencia
            </a>
            <MonarqueSignature compact />
          </footer>
        </article>
      </main>
    </MobileOnly>
  );
}
