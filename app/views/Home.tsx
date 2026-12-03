"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { basicSamples } from "@/app/data/basic";
import { ArrowDown, ArrowUpRight, Gift, Mail, Sparkles, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { Variants } from "motion/react";
import { flashEvents } from "@/app/flash/data";
import flashStyles from "@/app/flash/flash.module.css";
import InvitationCardAction from "@/app/components/InvitationCardAction";
import InvitationPlanBanner from "@/app/components/InvitationPlanBanner";
import FlashPriceBadge from "@/app/components/FlashPriceBadge";
import HomeFooter from "@/app/components/HomeFooter";
import type { InvitationPlan } from "@/app/data/plans";
import styles from "./Home.module.css";

function BotanicalSprig({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 160 260"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      className={`${styles.botanical} ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M35 250C115 185 48 90 126 12" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${i % 2 ? -6 : 0} ${i * 41})`}>
          <path d="M89 49C58 49 51 27 54 13C77 17 90 31 89 49ZM87 65C117 62 135 46 136 30C109 31 91 45 87 65" />
          <path d="M89 49L62 24M87 65L125 40" opacity="0.55" />
        </g>
      ))}
    </svg>
  );
}

const eventCategories = [
  "Cumpleaños",
  "XV Años",
  "Boda",
  "Bautizo",
  "Primera Comunión",
  "Graduación",
  "Eventos de temporada",
] as const;

const seasonalSamples = [
  {
    title: "Cena de Navidad",
    subtitle: "Una noche para compartir",
    image: "/pictures/seasonal/december-2026/christmas-dinner.webp",
    href: "/evento/cena-navidad",
  },
  {
    title: "Posada Navideña",
    subtitle: "Tradición, luces y alegría",
    image: "/pictures/seasonal/december-2026/christmas-posada.webp",
    href: "/evento/posada-navidena",
  },
  {
    title: "Celebración de Año Nuevo",
    subtitle: "Brindemos por lo que comienza",
    image: "/pictures/seasonal/december-2026/new-year-eve.webp",
    href: "/evento/ano-nuevo",
  },
] as const;

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

const stagger: Variants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const PROMOTION_STORAGE_KEY = "monarque-premium-basic-promo-2026-dismissed";

export default function Home({
  samplePlans,
}: {
  samplePlans: Record<string, InvitationPlan>;
}) {
  const [category, setCategory] = useState("Todas");
  const [plan, setPlan] = useState<"todos" | "basic" | "premium" | "flash">(
    "todos",
  );
  const [showPromotion, setShowPromotion] = useState(false);
  const promotionCloseRef = useRef<HTMLButtonElement>(null);

  const dismissPromotion = useCallback(() => {
    setShowPromotion(false);
    try {
      window.localStorage.setItem(PROMOTION_STORAGE_KEY, "true");
    } catch {
      // The modal can still close when browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(PROMOTION_STORAGE_KEY) === "true") return;
    } catch {
      // Show the promotion when browser storage is unavailable.
    }

    const frame = requestAnimationFrame(() => {
      setShowPromotion(true);
      requestAnimationFrame(() => promotionCloseRef.current?.focus());
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!showPromotion) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissPromotion();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dismissPromotion, showPromotion]);

  const samples = [
    {
      category: "Boda",
      title: "Boda de León y Clara",
      image: "/pictures/wedding/azure/blue-floral.webp",
      href: "/boda/leon-y-clara",
    },
    {
      category: "Primera Comunión",
      title: "Comunión y cumpleaños · Inés y Bruno",
      image: "/pictures/duo/aventura-jurasica.webp",
      href: "/primeracomunion/ines-y-bruno",
    },
    ...basicSamples.map((sample) => ({
      category: sample.category,
      title: sample.title,
      subtitle: "Básico",
      image: sample.image,
      href: `/${sample.tipo}/${sample.slug}`,
    })),
    {
      category: "XV Años",
      title: "XV de Julia · Jardín de rosas",
      image: "/pictures/xv/julia/xv-julia-3.jpg",
      href: "/xv/julia",
    },
    {
      category: "Cumpleaños",
      title: "Cumpleaños de Mateo",
      subtitle: "Jurásica",
      image: "/pictures/birthday/mateo/jurassic-expedition.webp",
      href: "/cumple/mateo",
    },
    {
      category: "Cumpleaños",
      title: "Cumpleaños de Santiago",
      subtitle: "Premium",
      image: "/pictures/birthday/santiago-futbol/football.svg",
      href: "/cumple/santiago-futbol",
    },
    {
      category: "Cumpleaños",
      title: "Cumpleaños de Mía",
      subtitle: "Guerreras pop",
      image: "/pictures/birthday/mia/guerreras-pop-hd.webp",
      href: "/cumple/mia",
    },
    {
      category: "Primera Comunión",
      title: "Primera Comunión",
      image: "/pictures/firstcommunion/sofia/sofia-1.jpg",
      href: "/primeracomunion/sofia",
    },
    {
      category: "Primera Comunión",
      title: "Primera Comunión · Isabella",
      subtitle: "Premium",
      image: "/pictures/firstcommunion/isabella/isabella-1.jpg",
      href: "/primeracomunion/isabella",
    },
    {
      category: "Graduación",
      title: "Graduación",
      image: "/pictures/graduation/karina/graduation-1.jpg",
      href: "/graduacion/karina",
    },
    {
      category: "XV Años",
      title: "XV Años",
      image: "/pictures/xv/valentina/xv-1.jpeg",
      href: "/xv/valentina",
    },
    {
      category: "Cumpleaños",
      title: "Cumpleaños",
      subtitle: "Clásica",
      image: "/pictures/birthday/jose/jose-1.jpg",
      href: "/cumple/jose",
    },
    {
      category: "Cumpleaños",
      title: "Cumpleaños Victoria",
      subtitle: "Pastel",
      image: "/pictures/birthday/victoria/victoria-4.jpg",
      href: "/cumple/victoria",
    },
    {
      category: "Cumpleaños",
      title: "Cumpleaños · Natalia Dalíz",
      subtitle: "Verano tropical",
      thumbnailName: "Natalia Dalíz",
      image: "/pictures/birthday/natalia-daliz/tropical-disco-frame.webp",
      href: "/cumple/nataliaDaliz",
    },
    {
      category: "Boda",
      title: "Boda Clásica",
      subtitle: "Clásica",
      image: "/pictures/wedding/kevin-y-juana/kevin-y-juana-1.jpg",
      href: "/boda/kevinyjuana",
    },
    {
      category: "Boda",
      title: "Boda Light",
      subtitle: "Light",
      image: "/pictures/wedding/kevin-y-juana/kevin-y-juana-5.jpg",
      href: "/boda/kevinyjuanalight",
    },
    {
      category: "Bautizo",
      title: "Bautizo",
      image: "/pictures/christening/camila/camila-1.jpg",
      href: "/bautizo/camila",
    },
    {
      category: "Bautizo",
      title: "Bautizo · Renata Sofía",
      subtitle: "Cielo de lavanda",
      image: "/pictures/christening/renata/bautizo-1.jpg",
      href: "/bautizo/renata-sofia",
    },
    {
      title: "Cumpleaños Dinosaurios",
      category: "Cumpleaños",
      image: "/pictures/birthday/vicente/Jurassic_Park.svg",
      href: "/cumple/eduardo",
    },
  ];

  const filteredSamples = samples.filter(
    (sample) =>
      (category === "Todas" || sample.category === category) &&
      (plan === "todos" || samplePlans[sample.href] === plan),
  );
  const showFlash =
    (category === "Todas" || category === "Flash") &&
    (plan === "todos" || plan === "flash");
  const showSeasonal =
    (category === "Todas" || category === "Eventos de temporada") &&
    (plan === "todos" || plan === "basic");
  const resultCount =
    filteredSamples.length +
    (showSeasonal ? seasonalSamples.length : 0) +
    (showFlash ? Object.keys(flashEvents).length : 0);
  const promotionMessage = encodeURIComponent(
    "Hola, me interesa la promoción Premium + invitación Básica gratis. Quisiera recibir más información.",
  );

  return (
    <>
      <AnimatePresence>
        {showPromotion && (
          <motion.div
            className={styles.promotionBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.section
              className={`${styles.promotion} ${styles.promotionModalCard}`}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="promotion-title"
            >
              <button
                ref={promotionCloseRef}
                type="button"
                className={styles.promotionClose}
                onClick={dismissPromotion}
                aria-label="Cerrar promoción"
              >
                <X size={20} aria-hidden="true" />
              </button>
              <div className={styles.promotionGlow} aria-hidden="true" />
              <span className={styles.promotionSparkle} aria-hidden="true">
                ✦
              </span>
              <div className={styles.promotionIcon} aria-hidden="true">
                <Gift size={27} strokeWidth={1.25} />
              </div>
              <div className={styles.promotionCopy}>
                <p>Promoción especial · Cupos limitados</p>
                <h2 id="promotion-title">
                  Invitación Premium
                  <em>+ Básica gratis</em>
                </h2>
                <div className={styles.promotionPrice}>
                  <span>Todo por</span>
                  <strong>$550</strong>
                  <small>MXN</small>
                </div>
                <a
                  href={`https://wa.me/522206283499?text=${promotionMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quiero la promoción
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <small className={styles.promotionTerms}>
                  Válida del 17 de noviembre al 7 de diciembre de 2026
                </small>
              </div>
              <Sparkles className={styles.promotionStars} aria-hidden="true" />
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="min-h-screen bg-[#FAF8F4] relative overflow-hidden">
        {/* Glow dorado */}
        <div
          className="
          absolute
          inset-0
          pointer-events-none
          opacity-40
          bg-[radial-gradient(circle_at_top,#D4AF3730,transparent_55%)]
        "
        />

        <div className="max-w-7xl mx-auto px-6 py-10 sm:py-16 relative z-10">
          {/* HERO */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={stagger}
            className={`${styles.hero} text-center mb-20`}
          >
            <BotanicalSprig className={styles.leftBranch} />
            <BotanicalSprig className={styles.rightBranch} />
            <div className={styles.sparkles} aria-hidden="true">
              <span>✦</span>
              <span>✦</span>
              <span>✧</span>
              <span>✦</span>
            </div>
            <motion.div
              variants={fadeUp}
              className={styles.seal}
              aria-hidden="true"
            >
              <Mail size={25} strokeWidth={1.1} />
            </motion.div>
            <motion.span
              variants={fadeUp}
              className="
              block
              uppercase
              tracking-[0.35em] sm:tracking-[0.6em]
              text-[11px]
              text-[#B8860B]
              mb-6
            "
            >
              - Monarque - <br />{" "}
              <span className="pt-2">Invitaciones Digitales</span>
            </motion.span>

            <br />

            <motion.h1
              variants={fadeUp}
              className="
              text-[clamp(2rem,9vw,3rem)]
              md:text-7xl
              font-light    text-[#2B2927]
              leading-[1.15]
              mb-8
            "
            >
              Tu evento merece
              <span className="block">una invitación</span>
              <span
                className="
                block
                font-serif
                italic
                text-[#C99432]
                text-[1.15em]
                mt-1
              "
              >
                Inolvidable.
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{
                delay: 0.5,
                duration: 0.8,
                ease: "easeOut",
              }}
              className="
              flex
              items-center
              justify-center
              gap-3
              mx-auto
              mb-8
              origin-center
            "
            >
              {/* Línea izquierda */}
              <div
                className="
                w-10 sm:w-14
                h-px
                bg-gradient-to-r
                from-transparent
                to-[#D4AF37]
              "
              />

              {/* Ornamento central */}
              <div className="relative flex items-center justify-center">
                <span
                  className="
                  absolute
                  w-5 h-5
                  rounded-full
                  bg-[#D4AF37]/10
                  blur-[2px]
                "
                />
                <span
                  className="
        relative
        w-2 h-2
        rotate-45
        border
        border-[#D4AF37]
        bg-[#FAF7EF]
      "
                />
              </div>

              {/* Línea derecha */}
              <div
                className="
      w-10 sm:w-14
      h-px
      bg-gradient-to-l
      from-transparent
      to-[#D4AF37]
    "
              />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="
            
              text-[#6A635C]
              text-lg
              max-w-2xl
              mx-auto
              leading-relaxed
            "
            >
              Sorprende desde el primer mensaje con una invitación digital
              diseñada especialmente para tu celebración.
            </motion.p>
            <motion.a
              variants={fadeUp}
              href="#muestras"
              className={styles.explore}
            >
              Descubre las invitaciones{" "}
              <ArrowDown size={15} aria-hidden="true" />
            </motion.a>
          </motion.section>

          <motion.section
            className={`${styles.promotion} ${styles.promotionInlineCard}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            aria-labelledby="promotion-inline-title"
          >
            <div className={styles.promotionGlow} aria-hidden="true" />
            <div className={styles.promotionIcon} aria-hidden="true">
              <Gift size={27} strokeWidth={1.25} />
            </div>
            <div className={styles.promotionCopy}>
              <p>Promoción por tiempo limitado</p>
              <h2 id="promotion-inline-title">
                Invitación Premium
                <em>+ Básica gratis</em>
              </h2>
              <div className={styles.promotionInlineFooter}>
                <div className={styles.promotionPrice}>
                  <strong>$550</strong>
                  <small>MXN</small>
                </div>
                <a
                  href={`https://wa.me/522206283499?text=${promotionMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quiero la promoción
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
              <small className={styles.promotionTerms}>
                Válida del 17 de noviembre al 7 de diciembre de 2026
              </small>
            </div>
          </motion.section>

          <br />

          {/* GALERÍA */}
          <section id="muestras" className="scroll-mt-8">
            <div className="flex items-center justify-center gap-6 mb-12">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-px bg-[#D4AF37]/40"
              />

              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="
              text-[#2B2927]
                text-3xl
                md:text-5xl
                font-light
                whitespace-nowrap
              "
              >
                Muestras
              </motion.h2>

              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: 80 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="h-px bg-[#D4AF37]/40"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="
              text-center
              text-[#6A635C]
              text-sm
              md:text-base
              -mt-6
              mb-12
              flex
              items-center
              justify-center
              gap-2
              underline
            "
            >
              Toca cualquiera de las muestras para abrir la invitación
            </motion.p>

            <div className="mx-auto mb-10 max-w-sm">
              <label
                htmlFor="event-category"
                className="mb-2 block text-sm font-medium text-[#6A635C]"
              >
                Selecciona el tipo de evento
              </label>
              <select
                id="event-category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className="w-full rounded-xl border border-[#D4AF37]/40 bg-white px-4 py-3 text-[#2B2927] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
              >
                <option value="Todas">Todas las categorías</option>
                {eventCategories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <label
                htmlFor="event-plan"
                className="mb-2 mt-6 block text-sm font-medium text-[#6A635C]"
              >
                Selecciona el tipo de plan
              </label>
              <select
                id="event-plan"
                value={plan}
                onChange={(event) => setPlan(event.target.value as typeof plan)}
                className="w-full rounded-xl border border-[#D4AF37]/40 bg-white px-4 py-3 text-[#2B2927] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
              >
                <option value="todos">Todos los planes</option>
                <option value="premium">Premium</option>
                <option value="basic">Básico</option>
                <option value="flash">Flash</option>
              </select>
              <p
                role="status"
                className="mt-3 text-center text-xs text-[#6A635C]"
              >
                {resultCount}{" "}
                {resultCount === 1
                  ? "invitación disponible"
                  : "invitaciones disponibles"}
              </p>
            </div>

            <motion.div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {filteredSamples.map((sample) => (
                <motion.div
                  key={sample.href}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "0px 0px 80px 0px" }}
                  whileHover={{
                    y: -6,
                  }}
                >
                  <Link
                    href={sample.href}
                    prefetch={false}
                    aria-label={`Ver invitación: ${sample.title}`}
                    className="
                    group
                    block
                    rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8860B]
                  "
                  >
                    <div
                      className="
                      relative
                      overflow-hidden
                      aspect-3/4
                      mb-4
                      bg-[#F2ECE4]
                      rounded-xl
                    "
                    >
                      <Image
                        src={sample.image}
                        alt={sample.title}
                        fill
                        sizes="(max-width: 767px) calc((100vw - 72px) / 2), (max-width: 1279px) calc((100vw - 96px) / 3), 395px"
                        className="
                        object-cover
                        transition-all
                        duration-700
                        ease-out
                        group-hover:scale-110
                      "
                      />
                      <span className={styles.cardFrame} aria-hidden="true" />
                      {sample.thumbnailName && (
                        <span
                          className={styles.cardPersonalName}
                          aria-hidden="true"
                        >
                          {sample.thumbnailName}
                        </span>
                      )}
                      {samplePlans[sample.href] && (
                        <InvitationPlanBanner plan={samplePlans[sample.href]} />
                      )}
                      <InvitationCardAction />
                    </div>

                    <div className="text-center">
                      <p
                        className="
                          uppercase
                          tracking-[0.25em]
                          text-[12px]
                          text-[#B8860B]
                          mb-1
                        "
                      >
                        Invitación
                      </p>

                      <h3
                        className="
                          text-[#2B2927]
                          text-lg
                          font-medium
                        "
                      >
                        {sample.title}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </section>

          {showSeasonal && (
            <section
              className={styles.seasonalSection}
              aria-labelledby="seasonal-heading"
            >
              <div className={styles.seasonalGlow} aria-hidden="true" />
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={styles.seasonalHeading}
              >
                <p>Eventos del año · Diciembre</p>
                <h2 id="seasonal-heading">Celebraciones de temporada</h2>
                <span>
                  Diseños especiales que se renuevan con cada época del año.
                </span>
              </motion.div>

              <div className={styles.seasonalGrid}>
                {seasonalSamples.map((sample, index) => (
                  <motion.article
                    key={sample.href}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    className={styles.seasonalCard}
                  >
                    <Link
                      href={sample.href}
                      prefetch={false}
                      aria-label={`Ver invitación: ${sample.title}`}
                    >
                      <div className={styles.seasonalMedia}>
                        <Image
                          src={sample.image}
                          alt={sample.title}
                          fill
                          sizes="(max-width: 767px) calc(100vw - 80px), 360px"
                        />
                        <span
                          className={styles.seasonalShade}
                          aria-hidden="true"
                        />
                        <span className={styles.seasonalMonth}>
                          Diciembre 2026
                        </span>
                        <InvitationPlanBanner plan="basic" />
                        <InvitationCardAction />
                      </div>
                      <div className={styles.seasonalCopy}>
                        <h3>{sample.title}</h3>
                        <p>{sample.subtitle}</p>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>
            </section>
          )}

          {showFlash && (
            <section
              aria-labelledby="flash-heading"
              className={styles.flashSection}
            >
              <div className="text-center mb-10">
                <div className="w-20 h-px bg-[#D4AF37]/40 mx-auto mb-6" />
                <h2
                  id="flash-heading"
                  className="text-3xl md:text-5xl font-light text-[#2B2927]"
                >
                  Invitaciones Flash
                </h2>
                <p className="mt-5 text-sm md:text-base text-[#6A635C]">
                  Toda la emoción y lo esencial, en una sola vista. Elige un
                  diseño para abrir la invitación.
                </p>
              </div>

              <nav
                aria-label="Invitaciones Flash"
                className={flashStyles.previews}
              >
                {Object.entries(flashEvents).map(([slug, event]) => (
                  <Link
                    key={slug}
                    href={`/flash/${slug}`}
                    prefetch={false}
                    aria-label={`Ver invitación: ${event.designLabel ?? event.title} de ${event.name}`}
                    className={`${flashStyles.preview} ${flashStyles[event.theme]} ${event.design ? flashStyles[event.design] : ""} rounded-xl text-center group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8860B]`}
                  >
                    <div className={flashStyles.previewPhoto}>
                      <Image
                        src={event.photo}
                        alt={event.name}
                        fill
                        sizes="150px"
                      />
                    </div>
                    <span>{event.designLabel ?? event.title}</span>
                    <strong>{event.name.split(" ")[0]}</strong>
                    <FlashPriceBadge />
                  </Link>
                ))}
              </nav>

              <div className="text-center mt-8">
                <Link
                  href="/flash"
                  className="inline-flex items-center gap-2 text-sm text-[#8A6508] underline underline-offset-4"
                >
                  Ver la colección Flash
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </section>
          )}
        </div>
        <HomeFooter />
      </main>
    </>
  );
}
