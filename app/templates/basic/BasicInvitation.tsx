"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CakeSlice, Church, GraduationCap, Wheat, Sparkles, Snowflake, TreePine, MapPin, ExternalLink, CalendarDays, Clock, ArrowDown, MessageCircle, X } from "lucide-react";
import Gallery from "@/app/components/Gallery";
import CountDown from "@/app/components/CountDown";
import MusicButton from "@/app/components/MusicButton";
import { Music2, Pause } from "lucide-react";
import musicStyles from "@/app/components/MusicButton.module.css";
import type { EventData } from "@/app/types/EventData";
import styles from "./BasicInvitation.module.css";

const themes = {
  cumple: { label: "Mi cumpleaños", intro: "Un día para celebrar", closing: "¡La fiesta es mejor contigo!", Icon: CakeSlice },
  bautizo: { label: "Mi bautizo", intro: "Un regalo del cielo", closing: "Gracias por ser parte de esta bendición", Icon: Church },
  graduacion: { label: "Mi graduación", intro: "El comienzo de algo grande", closing: "¡Celebremos todo lo que viene!", Icon: GraduationCap },
  primeracomunion: { label: "Mi primera comunión", intro: "Un encuentro lleno de amor", closing: "Te espero con mucha ilusión", Icon: Wheat },
  evento: { label: "Celebración especial", intro: "Una fecha para compartir", closing: "¡Celebremos juntos esta temporada!", Icon: Sparkles },
};

export default function BasicInvitation({ data }: { data: EventData }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const openingAudio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [opened, setOpened] = useState(!data.design?.opening);
  const reducedMotion = useReducedMotion();
  const theme = themes[data.tipo as keyof typeof themes];
  const { Icon } = theme;
  const confirmation = data.contact.confirmationLink || (data.contact.phone
    ? `https://wa.me/${data.contact.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`¡Hola! Confirmo mi asistencia al evento de ${data.event.name}.`)}`
    : undefined);
  const reveal = {
    initial: { opacity: 1, y: reducedMotion ? 0 : 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: reducedMotion ? 0 : 0.65 },
  };
  // La cuenta regresiva comienza en la ceremonia cuando la hay.
  const countdownData = { ...data, event: { ...data.event, partyHour: data.event.ceremonyHour || data.event.partyHour } };
  const snowEffect = data.design?.effect === "snow";
  const confettiEffect = data.design?.effect === "confetti";
  const oliveTheme = data.design?.motif === "olive";

  function playMusic() {
    void openingAudio.current?.play().catch(() => setPlaying(false));
  }

  function openInvitation() {
    // Start synchronously from the click so mobile browsers allow sound.
    playMusic();
    window.scrollTo({ top: 0, behavior: "instant" });
    setOpened(true);
  }

  return (
    <>
      {data.design?.opening && data.media.music && <audio ref={openingAudio}
        src={data.media.music} preload="none" loop
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setPlaying(false)} />}
      <AnimatePresence>
        {!opened && data.design?.opening && (
          <motion.section
            className={`${styles.opening} ${oliveTheme ? styles.oliveOpening : ""}`}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: reducedMotion ? 1 : 1.02 }}
            transition={{ duration: reducedMotion ? 0 : 0.65 }}
            aria-label="Portada de la invitación"
          >
            <Image
              src={data.media.coverImage}
              alt=""
              fill
              priority
              sizes="100vw"
              className={styles.openingImage}
            />
            <div className={styles.openingShade} />
            <div className={styles.openingLights} aria-hidden="true">
              {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
            </div>
            <motion.div
              className={styles.openingCard}
              initial={reducedMotion ? false : { opacity: 0, y: 24, scale: .97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reducedMotion ? 0 : .8 }}
            >
              <Church size={31} strokeWidth={1.2} aria-hidden="true" />
              <p>Un regalo del cielo</p>
              <h1>{data.event.name}</h1>
              <span>Mi bautizo · {data.event.date}</span>
              <button type="button" onClick={openInvitation}>
                Abrir invitación <Sparkles size={16} aria-hidden="true" />
              </button>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

    <main inert={!opened} className={`${styles.page} ${!opened ? styles.pageLocked : ""} ${styles[data.tipo]} ${oliveTheme ? styles.oliveTheme : ""} ${snowEffect ? styles.snowTheme : ""} ${confettiEffect ? styles.confettiTheme : ""}`} style={{
      "--ink": data.design?.colors?.primary || "#826534",
      "--paper": data.design?.colors?.background || "#faf5e9",
      "--accent": data.design?.colors?.accent || "#c6a55b",
    } as CSSProperties}>
      {data.media.music && (data.design?.opening ? opened && <button
        type="button" className={musicStyles.button}
        style={{ "--music-color": data.design?.colors?.primary || "#826534", "--music-background": data.design?.colors?.background || "#faf5e9" } as CSSProperties}
        aria-label={playing ? "Pausar música" : "Reproducir música"}
        title={playing ? "Pausar música" : "Reproducir música"}
        onClick={() => { if (openingAudio.current?.paused) playMusic(); else openingAudio.current?.pause(); }}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Music2 size={19} aria-hidden="true" />}
      </button> : <MusicButton src={data.media.music} color={data.design?.colors?.primary} backgroundColor={data.design?.colors?.background} />)}
      {snowEffect && (
        <div className={styles.snowfall} aria-hidden="true">
          {Array.from({ length: 28 }, (_, index) => (
            <i
              key={index}
              style={{
                "--snow-left": `${(index * 37) % 100}%`,
                "--snow-delay": `${-(index % 11) * 1.15}s`,
                "--snow-duration": `${9 + (index % 7)}s`,
                "--snow-size": `${5 + (index % 5) * 2}px`,
                "--snow-drift": `${-18 + (index % 7) * 7}px`,
              } as CSSProperties}
            />
          ))}
        </div>
      )}
      <header className={styles.hero}>
        <motion.div
          className={`${styles.cover} ${data.media.framedCover ? styles.framedCover : ""}`}
          initial={reducedMotion ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.2, ease: "easeOut" }}
        >
          <Image src={data.media.coverImage} alt={`Retrato de ${data.event.name}`} fill preload sizes="(max-width: 760px) 100vw, 760px" className={styles.coverImage} />
        </motion.div>
        {data.tipo === "bautizo" && (
          <div className={styles.baptismAmbient} aria-hidden="true">
            {Array.from({ length: 8 }, (_, index) => <i key={index}>✦</i>)}
          </div>
        )}
        {data.tipo === "evento" && (
          <div className={styles.seasonalParticles} aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => <i key={index}>✦</i>)}
          </div>
        )}
        {snowEffect && (
          <div className={styles.christmasCorners} aria-hidden="true">
            <TreePine />
            <Snowflake />
            <TreePine />
          </div>
        )}
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>{theme.intro}</p>
          <div className={styles.emblem}><Icon size={32} strokeWidth={1.3} aria-hidden="true" /></div>
          <p className={styles.label}>{theme.label}</p>
          <h1>{data.event.name}</h1>
          {data.event.age !== undefined && <p className={styles.age}>¡Cumplo {data.event.age} {data.event.age === 1 ? "año" : "años"}!</p>}
          <p className={styles.heroDate}>{data.event.date}</p>
          <a href="#bienvenida" className={styles.scroll}>Desliza para descubrir <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </header>

      <motion.section {...reveal} id="bienvenida" className={`${styles.section} ${styles.welcome}`}>
        <span className={styles.flourish} aria-hidden="true">✦</span>
        <p className={styles.eyebrow}>Estás invitado</p>
        <h2>Los momentos más bonitos<br /><em>se comparten</em></h2>
        {oliveTheme ? (
          <div className={styles.blessing}>
            <Image className={styles.carouselHorse} src="/pictures/christening/freddy-karel/carousel-horse.png" alt="" width={1333} height={1180} sizes="240px" />
            <blockquote className={styles.blessingText}>
              <span className={styles.quoteMark} aria-hidden="true">“</span>
              {data.event.phrase?.split(/\n\s*\n/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              <span className={`${styles.quoteMark} ${styles.quoteClose}`} aria-hidden="true">”</span>
            </blockquote>
          </div>
        ) : <p className={styles.phrase}>{data.event.phrase}</p>}
        {snowEffect && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.8 }}
            className={styles.christmasTreeDecor}
            aria-hidden="true"
          >
            <Image
              src="/pictures/seasonal/december-2026/decor/christmas-tree-gifts.webp"
              alt=""
              width={720}
              height={1080}
              sizes="(max-width: 760px) 78vw, 330px"
            />
          </motion.div>
        )}
      </motion.section>

      <motion.section {...reveal} className={`${styles.section} ${styles.countdown}`}>
        <p className={styles.eyebrow}>Cada vez falta menos</p>
        <h2>Nos vemos en…</h2>
        <CountDown data={countdownData} />
        <p className={styles.smallNote}>Guarda la fecha y acompáñame</p>
        {snowEffect && (
          <Image
            className={styles.christmasGarland}
            src="/pictures/seasonal/december-2026/decor/christmas-garland.webp"
            alt=""
            width={1100}
            height={375}
            sizes="(max-width: 760px) 100vw, 700px"
            aria-hidden="true"
          />
        )}
      </motion.section>

      {data.family && <motion.section {...reveal} className={`${styles.section} ${styles.family}`}>
        <Icon size={30} strokeWidth={1.2} aria-hidden="true" />
        <p className={styles.eyebrow}>Con amor y gratitud</p>
        <h2>Mi familia</h2>
        {data.family.parents && <div className={styles.familyGroup}>
          <h3>Con la bendición de mis padres</h3>
          <p>{oliveTheme ? data.family.parents.father : data.family.parents.mother}<span>&</span>{oliveTheme ? data.family.parents.mother : data.family.parents.father}</p>
        </div>}
        {data.family.godparents && <div className={styles.familyGroup}>
          <h3>Con el cariño de mis padrinos</h3>
          <p>{oliveTheme ? data.family.godparents.man : data.family.godparents.woman}<span>&</span>{oliveTheme ? data.family.godparents.woman : data.family.godparents.man}</p>
        </div>}
      </motion.section>}

      <motion.section {...reveal} className={`${styles.section} ${styles.details}`}>
        <p className={styles.eyebrow}>Todo listo para nuestro encuentro</p>
        <h2>¿Cuándo y dónde?</h2>
        <div className={styles.date}><CalendarDays size={21} aria-hidden="true" /><p>{data.event.date}</p></div>
        {data.location.event && <p className={styles.school}>{data.location.event}</p>}
        <div className={styles.venues}>
          {data.location.church && <div className={styles.venue}>
            <Church size={30} strokeWidth={1.3} aria-hidden="true" />
            <h3>Ceremonia religiosa</h3><p>{data.location.church}</p>
            <p className={styles.hour}><Clock size={15} aria-hidden="true" />{data.event.ceremonyHour}</p>
            {data.location.churchMapUrl && <a className={`${styles.outlineButton} ${oliveTheme ? styles.locationButton : ""}`} href={data.location.churchMapUrl} target="_blank" rel="noopener noreferrer" aria-label="Ver ubicación de la ceremonia religiosa"><ExternalLink size={18} aria-hidden="true" />{oliveTheme ? "Ver ubicación" : "Ver ubicación de la ceremonia"}</a>}
          </div>}
          {(data.location.reception || data.location.place) && <div className={styles.venue}>
            <MapPin size={30} strokeWidth={1.3} aria-hidden="true" />
            <h3>{data.location.church ? "Recepción" : "La celebración"}</h3>
            <p>{data.location.reception || data.location.place}</p>
            {data.location.receptionDirections && <div className={styles.venueDirections}>
              <strong>Referencia para llegar</strong>
              <p>{data.location.receptionDirections}</p>
            </div>}
            <p className={styles.hour}><Clock size={15} aria-hidden="true" />{data.event.partyHour}</p>
            {data.location.receptionMapUrl && <a className={`${styles.outlineButton} ${oliveTheme ? styles.locationButton : ""}`} href={data.location.receptionMapUrl} target="_blank" rel="noopener noreferrer" aria-label="Ver ubicación de la recepción"><ExternalLink size={18} aria-hidden="true" />{oliveTheme ? "Ver ubicación" : "Ver ubicación de la recepción"}</a>}
          </div>}
        </div>
        {data.location.mapUrl && <a className={styles.outlineButton} href={data.location.mapUrl} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" />{data.location.church ? "Ver ubicación de la recepción" : "Ver ubicación"}</a>}
        {data.event.dressCode && <div className={styles.dressCode}><p className={styles.eyebrow}>Código de vestimenta</p><p>{data.event.dressCode}</p><span>{data.event.dressCodeNote || "Tu mejor sonrisa será el complemento perfecto."}</span></div>}
      </motion.section>

      {data.media.gallery.length > 0 && <motion.section {...reveal} className={`${styles.section} ${styles.gallery}`}>
        <p className={styles.eyebrow}>Recuerdos que guardo en el corazón</p>
        <h2>Momentos especiales</h2>
        <Gallery images={data.media.gallery} />
        <p className={styles.smallNote}>Desliza para ver más recuerdos</p>
      </motion.section>}

      <motion.section {...reveal} className={`${styles.section} ${styles.rsvp}`}>
        <MessageCircle size={30} strokeWidth={1.2} aria-hidden="true" />
        <p className={styles.eyebrow}>¿Me acompañas?</p>
        <h2>Tu lugar está aquí</h2>
        <p className={styles.phrase}>Me encantará contar contigo. Confirma tu asistencia para preparar juntos un día inolvidable.</p>
        {snowEffect && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.7 }}
            className={styles.christmasGifts}
            aria-hidden="true"
          >
            <Image
              src="/pictures/seasonal/december-2026/decor/christmas-gifts.webp"
              alt=""
              width={900}
              height={507}
              sizes="(max-width: 760px) 90vw, 430px"
            />
          </motion.div>
        )}
        <button className={styles.button} onClick={() => dialog.current?.showModal()}>Confirmar asistencia</button>
      </motion.section>
      <footer className={styles.footer}><span aria-hidden="true">✦</span><p>{theme.closing}</p><strong>{data.event.name}</strong></footer>

      <dialog ref={dialog} className={styles.dialog} aria-labelledby="confirmation-title" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={styles.dialogContent}>
          <button className={styles.close} aria-label="Cerrar confirmación" onClick={() => dialog.current?.close()}><X size={22} /></button>
          <MessageCircle size={32} strokeWidth={1.3} aria-hidden="true" />
          <h2 id="confirmation-title">Confirmar asistencia</h2>
          {confirmation ? <><p>Envía tu confirmación por WhatsApp. ¡Gracias por compartir este día conmigo!</p><a className={styles.button} href={confirmation} target="_blank" rel="noopener noreferrer" onClick={() => dialog.current?.close()}>Enviar confirmación</a></>
            : <><p>El número de WhatsApp para confirmar asistencia se agregará próximamente.</p><button className={styles.button} onClick={() => dialog.current?.close()}>Entendido</button></>}
        </div>
      </dialog>
    </main>
    </>
  );
}
