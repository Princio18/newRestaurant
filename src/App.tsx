import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CalendarDays,
  ChefHat,
  Clock,
  Mail,
  MapPin,
  Menu as MenuIcon,
  Moon,
  Phone,
  Sun,
  X,
} from "lucide-react";
import { useTranslation } from "react-i18next";

type Category = "starters" | "mains" | "desserts";

type MenuItem = {
  id: string;
  category: Category;
  img: string;
};

const navLinks = [
  { href: "#home", key: "nav.home" },
  { href: "#menu", key: "nav.menu" },
  { href: "#about", key: "nav.about" },
  { href: "#gallery", key: "nav.gallery" },
  { href: "#testimonials", key: "nav.testimonials" },
  { href: "#reservation", key: "nav.reserve" },
];

const menuItems: MenuItem[] = [
  { id: "s1", category: "starters", img: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=900&q=80" },
  { id: "s2", category: "starters", img: "https://images.unsplash.com/photo-1625944230945-1b7dd3b949ab?auto=format&fit=crop&w=900&q=80" },
  { id: "s3", category: "starters", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80" },
  { id: "m1", category: "mains", img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=900&q=80" },
  { id: "m2", category: "mains", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80" },
  { id: "m3", category: "mains", img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80" },
  { id: "d1", category: "desserts", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80" },
  { id: "d2", category: "desserts", img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80" },
  { id: "d3", category: "desserts", img: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=900&q=80" },
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80", alt: "Dining room" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80", alt: "Plated dish" },
  { src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80", alt: "Restaurant table" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80", alt: "Fine dining" },
  { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80", alt: "Gourmet dish" },
];

const testimonialIds = ["t1", "t2", "t3"] as const;

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

function getInitialTheme(): "light" | "dark" {
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

const currentYear = new Date().getFullYear();

function App() {
  const { t, i18n } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [category, setCategory] = useState<Category>("starters");
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme);
  const [sent, setSent] = useState(false);
  const [sentName, setSentName] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = i18n.language.startsWith("en") ? "en" : "fr";
  }, [i18n.language]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t("reservation.errors.nameMin")),
        email: z.string().email(t("reservation.errors.email")),
        phone: z.string().min(8, t("reservation.errors.phone")),
        date: z.string().min(1, t("reservation.errors.date")),
        time: z.string().min(1, t("reservation.errors.time")),
        guests: z.coerce.number().min(1, t("reservation.errors.guestsMin")).max(20, t("reservation.errors.guestsMax")),
        message: z.string().optional(),
      }),
    [t],
  );

  type FormInput = z.input<typeof schema>;
  type FormOutput = z.output<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, undefined, FormOutput>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", date: "", time: "", guests: 2, message: "" },
  });

  const onSubmit = async (values: FormOutput) => {
    await new Promise((r) => setTimeout(r, 700));
    setSentName(values.name);
    setSent(true);
    reset({ name: "", email: "", phone: "", date: "", time: "", guests: 2, message: "" });
  };

  const toggleTheme = () => setTheme((p) => (p === "light" ? "dark" : "light"));
  const setLang = (lng: "fr" | "en") => {
    void i18n.changeLanguage(lng);
  };
  const activeLang = i18n.language.startsWith("en") ? "en" : "fr";

  const filtered = menuItems.filter((m) => m.category === category);

  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      {/* Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-base-100/95 backdrop-blur shadow-sm" : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-display text-2xl font-semibold tracking-tight">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-content">
              <ChefHat size={20} />
            </span>
            <span className={scrolled ? "text-base-content" : "text-white"}>{t("brand")}</span>
          </a>

          <ul className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`text-sm font-medium hover:text-primary transition-colors ${
                    scrolled ? "text-base-content/80" : "text-white/90"
                  }`}
                >
                  {t(l.key)}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-2">
            <div className="join">
              {(["fr", "en"] as const).map((lng) => (
                <button
                  key={lng}
                  type="button"
                  onClick={() => setLang(lng)}
                  className={`btn btn-xs join-item ${activeLang === lng ? "btn-primary" : "btn-ghost"} ${
                    !scrolled && activeLang !== lng ? "text-white" : ""
                  }`}
                  aria-label={lng === "fr" ? "Français" : "English"}
                >
                  {t(`lang.${lng}`)}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className={`btn btn-ghost btn-sm btn-circle ${scrolled ? "" : "text-white hover:bg-white/10"}`}
              aria-label={theme === "light" ? t("theme.dark") : t("theme.light")}
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <a href="#reservation" className="btn btn-primary btn-sm rounded-full px-5 ml-2">
              {t("nav.reserve")}
            </a>
          </div>

          <button
            type="button"
            className={`lg:hidden btn btn-ghost btn-sm ${scrolled ? "" : "text-white"}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
          </button>
        </nav>

        {mobileOpen && (
          <div className="lg:hidden bg-base-100 border-t border-base-200 shadow-lg">
            <ul className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="block py-2 text-base-content/85 hover:text-primary"
                    onClick={() => setMobileOpen(false)}
                  >
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
            <div className="px-4 pb-5 flex items-center gap-3">
              <div className="join">
                {(["fr", "en"] as const).map((lng) => (
                  <button
                    key={lng}
                    type="button"
                    onClick={() => setLang(lng)}
                    className={`btn btn-sm join-item ${activeLang === lng ? "btn-primary" : "btn-ghost"}`}
                  >
                    {t(`lang.${lng}`)}
                  </button>
                ))}
              </div>
              <button type="button" onClick={toggleTheme} className="btn btn-ghost btn-sm" aria-label="Toggle theme">
                {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1800&q=80"
            alt="Restaurant ambiance"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8 py-24 w-full">
          <motion.div className="max-w-2xl text-white" initial="hidden" animate="show" variants={stagger}>
            <motion.p variants={fadeUp} className="inline-flex items-center gap-2 text-amber-300 font-semibold tracking-[0.2em] uppercase text-sm mb-5">
              <span className="w-8 h-px bg-amber-300" />
              {t("hero.kicker")}
            </motion.p>
            <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-7xl font-semibold leading-[1.05] mb-6">
              {t("hero.titleA")}
              <span className="block text-amber-300">{t("hero.titleB")}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/85 mb-10 max-w-xl leading-relaxed">
              {t("hero.subtitle")}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <a href="#menu" className="btn btn-primary rounded-full px-8">
                {t("hero.ctaMenu")}
              </a>
              <a href="#reservation" className="btn btn-outline rounded-full px-8 text-white border-white/60 hover:bg-white hover:text-neutral">
                {t("hero.ctaReserve")}
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-12 flex items-center gap-4 text-sm text-white/80">
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-amber-300/60 text-amber-300 font-display text-lg">
                10+
              </span>
              <span className="uppercase tracking-widest">{t("hero.badge")}</span>
            </motion.div>
          </motion.div>
        </div>
        <a href="#menu" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 flex flex-col items-center gap-2 text-xs tracking-widest uppercase">
          <span>{t("hero.scroll")}</span>
          <span className="w-px h-10 bg-white/40" />
        </a>
      </section>

      {/* Menu */}
      <section id="menu" className="section-padding bg-base-100">
        <div className="max-w-7xl mx-auto mt-12">
          <motion.div className="text-center max-w-2xl mx-auto mb-12" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
            <motion.p variants={fadeUp} className="section-kicker">{t("menu.kicker")}</motion.p>
            <motion.h2 variants={fadeUp} className="section-title">{t("menu.title")}</motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-base-content/70 text-lg">{t("menu.subtitle")}</motion.p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {(["starters", "mains", "desserts"] as Category[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`btn rounded-full px-6 ${category === cat ? "btn-primary" : "btn-ghost border border-base-300"}`}
              >
                {t(`menu.categories.${cat}`)}
              </button>
            ))}
          </div>

          <motion.div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger}>
            {filtered.map((item) => (
              <motion.article key={item.id} variants={fadeUp} className="card bg-base-100 shadow-sm border border-base-200 overflow-hidden hover:shadow-lg transition-shadow">
                <figure className="h-56 overflow-hidden">
                  <img src={item.img} alt={t(`menu.items.${item.id}.name`)} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                </figure>
                <div className="card-body">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="card-title font-display text-xl">{t(`menu.items.${item.id}.name`)}</h3>
                    <span className="text-primary font-semibold whitespace-nowrap">{t(`menu.items.${item.id}.price`)}</span>
                  </div>
                  <p className="text-base-content/70">{t(`menu.items.${item.id}.desc`)}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section-padding bg-base-200/60">
        <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-2 items-center mt-12">
          <motion.div className="relative" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
            <img
              src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80"
              alt="Chef plating a dish"
              className="rounded-3xl w-full h-[480px] object-cover shadow-xl"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-2 md:-right-6 bg-primary text-primary-content rounded-2xl p-6 shadow-lg">
              <p className="font-display text-4xl font-semibold">10+</p>
              <p className="text-sm uppercase tracking-wider opacity-90">{t("about.stats.years.label")}</p>
            </div>
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
            <motion.p variants={fadeUp} className="section-kicker">{t("about.kicker")}</motion.p>
            <motion.h2 variants={fadeUp} className="section-title mb-6">{t("about.title")}</motion.h2>
            <motion.p variants={fadeUp} className="text-base-content/75 text-lg leading-relaxed mb-4">{t("about.p1")}</motion.p>
            <motion.p variants={fadeUp} className="text-base-content/75 text-lg leading-relaxed mb-8">{t("about.p2")}</motion.p>
            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-4">
              {(["years", "dishes", "guests"] as const).map((k) => (
                <div key={k} className="text-center p-4 rounded-2xl bg-base-100 border border-base-200">
                  <p className="font-display text-2xl md:text-3xl font-semibold text-primary">{t(`about.stats.${k}.value`)}</p>
                  <p className="text-xs md:text-sm text-base-content/65 mt-1">{t(`about.stats.${k}.label`)}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="section-padding bg-base-100">
        <div className="max-w-7xl mx-auto mt-25">
          <motion.div className="text-center max-w-2xl mx-auto mb-12" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
            <motion.p variants={fadeUp} className="section-kicker">{t("gallery.kicker")}</motion.p>
            <motion.h2 variants={fadeUp} className="section-title">{t("gallery.title")}</motion.h2>
            <motion.p variants={fadeUp} className="mt-4 text-base-content/70 text-lg">{t("gallery.subtitle")}</motion.p>
          </motion.div>

          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:auto-rows-[220px]" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger}>
            {galleryImages.map((img, i) => (
              <motion.div
                key={img.src}
                variants={fadeUp}
                className={`overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2 min-h-[320px]" : "min-h-[180px]"}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="section-padding bg-base-200/60">
        <div className="max-w-7xl mx-auto mt-12">
          <motion.div className="text-center max-w-2xl mx-auto mb-12" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
            <motion.p variants={fadeUp} className="section-kicker">{t("testimonials.kicker")}</motion.p>
            <motion.h2 variants={fadeUp} className="section-title">{t("testimonials.title")}</motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={24}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={{ delay: 4500, disableOnInteraction: false }}
              breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
              className="pb-12!"
            >
              {testimonialIds.map((id) => (
                <SwiperSlide key={id} className="h-auto!">
                  <div className="card bg-base-100 border border-base-200 shadow-sm h-full">
                    <div className="card-body">
                      <div className="flex gap-1 text-primary mb-2" aria-label="5 stars">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className="text-lg">★</span>
                        ))}
                      </div>
                      <p className="text-base-content/75 leading-relaxed grow">“{t(`testimonials.items.${id}.text`)}”</p>
                      <div className="mt-6 flex items-center gap-3">
                        <div className="avatar avatar-placeholder">
                          <div className="bg-primary/15 text-primary w-11 rounded-full">
                            <span className="font-semibold">{t(`testimonials.items.${id}.author`).charAt(0)}</span>
                          </div>
                        </div>
                        <div>
                          <p className="font-semibold">{t(`testimonials.items.${id}.author`)}</p>
                          <p className="text-sm text-base-content/60">{t(`testimonials.items.${id}.role`)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </div>
      </section>

      {/* Reservation / Contact */}
      <section id="reservation" className="section-padding bg-base-100">
        <div className="max-w-7xl mx-auto grid gap-12 lg:grid-cols-2 items-start">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
            <motion.p variants={fadeUp} className="section-kicker">{t("reservation.kicker")}</motion.p>
            <motion.h2 variants={fadeUp} className="section-title mb-4">{t("reservation.title")}</motion.h2>
            <motion.p variants={fadeUp} className="text-base-content/70 text-lg mb-8 max-w-lg">{t("reservation.subtitle")}</motion.p>

            <motion.div variants={fadeUp} className="space-y-5">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <p className="font-semibold">{t("reservation.info.addressLabel")}</p>
                  <p className="text-base-content/70">{t("reservation.info.address")}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <p className="font-semibold">{t("reservation.info.hoursLabel")}</p>
                  <p className="text-base-content/70">{t("reservation.info.hours")}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <p className="font-semibold">{t("reservation.info.phoneLabel")}</p>
                  <p className="text-base-content/70">{t("reservation.info.phoneValue")}</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 rounded-3xl overflow-hidden border border-base-200 h-56">
              <img
                src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80"
                alt="Restaurant interior"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
            <div className="card bg-base-100 border border-base-200 shadow-lg">
              <div className="card-body p-6 md:p-8">
                {sent ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full bg-success/15 text-success flex items-center justify-center mx-auto mb-5">
                      <CalendarDays size={30} />
                    </div>
                    <h3 className="font-display text-3xl font-semibold mb-3">{t("reservation.form.successTitle")}</h3>
                    <p className="text-base-content/70 mb-8 max-w-sm mx-auto">
                      {t("reservation.form.successMsg", { name: sentName })}
                    </p>
                    <button type="button" className="btn btn-primary rounded-full px-8" onClick={() => setSent(false)}>
                      {t("reservation.form.new")}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate>
                    <label className="form-control">
                      <span className="label-text mb-1">{t("reservation.form.name")}</span>
                      <input className={`input input-bordered w-full ${errors.name ? "input-error" : ""}`} {...register("name")} />
                      {errors.name && <span className="text-error text-xs mt-1">{errors.name.message}</span>}
                    </label>
                    <label className="form-control">
                      <span className="label-text mb-1">{t("reservation.form.email")}</span>
                      <input type="email" className={`input input-bordered w-full ${errors.email ? "input-error" : ""}`} {...register("email")} />
                      {errors.email && <span className="text-error text-xs mt-1">{errors.email.message}</span>}
                    </label>
                    <label className="form-control">
                      <span className="label-text mb-1">{t("reservation.form.phone")}</span>
                      <input type="tel" className={`input input-bordered w-full ${errors.phone ? "input-error" : ""}`} {...register("phone")} />
                      {errors.phone && <span className="text-error text-xs mt-1">{errors.phone.message}</span>}
                    </label>
                    <label className="form-control">
                      <span className="label-text mb-1">{t("reservation.form.guests")}</span>
                      <input type="number" min={1} max={20} className={`input input-bordered w-full ${errors.guests ? "input-error" : ""}`} {...register("guests")} />
                      {errors.guests && <span className="text-error text-xs mt-1">{errors.guests.message}</span>}
                    </label>
                    <label className="form-control">
                      <span className="label-text mb-1">{t("reservation.form.date")}</span>
                      <input type="date" className={`input input-bordered w-full ${errors.date ? "input-error" : ""}`} {...register("date")} />
                      {errors.date && <span className="text-error text-xs mt-1">{errors.date.message}</span>}
                    </label>
                    <label className="form-control">
                      <span className="label-text mb-1">{t("reservation.form.time")}</span>
                      <input type="time" className={`input input-bordered w-full ${errors.time ? "input-error" : ""}`} {...register("time")} />
                      {errors.time && <span className="text-error text-xs mt-1">{errors.time.message}</span>}
                    </label>
                    <label className="form-control sm:col-span-2">
                      <span className="label-text mb-1">{t("reservation.form.message")}</span>
                      <textarea className="textarea textarea-bordered w-full min-h-28" {...register("message")} />
                    </label>
                    <div className="sm:col-span-2 pt-2">
                      <button type="submit" className="btn btn-primary rounded-full w-full sm:w-auto px-10" disabled={isSubmitting}>
                        {isSubmitting ? t("reservation.form.sending") : t("reservation.form.submit")}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral text-neutral-content">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-14 grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-display text-2xl font-semibold mb-4">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-content">
                <ChefHat size={20} />
              </span>
              <span>{t("brand")}</span>
            </div>
            <p className="text-neutral-content/75 max-w-xs">{t("footer.tagline")}</p>
          </div>
          <div>
            <p className="font-semibold mb-4">{t("reservation.info.title")}</p>
            <ul className="space-y-3 text-neutral-content/75 text-sm">
              <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-primary" />{t("reservation.info.address")}</li>
              <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-primary" />{t("reservation.info.phoneValue")}</li>
              <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0 text-primary" />contact@ciothechef.com</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-4">{t("footer.follow")}</p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="btn btn-sm btn-circle btn-ghost border border-neutral-content/20 hover:bg-primary hover:border-primary hover:text-primary-content" aria-label="Instagram">
                <InstagramIcon size={18} />
              </a>
              <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="btn btn-sm btn-circle btn-ghost border border-neutral-content/20 hover:bg-primary hover:border-primary hover:text-primary-content" aria-label="Facebook">
                <FacebookIcon size={18} />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-neutral-content/10">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 py-5 flex flex-col sm:flex-row gap-2 justify-between text-sm text-neutral-content/60">
            <p>© {currentYear} {t("brand")}. {t("footer.rights")}</p>
            <p>{t("footer.made")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
