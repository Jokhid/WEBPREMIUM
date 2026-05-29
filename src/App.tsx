import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { ComponentType, Key, ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HeartPulse,
  Home,
  Mail,
  Menu,
  Phone,
  PiggyBank,
  ShieldCheck,
  X,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/34647506040";
const EMAIL_URL = "mailto:josecarlos@hilolegal.es";

const spring = {
  type: "spring" as const,
  stiffness: 140,
  damping: 24,
  mass: 0.9,
};

const slowSpring = {
  type: "spring" as const,
  stiffness: 82,
  damping: 22,
  mass: 1.15,
};

const softSpring = {
  type: "spring" as const,
  stiffness: 110,
  damping: 28,
  mass: 1,
};

const navItems = [
  { label: "Servicios", href: "#servicios" },
  { label: "Autónomos", href: "#autonomos" },
  { label: "Familias", href: "#familias" },
  { label: "Sobre mí", href: "#sobre-mi" },
];

type IconType = ComponentType<{ size?: number; className?: string }>;

type ButtonTone = "orange" | "dark" | "light" | "ghostDark" | "ghostLight";

function LenisProvider({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.28,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.28,
      syncTouch: false,
      lerp: 0.075,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const destination = document.querySelector(hash);
      if (!destination) return;

      event.preventDefault();
      lenis.scrollTo(destination as HTMLElement, {
        offset: -96,
        duration: 1.35,
      });
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reduceMotion]);

  return <>{children}</>;
}

function CurtainReveal({
  children,
  className = "",
  delay = 0,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  key?: Key;
}) {
  return (
    <motion.div
      initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 72 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
      viewport={{ once, amount: 0.28 }}
      transition={{ ...slowSpring, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CurtainText({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "span" | "h1" | "h2" | "p";
}) {
  const MotionTag = motion[Tag];

  return (
    <span className="block overflow-hidden">
      <MotionTag
        initial={{ y: "116%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ ...slowSpring, delay }}
        className={className}
      >
        {children}
      </MotionTag>
    </span>
  );
}

function MagneticLink({
  href,
  children,
  className = "",
  tone = "orange",
  external = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: ButtonTone;
  external?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 18, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 180, damping: 18, mass: 0.45 });

  const toneClasses: Record<ButtonTone, string> = {
    orange: "bg-brand-orange text-white shadow-[0_24px_60px_rgba(255,102,0,0.22)]",
    dark: "bg-brand-dark text-white shadow-[0_24px_60px_rgba(17,24,39,0.18)]",
    light: "bg-white text-brand-dark border border-black/5 shadow-[0_18px_55px_rgba(17,24,39,0.08)]",
    ghostDark: "bg-brand-dark/5 text-brand-dark border border-brand-dark/10",
    ghostLight: "bg-white/6 text-white border border-white/10",
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      style={{ x, y }}
      onPointerMove={(event) => {
        const bounds = ref.current?.getBoundingClientRect();
        if (!bounds) return;
        rawX.set((event.clientX - bounds.left - bounds.width / 2) * 0.14);
        rawY.set((event.clientY - bounds.top - bounds.height / 2) * 0.22);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      whileHover={{ scale: 1.035, y: -3 }}
      whileTap={{ scale: 0.982 }}
      transition={spring}
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-9 py-5 text-[11px] font-black uppercase tracking-[0.24em] ${toneClasses[tone]} ${className}`}
    >
      <motion.span className="relative z-10">{children}</motion.span>
      <motion.span
        initial={{ x: 0 }}
        whileHover={{ x: 4 }}
        transition={spring}
        className="relative z-10"
      >
        <ArrowRight size={15} />
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 bg-brand-dark"
        initial={{ y: "110%" }}
        whileHover={{ y: tone === "orange" ? "0%" : "110%" }}
        transition={softSpring}
      />
    </motion.a>
  );
}

function NavLink({ href, children, onClick }: { href: string; children: ReactNode; onClick?: () => void; key?: Key }) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      className="group relative py-3 text-[12px] font-black uppercase tracking-[0.22em] text-brand-dark/58"
      whileHover={{ color: "#FF6600", y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={spring}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="absolute bottom-1 left-0 h-[2px] w-full origin-left bg-brand-orange"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={spring}
      />
    </motion.a>
  );
}

function ImageCurtain({
  src,
  alt,
  className = "",
  imgClassName = "",
  delay = 0,
  overlay = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
  overlay?: boolean;
}) {
  return (
    <motion.div
      initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 72 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ ...slowSpring, delay }}
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`h-full w-full ${imgClassName}`}
        initial={{ scale: 1.08, y: 28 }}
        whileInView={{ scale: 1, y: 0 }}
        whileHover={{ scale: 1.045 }}
        viewport={{ once: true }}
        transition={slowSpring}
      />
      {overlay && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/62 to-transparent" />}
    </motion.div>
  );
}

function SectionKicker({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <CurtainText
      as="span"
      className={`mb-7 inline-flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.36em] ${dark ? "text-white/48" : "text-brand-orange"}`}
    >
      <span className={`h-px w-11 ${dark ? "bg-white/22" : "bg-brand-orange"}`} />
      {children}
    </CurtainText>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed left-0 top-4 z-50 w-full px-4 md:px-8">
      <motion.div
        initial={{ y: -110, clipPath: "inset(0% 0% 100% 0%)" }}
        animate={{ y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
        transition={slowSpring}
        className="mx-auto flex h-20 max-w-7xl items-center justify-between rounded-[2rem] border border-white/70 bg-white/82 px-5 shadow-[0_18px_70px_rgba(17,24,39,0.08)] backdrop-blur-2xl md:px-10"
      >
        <motion.a href="#inicio" className="flex items-center gap-4" whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.98 }} transition={spring}>
          <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-[0_12px_35px_rgba(17,24,39,0.08)]">
            <img src="/LOGOSOLO.png" alt="Logo Protección Financiera" className="h-10 w-10 object-contain" referrerPolicy="no-referrer" />
          </span>
          <span className="hidden text-[10px] font-black uppercase leading-tight tracking-[0.24em] text-brand-dark/60 sm:block">
            José Carlos<br />Hidalgo
          </span>
        </motion.a>

        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:block">
          <MagneticLink href="#diagnostico" tone="dark" className="px-7 py-4">
            Diagnóstico
          </MagneticLink>
        </div>

        <motion.button
          aria-label="Abrir menú"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-dark text-white md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={spring}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)", y: -20 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)", y: -16 }}
            transition={slowSpring}
            className="mx-auto mt-4 flex max-w-7xl flex-col gap-3 rounded-[2rem] border border-black/5 bg-white p-6 shadow-[0_30px_90px_rgba(17,24,39,0.16)] md:hidden"
          >
            {[...navItems, { label: "Diagnóstico gratuito", href: "#diagnostico" }].map((item) => (
              <NavLink key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-[#FBFAF7] pt-40 md:pt-[13rem]">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 md:grid-cols-[1.03fr_0.97fr] md:pb-36">
        <div>
          <SectionKicker>Asesoría financiera premium</SectionKicker>

          <h1 className="mb-10 text-[clamp(3.5rem,8vw,7.6rem)] font-serif leading-[0.89] tracking-[-0.065em] text-brand-dark">
            <CurtainText as="span">Protege</CurtainText>
            <CurtainText as="span" delay={0.08}>tus ingresos,</CurtainText>
            <CurtainText as="span" delay={0.16} className="italic text-brand-orange">tu vivienda</CurtainText>
            <CurtainText as="span" delay={0.24}>y tu familia</CurtainText>
          </h1>

          <CurtainReveal delay={0.32} className="max-w-xl">
            <p className="mb-12 text-xl font-light leading-relaxed text-brand-gray md:text-2xl">
              Estrategia financiera humana y técnica para familias y autónomos que quieren vivir con seguridad, criterio y control.
            </p>
          </CurtainReveal>

          <CurtainReveal delay={0.42} className="mb-14 flex flex-col gap-5 sm:flex-row">
            <MagneticLink href="#diagnostico" tone="orange">
              Solicitar diagnóstico
            </MagneticLink>
            <MagneticLink href="#servicios" tone="light">
              Ver áreas
            </MagneticLink>
          </CurtainReveal>

          <CurtainReveal delay={0.5} className="grid max-w-xl grid-cols-2 gap-4">
            {[
              ["01", "Sin letra pequeña"],
              ["02", "Decisiones con criterio"],
            ].map(([number, label]) => (
              <motion.div
                key={label}
                whileHover={{ y: -4, scale: 1.015 }}
                transition={spring}
                className="rounded-3xl border border-black/5 bg-white px-6 py-5 shadow-[0_18px_55px_rgba(17,24,39,0.06)]"
              >
                <p className="mb-2 font-serif text-2xl italic text-brand-orange">{number}</p>
                <p className="text-[10px] font-black uppercase tracking-[0.24em] text-brand-dark/58">{label}</p>
              </motion.div>
            ))}
          </CurtainReveal>
        </div>

        <div className="relative">
          <ImageCurtain
            src="/yo traje azul2.png"
            alt="José Carlos Hidalgo, asesor financiero"
            className="aspect-[4/5] rounded-[3rem] border border-black/5 bg-white shadow-[0_46px_120px_rgba(17,24,39,0.16)]"
            imgClassName="object-contain object-bottom"
            delay={0.16}
            overlay
          />

          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 40 }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
            viewport={{ once: true }}
            transition={{ ...slowSpring, delay: 0.55 }}
            whileHover={{ scale: 1.02, y: -5 }}
            className="absolute -bottom-8 left-5 right-5 rounded-[2rem] border border-white/28 bg-white/88 p-6 shadow-[0_30px_90px_rgba(17,24,39,0.18)] backdrop-blur-2xl md:left-auto md:right-[-18px] md:max-w-[310px]"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange text-white">
                <ShieldCheck size={22} />
              </span>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand-gray">Confianza</p>
                <p className="text-lg font-bold tracking-tight text-brand-dark">+10 años de experiencia</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AuthorityBar() {
  const items = [
    { icon: ShieldCheck, title: "Protección financiera", desc: "Ingresos y futuro familiar" },
    { icon: Home, title: "Hipotecas", desc: "Viabilidad y condiciones" },
    { icon: HeartPulse, title: "Salud", desc: "Medicina privada sin esperas" },
    { icon: PiggyBank, title: "Ahorro", desc: "Jubilación y metas" },
  ];

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <CurtainReveal key={item.title} delay={index * 0.06}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.012 }}
                  transition={spring}
                  className="group h-full rounded-[2rem] border border-black/5 bg-white p-7 text-center shadow-[0_22px_70px_rgba(17,24,39,0.055)]"
                >
                  <motion.div
                    whileHover={{ rotate: -3, scale: 1.08 }}
                    transition={spring}
                    className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange-light text-brand-orange"
                  >
                    <Icon size={30} />
                  </motion.div>
                  <h3 className="mb-2 text-[12px] font-black uppercase tracking-[0.18em] text-brand-dark">{item.title}</h3>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gray/58">{item.desc}</p>
                </motion.div>
              </CurtainReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  const problems = [
    {
      title: "Incertidumbre financiera",
      desc: "No saber si tus ahorros, seguros y decisiones actuales sostendrían el nivel de vida de tu familia.",
    },
    {
      title: "Vulnerabilidad extrema",
      desc: "Depender de un solo ingreso que, si falla, puede arrastrar la estabilidad de todo el hogar.",
    },
    {
      title: "Falta de estrategia",
      desc: "Tomar decisiones por miedo, por urgencia o por recomendaciones genéricas que no encajan con tu caso.",
    },
  ];

  return (
    <section id="problemas" className="overflow-hidden bg-white py-28 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24">
        <div className="relative">
          <ImageCurtain
            src="/JC sentado oficina1.png"
            alt="Análisis financiero personalizado"
            className="aspect-square rounded-[3.5rem] bg-brand-dark shadow-[0_44px_110px_rgba(17,24,39,0.18)]"
            imgClassName="object-cover grayscale-[12%] brightness-[0.9]"
            overlay
          />
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 48 }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
            viewport={{ once: true }}
            transition={{ ...slowSpring, delay: 0.22 }}
            whileHover={{ y: -6, scale: 1.015 }}
            className="absolute bottom-6 left-6 right-6 rounded-[2.25rem] border border-white/16 bg-white/12 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl"
          >
            <p className="font-serif text-2xl italic leading-relaxed text-white">
              La mayoría no necesita más productos. Necesita ver el riesgo antes de que aparezca.
            </p>
          </motion.div>
        </div>

        <div>
          <SectionKicker>El desafío actual</SectionKicker>
          <h2 className="mb-12 text-5xl font-serif leading-[1.02] tracking-[-0.05em] text-brand-dark md:text-7xl">
            <CurtainText as="span">¿Sabes qué</CurtainText>
            <CurtainText as="span" delay={0.08}>pasaría si</CurtainText>
            <CurtainText as="span" delay={0.16} className="italic text-brand-orange">faltaras mañana?</CurtainText>
          </h2>

          <div className="space-y-8">
            {problems.map((item, index) => (
              <CurtainReveal key={item.title} delay={index * 0.08}>
                <motion.article
                  whileHover={{ x: 8, scale: 1.006 }}
                  transition={spring}
                  className="group border-l border-black/10 pl-7"
                >
                  <div className="mb-3 flex items-center gap-6">
                    <motion.span
                      whileHover={{ scale: 1.08 }}
                      transition={spring}
                      className="font-serif text-5xl italic text-brand-orange/24"
                    >
                      0{index + 1}
                    </motion.span>
                    <h3 className="text-[13px] font-black uppercase tracking-[0.22em] text-brand-dark">{item.title}</h3>
                  </div>
                  <p className="max-w-xl text-lg font-light leading-relaxed text-brand-gray">{item.desc}</p>
                </motion.article>
              </CurtainReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MethodSection() {
  const steps = [
    { title: "Analizo tu situación", desc: "Ingresos, gastos, hipoteca, familia, seguros, ahorro y objetivos." },
    { title: "Detecto riesgos", desc: "Vemos qué puntos pueden afectar a tu estabilidad financiera real." },
    { title: "Ordenamos prioridades", desc: "No todo es urgente. Se decide qué proteger antes de cualquier acción." },
    { title: "Propongo soluciones", desc: "Soluciones a medida, solo si encajan con tu caso y aportan valor." },
  ];

  return (
    <section className="bg-[#FBFAF7] py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 max-w-4xl">
          <SectionKicker>Método</SectionKicker>
          <h2 className="text-5xl font-serif leading-[1] tracking-[-0.05em] text-brand-dark md:text-7xl">
            <CurtainText as="span">Primero diagnóstico.</CurtainText>
            <CurtainText as="span" delay={0.08} className="italic text-brand-orange">Después soluciones.</CurtainText>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <CurtainReveal key={step.title} delay={index * 0.07}>
              <motion.article
                whileHover={{ y: -10, scale: 1.018 }}
                transition={spring}
                className="group relative h-full overflow-hidden rounded-[2.2rem] border border-black/5 bg-white p-8 shadow-[0_24px_70px_rgba(17,24,39,0.055)]"
              >
                <motion.span
                  className="absolute -right-3 -top-4 font-serif text-8xl italic text-brand-dark/[0.045]"
                  whileHover={{ y: -3, scale: 1.08 }}
                  transition={spring}
                >
                  0{index + 1}
                </motion.span>
                <h3 className="relative z-10 mb-5 text-2xl font-bold tracking-tight text-brand-dark">{step.title}</h3>
                <p className="relative z-10 text-base leading-relaxed text-brand-gray">{step.desc}</p>
              </motion.article>
            </CurtainReveal>
          ))}
        </div>

        <CurtainReveal delay={0.16} className="mt-24 text-center">
          <blockquote className="mx-auto max-w-4xl font-serif text-3xl italic leading-tight tracking-[-0.03em] text-brand-blue md:text-5xl">
            No se trata de contratar más. Se trata de decidir mejor.
          </blockquote>
        </CurtainReveal>
      </div>
    </section>
  );
}

function ServiceCard({
  id,
  title,
  desc,
  items,
  icon: Icon,
  delay,
}: {
  id?: string;
  title: string;
  desc: string;
  items: string[];
  icon: IconType;
  delay: number;
  key?: Key;
}) {
  return (
    <CurtainReveal delay={delay} className="h-full">
      <motion.article
        id={id}
        whileHover={{ y: -12, scale: 1.012 }}
        transition={spring}
        className="group relative h-full overflow-hidden rounded-[2.8rem] border border-black/5 bg-white p-8 shadow-[0_24px_80px_rgba(17,24,39,0.06)] md:p-10"
      >
        <div className="flex h-full flex-col">
          <motion.div
            whileHover={{ rotate: -4, scale: 1.08 }}
            transition={spring}
            className="mb-9 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-orange-light text-brand-orange"
          >
            <Icon size={31} />
          </motion.div>
          <h3 className="mb-4 text-3xl font-bold tracking-tight text-brand-dark md:text-4xl">{title}</h3>
          <p className="mb-10 text-lg font-light leading-relaxed text-brand-gray">{desc}</p>
          <div className="mt-auto space-y-4">
            {items.map((item) => (
              <motion.div key={item} whileHover={{ x: 5 }} transition={spring} className="flex items-center gap-3 text-sm font-bold text-brand-dark">
                <CheckCircle2 size={17} className="shrink-0 text-brand-orange" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.article>
    </CurtainReveal>
  );
}

function ServicesSection() {
  const services = [
    {
      id: "proteccion",
      icon: ShieldCheck,
      title: "Protección familiar",
      desc: "Blindaje de ingresos y estabilidad familiar ante enfermedad, accidente, fallecimiento o incapacidad.",
      items: ["Seguro de vida", "Incapacidad total", "Enfermedades graves y cáncer"],
    },
    {
      id: "hipotecas",
      icon: Home,
      title: "Hipotecas",
      desc: "Análisis técnico para preparar tu perfil, medir viabilidad y negociar con más criterio.",
      items: ["Viabilidad bancaria", "Mejora de condiciones", "Financiación hasta el 100% según perfil"],
    },
    {
      id: "salud",
      icon: HeartPulse,
      title: "Salud premium",
      desc: "Acceso preferente a medicina privada para evitar esperas cuando el tiempo importa.",
      items: ["Seguro médico", "Con o sin copagos", "Especialistas y pruebas diagnósticas"],
    },
    {
      id: "ahorro",
      icon: PiggyBank,
      title: "Ahorro y jubilación",
      desc: "Estrategias para construir colchón, preparar objetivos y no improvisar la jubilación.",
      items: ["Ahorro garantizado", "Inversión planificada", "Planes de pensiones"],
    },
  ];

  return (
    <section id="servicios" className="scroll-mt-28 bg-white py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <SectionKicker>Áreas de trabajo</SectionKicker>
            <h2 className="text-5xl font-serif leading-[1] tracking-[-0.05em] text-brand-dark md:text-7xl">
              <CurtainText as="span">Servicios de</CurtainText>
              <CurtainText as="span" delay={0.08} className="italic text-brand-orange">protección inteligente</CurtainText>
            </h2>
          </div>
          <CurtainReveal className="max-w-sm">
            <p className="text-lg font-light leading-relaxed text-brand-gray">
              Especializado en ordenar riesgos, proteger patrimonio y tomar decisiones financieras sin ruido.
            </p>
          </CurtainReveal>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {services.map((service, index) => (
            <ServiceCard key={service.id} {...service} delay={index * 0.06} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Audiences() {
  const autonomoItems = [
    "Blindaje de ingresos ante bajas médicas",
    "Protección por incapacidad profesional",
    "Jubilación real frente a base mínima",
    "Seguridad para familia y negocio",
  ];

  const familyItems = ["Control de hipoteca", "Protección ante imprevistos", "Salud sin esperas", "Futuro de los hijos"];

  return (
    <>
      <section id="autonomos" className="scroll-mt-28 overflow-hidden bg-[#FBFAF7] py-28 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2 md:gap-24">
          <div className="relative">
            <ImageCurtain
              src="/Gemini_Generated_Image_brfhutbrfhutbrfh.png"
              alt="Protección financiera para autónomos"
              className="rounded-[3.2rem] shadow-[0_44px_110px_rgba(17,24,39,0.16)]"
              imgClassName="object-cover grayscale-[14%]"
              overlay
            />
            <motion.div
              initial={{ clipPath: "inset(100% 0% 0% 0%)", y: 44 }}
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
              viewport={{ once: true }}
              transition={{ ...slowSpring, delay: 0.2 }}
              whileHover={{ rotate: -1, scale: 1.018, y: -5 }}
              className="absolute -bottom-9 right-4 max-w-sm rounded-[2rem] bg-brand-orange p-8 text-white shadow-[0_30px_80px_rgba(255,102,0,0.22)] lg:right-[-2rem]"
            >
              <p className="font-serif text-2xl italic leading-tight">
                Tu protección no puede depender solo de lo que facturas cada mes.
              </p>
            </motion.div>
          </div>

          <div>
            <SectionKicker>Autónomos</SectionKicker>
            <h2 className="mb-9 text-5xl font-serif leading-[1] tracking-[-0.05em] text-brand-dark md:text-7xl">
              <CurtainText as="span">Tú eres</CurtainText>
              <CurtainText as="span" delay={0.08} className="italic text-brand-orange">el motor.</CurtainText>
            </h2>
            <CurtainReveal>
              <p className="mb-10 text-xl font-light leading-relaxed text-brand-gray">
                Si el motor se para, se para todo. Mi trabajo es revisar tu engranaje financiero para que una baja, una enfermedad o una caída de ingresos no se conviertan en una crisis familiar.
              </p>
            </CurtainReveal>
            <div className="mb-12 space-y-5">
              {autonomoItems.map((item, index) => (
                <CurtainReveal key={item} delay={index * 0.05}>
                  <motion.div whileHover={{ x: 7 }} transition={spring} className="flex items-center gap-4 font-semibold text-brand-dark">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-orange-light text-brand-orange">
                      <CheckCircle2 size={16} />
                    </span>
                    {item}
                  </motion.div>
                </CurtainReveal>
              ))}
            </div>
            <MagneticLink href="#diagnostico" tone="orange">
              Diagnóstico gratuito
            </MagneticLink>
          </div>
        </div>
      </section>

      <section id="familias" className="scroll-mt-28 bg-white py-28 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2 md:gap-24">
          <div className="order-2 md:order-1">
            <SectionKicker>Familias</SectionKicker>
            <h2 className="mb-9 text-5xl font-serif leading-[1] tracking-[-0.05em] text-brand-dark md:text-7xl">
              <CurtainText as="span">Tu familia es</CurtainText>
              <CurtainText as="span" delay={0.08} className="italic text-brand-orange">tu primer legado.</CurtainText>
            </h2>
            <CurtainReveal>
              <p className="mb-10 max-w-xl text-xl font-light leading-relaxed text-brand-gray">
                No se trata de vivir con miedo. Se trata de que lo peor no destruya el estilo de vida de quienes dependen de ti. Claridad, previsión y paz mental.
              </p>
            </CurtainReveal>
            <div className="mb-12 grid gap-4 sm:grid-cols-2">
              {familyItems.map((item, index) => (
                <CurtainReveal key={item} delay={index * 0.05}>
                  <motion.div whileHover={{ x: 5 }} transition={spring} className="flex items-center gap-3 rounded-2xl border border-black/5 bg-[#FBFAF7] p-4 font-bold text-brand-dark">
                    <span className="h-2 w-2 rounded-full bg-brand-orange" />
                    {item}
                  </motion.div>
                </CurtainReveal>
              ))}
            </div>
            <MagneticLink href="#diagnostico" tone="dark">
              Revisar protección familiar
            </MagneticLink>
          </div>

          <div className="order-1 md:order-2">
            <ImageCurtain
              src="/familia.png"
              alt="Protección financiera familiar"
              className="rounded-[3.2rem] border border-black/5 bg-white shadow-[0_44px_110px_rgba(17,24,39,0.16)]"
              imgClassName="object-cover"
              delay={0.1}
            />
          </div>
        </div>
      </section>
    </>
  );
}

function AboutMe() {
  return (
    <section id="sobre-mi" className="scroll-mt-28 overflow-hidden bg-[#FBFAF7] py-28 md:py-36">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row lg:gap-24">
        <div className="w-full lg:w-1/2">
          <ImageCurtain
            src="/jc y clientes.png"
            alt="Consultoría financiera especializada"
            className="rounded-[3.2rem] shadow-[0_44px_110px_rgba(17,24,39,0.16)]"
            imgClassName="object-cover grayscale-[8%]"
            overlay
          />
        </div>
        <div className="w-full lg:w-1/2">
          <SectionKicker>Consultoría con valores</SectionKicker>
          <h2 className="mb-10 text-5xl font-serif leading-[1] tracking-[-0.05em] text-brand-dark md:text-7xl">
            <CurtainText as="span">Humanizando</CurtainText>
            <CurtainText as="span" delay={0.08}>las decisiones</CurtainText>
            <CurtainText as="span" delay={0.16} className="italic text-brand-orange">financieras.</CurtainText>
          </h2>
          <CurtainReveal>
            <p className="mb-8 text-2xl font-light leading-relaxed text-brand-gray">
              Mi enfoque es sencillo: antes de recomendar una solución, hay que entender bien cada situación.
            </p>
            <p className="mb-12 text-xl font-light leading-relaxed text-brand-gray">
              Analizo ingresos, cargas, riesgos y objetivos para que cada decisión tenga un sentido lógico y emocional. La meta es proteger lo que importa con criterio profesional y absoluta tranquilidad.
            </p>
          </CurtainReveal>

          <div className="grid grid-cols-2 gap-5">
            {[
              ["Cercanía", "Atención 1 a 1"],
              ["Ética", "Claridad total"],
            ].map(([title, desc], index) => (
              <CurtainReveal key={title} delay={index * 0.06}>
                <motion.div whileHover={{ y: -8, scale: 1.018 }} transition={spring} className="rounded-[2rem] border border-black/5 bg-white p-7 shadow-[0_24px_70px_rgba(17,24,39,0.055)]">
                  <p className="mb-2 text-3xl font-bold italic tracking-tighter text-brand-orange">{title}</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand-gray/58">{desc}</p>
                </motion.div>
              </CurtainReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DiagnosisForm() {
  const fields = useMemo(
    () => [
      { label: "Nombre completo", type: "text", placeholder: "Ej. Juan Pérez" },
      { label: "WhatsApp", type: "tel", placeholder: "+34 647 50 60 40" },
    ],
    [],
  );

  return (
    <section id="diagnostico" className="scroll-mt-28 overflow-hidden bg-brand-dark py-32 text-white md:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div>
          <SectionKicker dark>Comienza el cambio</SectionKicker>
          <h2 className="mb-12 text-5xl font-serif leading-[0.95] tracking-[-0.055em] text-white md:text-8xl">
            <CurtainText as="span">Solicita tu</CurtainText>
            <CurtainText as="span" delay={0.08} className="italic text-brand-orange">diagnóstico.</CurtainText>
          </h2>
          <CurtainReveal>
            <p className="mb-14 text-xl font-light leading-relaxed text-white/54 md:text-2xl">
              Una conversación de claridad para detectar fugas de protección y trazar un plan táctico para tu futuro.
            </p>
          </CurtainReveal>

          <div className="space-y-8">
            {[
              { icon: Phone, label: "WhatsApp directo", value: "+34 647 50 60 40", href: WHATSAPP_URL },
              { icon: Mail, label: "Email profesional", value: "josecarlos@hilolegal.es", href: EMAIL_URL },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <CurtainReveal key={item.label} delay={index * 0.07}>
                  <motion.a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    whileHover={{ x: 8, scale: 1.008 }}
                    whileTap={{ scale: 0.985 }}
                    transition={spring}
                    className="group flex items-center gap-6"
                  >
                    <motion.span whileHover={{ scale: 1.08, rotate: -3 }} transition={spring} className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-brand-orange">
                      <Icon size={27} />
                    </motion.span>
                    <span>
                      <span className="mb-2 block text-[10px] font-black uppercase tracking-[0.28em] text-white/36">{item.label}</span>
                      <span className="block text-2xl font-light tracking-tight text-white md:text-3xl">{item.value}</span>
                    </span>
                  </motion.a>
                </CurtainReveal>
              );
            })}
          </div>
        </div>

        <CurtainReveal delay={0.1}>
          <motion.form
            whileHover={{ y: -6, scale: 1.004 }}
            transition={spring}
            className="rounded-[3rem] bg-white p-7 text-brand-dark shadow-[0_60px_120px_rgba(0,0,0,0.32)] md:rounded-[4rem] md:p-14"
          >
            <div className="grid gap-6 md:grid-cols-2">
              {fields.map((field) => (
                <label key={field.label} className="group block space-y-3">
                  <span className="ml-2 text-[10px] font-black uppercase tracking-[0.22em] text-brand-gray">{field.label}</span>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full rounded-2xl border border-transparent bg-[#F5F5F2] p-6 font-medium text-brand-dark outline-none ring-0 placeholder:text-gray-300 focus:border-brand-orange/30 focus:bg-white focus:shadow-[0_18px_50px_rgba(255,102,0,0.12)]"
                  />
                </label>
              ))}
            </div>

            <label className="mt-6 block space-y-3">
              <span className="ml-2 text-[10px] font-black uppercase tracking-[0.22em] text-brand-gray">Tu principal preocupación</span>
              <div className="relative">
                <select className="w-full cursor-pointer appearance-none rounded-2xl border border-transparent bg-[#F5F5F2] p-6 font-medium text-brand-dark outline-none focus:border-brand-orange/30 focus:bg-white focus:shadow-[0_18px_50px_rgba(255,102,0,0.12)]">
                  <option>Diagnóstico integral</option>
                  <option>Protección familia y vivienda</option>
                  <option>Estrategia para autónomos</option>
                  <option>Ahorro e inversión</option>
                </select>
                <ChevronDown size={20} className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-brand-dark/28" />
              </div>
            </label>

            <label className="mt-6 block space-y-3">
              <span className="ml-2 text-[10px] font-black uppercase tracking-[0.22em] text-brand-gray">Mensaje opcional</span>
              <textarea
                rows={4}
                placeholder="Cuéntame brevemente tu caso..."
                className="w-full resize-none rounded-3xl border border-transparent bg-[#F5F5F2] p-6 font-medium text-brand-dark outline-none placeholder:text-gray-300 focus:border-brand-orange/30 focus:bg-white focus:shadow-[0_18px_50px_rgba(255,102,0,0.12)]"
              />
            </label>

            <motion.button
              type="button"
              whileHover={{ scale: 1.018, y: -4, backgroundColor: "#FF6600" }}
              whileTap={{ scale: 0.985 }}
              transition={spring}
              className="mt-8 w-full rounded-full bg-brand-dark px-8 py-7 text-[11px] font-black uppercase tracking-[0.28em] text-white shadow-[0_24px_60px_rgba(17,24,39,0.18)]"
            >
              Solicitar diagnóstico
            </motion.button>

            <p className="mt-6 flex items-center justify-center gap-3 text-[9px] font-black uppercase tracking-[0.26em] text-brand-dark/28">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" /> Privacidad asegurada
            </p>
          </motion.form>
        </CurtainReveal>
      </div>
    </section>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = [
    { q: "¿Qué coste tiene el diagnóstico?", a: "No tiene coste. Sirve para entender tu situación, detectar riesgos evidentes y valorar si mi metodología puede ayudarte." },
    { q: "¿Qué ocurre tras la reunión?", a: "Sales con una hoja de ruta clara. Después decides si implementas los cambios por tu cuenta o si quieres acompañamiento." },
    { q: "¿Necesito preparar algo?", a: "Solo cifras aproximadas y tus dudas principales. Mi trabajo es simplificar la complejidad, no trasladártela." },
    { q: "¿La consulta es presencial?", a: "Puede ser presencial u online. Lo importante es que podamos revisar tu situación con datos y sin prisas." },
  ];

  return (
    <section className="bg-white py-28 md:py-36">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-20 text-center">
          <SectionKicker>Resolviendo dudas</SectionKicker>
          <h2 className="text-5xl font-serif italic tracking-[-0.04em] text-brand-dark md:text-7xl">
            <CurtainText as="span">Preguntas frecuentes</CurtainText>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <CurtainReveal key={faq.q} delay={index * 0.04}>
                <motion.article
                  layout
                  transition={spring}
                  className="overflow-hidden rounded-[2rem] border border-black/5 bg-[#FBFAF7] shadow-[0_18px_55px_rgba(17,24,39,0.04)]"
                >
                  <motion.button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.992 }}
                    transition={spring}
                    className="flex w-full items-center justify-between gap-8 p-7 text-left md:p-9"
                  >
                    <span className="font-serif text-2xl italic leading-tight text-brand-dark">{faq.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0, backgroundColor: isOpen ? "#FF6600" : "#FFFFFF", color: isOpen ? "#FFFFFF" : "#FF6600" }}
                      transition={spring}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/5"
                    >
                      <ChevronDown size={19} />
                    </motion.span>
                  </motion.button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, clipPath: "inset(100% 0% 0% 0%)" }}
                        animate={{ height: "auto", clipPath: "inset(0% 0% 0% 0%)" }}
                        exit={{ height: 0, clipPath: "inset(100% 0% 0% 0%)" }}
                        transition={slowSpring}
                        className="overflow-hidden"
                      >
                        <p className="px-7 pb-8 text-lg font-light leading-relaxed text-brand-gray md:px-9">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              </CurtainReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="overflow-hidden bg-brand-dark py-32 text-white md:py-44">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <h2 className="mb-14 text-[clamp(4rem,10vw,9.5rem)] font-serif leading-[0.86] tracking-[-0.075em]">
          <CurtainText as="span">El control</CurtainText>
          <CurtainText as="span" delay={0.08} className="italic text-brand-orange">es el nuevo lujo.</CurtainText>
        </h2>
        <CurtainReveal className="mx-auto max-w-3xl">
          <p className="mb-16 text-xl font-light leading-relaxed text-white/50 md:text-3xl">
            Toma hoy la decisión que puede definir la tranquilidad de tu familia durante los próximos años.
          </p>
        </CurtainReveal>
        <CurtainReveal delay={0.1} className="flex flex-col items-center justify-center gap-5 sm:flex-row">
          <MagneticLink href="#diagnostico" tone="orange" className="w-full sm:w-auto">
            Quiero mi diagnóstico
          </MagneticLink>
          <MagneticLink href={WHATSAPP_URL} external tone="ghostLight" className="w-full sm:w-auto">
            WhatsApp
          </MagneticLink>
        </CurtainReveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/8 bg-brand-dark py-20 text-white md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 grid gap-14 md:grid-cols-4">
          <div className="md:col-span-2">
            <motion.a href="#inicio" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} transition={spring} className="mb-10 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
              <img src="/LOGOSOLO.png" alt="Logo" className="h-14 w-14 object-contain" referrerPolicy="no-referrer" />
            </motion.a>
            <p className="mb-10 max-w-sm text-xl font-light leading-relaxed text-white/42">
              Asesoramiento financiero para proteger ingresos, vivienda y futuro familiar con estrategia y claridad.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Mail, href: EMAIL_URL },
                { icon: Phone, href: WHATSAPP_URL },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                    whileHover={{ scale: 1.08, y: -4, backgroundColor: "#FF6600", color: "#FFFFFF" }}
                    whileTap={{ scale: 0.96 }}
                    transition={spring}
                    className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white"
                  >
                    <Icon size={22} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="mb-8 text-[10px] font-black uppercase tracking-[0.3em] text-white/65">Navegación</h4>
            <ul className="space-y-4 text-lg font-light text-white/42">
              {[...navItems, { label: "Contacto", href: "#diagnostico" }].map((item) => (
                <li key={item.href}>
                  <motion.a href={item.href} whileHover={{ x: 5, color: "#FF6600" }} transition={spring} className="inline-block">
                    {item.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-8 text-[10px] font-black uppercase tracking-[0.3em] text-white/65">Legal</h4>
            <ul className="space-y-4 text-lg font-light text-white/42">
              {["Aviso legal", "Privacidad", "Cookies", "Términos"].map((item) => (
                <li key={item}>
                  <motion.a href="#" whileHover={{ x: 5, color: "#FF6600" }} transition={spring} className="inline-block">
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-white/8 pt-10 text-sm font-light text-white/32 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} José Carlos Hidalgo. Protección financiera con criterio.</p>
          <p className="text-[9px] font-black uppercase tracking-[0.34em]">Diseño limpio · movimiento físico · foco en conversión</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <LenisProvider>
      <MotionConfig transition={spring} reducedMotion="user">
        <div className="min-h-screen bg-white font-sans text-brand-dark selection:bg-brand-orange/18 selection:text-brand-orange">
          <Navbar />
          <main className="overflow-x-hidden">
            <Hero />
            <AuthorityBar />
            <ProblemSection />
            <MethodSection />
            <ServicesSection />
            <Audiences />
            <AboutMe />
            <DiagnosisForm />
            <FAQ />
            <FinalCTA />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LenisProvider>
  );
}
