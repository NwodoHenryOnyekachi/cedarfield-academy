import { useEffect, useState } from "react";
import heroImage from "./assets/hero-campus.jpg";
import Portal from "./Portal";
import Apply from "./Apply";
import { useReveal } from "./useReveal";

type IconName =
  | "arrow"
  | "book"
  | "calendar"
  | "chevron"
  | "clock"
  | "close"
  | "globe"
  | "heart"
  | "home"
  | "user"
  | "leaf"
  | "mail"
  | "menu"
  | "phone"
  | "play"
  | "shield"
  | "spark"
  | "users"
  | "whatsapp";

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    calendar: <><path d="M8 2v4M16 2v4M3 10h18" /><rect x="3" y="4" width="18" height="18" rx="2" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    close: <><path d="M18 6 6 18M6 6l12 12" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10M10 20v-6h4v6" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    leaf: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 18 2 18 2c1 6-1 15-7 18Z" /><path d="M2 21c0-3 1.9-5.4 5-7" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3A2 2 0 0 1 9 3.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9Z" />,
    play: <path d="m9 7 8 5-8 5Z" />,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    spark: <><path d="m12 3-1.3 4.2a5 5 0 0 1-3.3 3.2L3 12l4.4 1.6a5 5 0 0 1 3.3 3.2L12 21l1.3-4.2a5 5 0 0 1 3.3-3.2L21 12l-4.4-1.6a5 5 0 0 1-3.3-3.2Z" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
    whatsapp: <><path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9 9 0 0 1-3.8-.9L3 21l1.8-5a8.4 8.4 0 1 1 16.2-4.5Z" /><path d="M8.7 8.2c.2-.5.4-.5.7-.5h.4c.1 0 .3 0 .4.3l.8 1.8c.1.3 0 .5-.1.7l-.6.7c-.2.2-.3.4-.1.7.4.8 1 1.4 1.7 1.9.8.5 1.4.7 1.8.8.3.1.5 0 .7-.2l.9-1.1c.2-.2.4-.2.7-.1l1.8.8c.3.1.5.2.5.4 0 .2-.1 1.3-.7 1.8-.5.5-1.3.9-2.1.9-.5 0-1.1-.1-2.7-.8-1.6-.7-3.6-2-5-4.1-.4-.6-.9-1.7-.9-2.8 0-1.1.6-1.8.8-2.1Z" /></>,
  };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const levels = [
  {
    label: "Nursery",
    age: "Ages 2–5",
    title: "A joyful start to a lifelong love of learning.",
    text: "Our play-based early years programme nurtures curiosity, confidence and essential social skills in a warm, caring environment.",
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=1200&q=85",
  },
  {
    label: "Primary",
    age: "Ages 5–11",
    title: "Strong foundations for independent thinkers.",
    text: "A rich, balanced curriculum builds fluency, creativity and character while helping every child discover how they learn best.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85",
  },
  {
    label: "Secondary",
    age: "Ages 11–17",
    title: "Preparing confident minds for a changing world.",
    text: "Rigorous academics, purposeful leadership and practical skills equip students for university, work and meaningful citizenship.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=85",
  },
];

const programmes = [
  { number: "01", icon: "book" as IconName, title: "Academic Excellence", text: "A robust Nigerian and international curriculum, taught by committed subject specialists." },
  { number: "02", icon: "globe" as IconName, title: "Digital Fluency", text: "Technology-enabled learning that develops confident, responsible digital citizens." },
  { number: "03", icon: "heart" as IconName, title: "Character & Leadership", text: "Purposeful experiences that cultivate integrity, empathy and the courage to lead." },
  { number: "04", icon: "spark" as IconName, title: "Arts, Sports & Discovery", text: "Room to create, compete and explore talents beyond the classroom." },
];

const gallery = [
  { src: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=85", alt: "Students collaborating in class", className: "md:col-span-2 md:row-span-2" },
  { src: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=85", alt: "Students playing basketball", className: "" },
  { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=85", alt: "Student focused on learning", className: "" },
  { src: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=800&q=85", alt: "School cultural performance", className: "md:col-span-2" },
];

type Route = "home" | "apply" | "portal";
const getRoute = (): Route => (window.location.hash === "#portal" ? "portal" : window.location.hash === "#apply" ? "apply" : "home");

function BottomNav({ route }: { route: Route }) {
  const items: { label: string; href: string; icon: IconName }[] = [
    { label: "Home", href: "#", icon: "home" },
    { label: "Schools", href: "#schools", icon: "book" },
    { label: "Apply", href: "#apply", icon: "spark" },
    { label: "Parents", href: "#portal", icon: "user" },
    { label: "Contact", href: "#contact", icon: "phone" },
  ];
  return (
    <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0d2f25]/95 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5 px-1">
        {items.map((it) => {
          const apply = it.label === "Apply";
          return (
            <a key={it.label} href={it.href} aria-current={(apply && route === "apply") || (it.label === "Home" && route === "home") ? "page" : undefined} className="flex flex-col items-center gap-1 py-2 text-[10px] font-semibold text-white/75 transition active:scale-95 aria-[current=page]:text-[#e9b949]">
              <span className={apply ? "-mt-6 grid h-11 w-11 place-items-center rounded-full bg-[#e9b949] text-[#173a2d] shadow-lg ring-4 ring-[#0d2f25]" : "grid h-6 w-6 place-items-center"}><Icon name={it.icon} className="h-5 w-5" /></span>
              {it.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export default function App() {
  const [activeLevel, setActiveLevel] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [route, setRoute] = useState<Route>(getRoute);
  const [scrolled, setScrolled] = useState(false);
  const level = levels[activeLevel];

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("hashchange", onHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    const target = route === "home" && id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route]);

  useReveal(route);

  if (route === "portal") return <Portal onBack={() => { window.location.hash = ""; }} />;
  const solid = scrolled || route === "apply";

  return (
    <>
    <div className="min-h-screen overflow-x-hidden bg-[#f7f4ec] text-[#173a2d]">
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${solid ? "bg-[#0d2f25] shadow-lg shadow-black/20" : ""}`}>
        <div className="border-b border-white/20 bg-[#0d2f25]/30 text-white backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2.5 text-[11px] font-semibold tracking-wide md:px-10">
            <p className="hidden sm:block">Admissions open for the 2026/27 academic session</p>
            <div className="ml-auto flex items-center gap-5">
              <a href="tel:+2348001234567" className="flex items-center gap-2 transition hover:text-[#e9b949]"><Icon name="phone" className="h-3.5 w-3.5" /> +234 800 123 4567</a>
              <span className="h-3 w-px bg-white/30" />
              <a href="#portal" className="flex items-center gap-1.5 transition hover:text-[#e9b949]"><Icon name="user" className="h-3.5 w-3.5" /><span className="sm:hidden">Parents</span><span className="hidden sm:inline">Parent & Student Portal</span></a>
            </div>
          </div>
        </div>
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 text-white md:px-10">
          <a href="#" className="flex items-center gap-3" aria-label="Cedarfield Academy home">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-[#e9b949]/80 bg-[#173a2d] text-[#e9b949]">
              <Icon name="leaf" className="h-7 w-7" />
            </span>
            <span>
              <span className="block font-serif text-xl leading-none tracking-wide">CEDARFIELD</span>
              <span className="mt-1 block text-[9px] font-bold tracking-[0.33em] text-[#e9b949]">ACADEMY</span>
            </span>
          </a>
          <div className="hidden items-center gap-7 text-[13px] font-semibold lg:flex">
            <a href="#about" className="nav-link">About</a>
            <a href="#schools" className="nav-link">Our Schools</a>
            <a href="#programmes" className="nav-link">Academics</a>
            <a href="#admissions" className="nav-link">Admissions</a>
            <a href="#gallery" className="nav-link">School Life</a>
            <a href="#contact" className="nav-link">Contact</a>
            <a href="#apply" className="inline-flex items-center gap-2 rounded-full bg-[#e9b949] px-5 py-3 text-[#173a2d] transition hover:bg-[#f5ce69]">Apply now <Icon name="arrow" className="h-4 w-4" /></a>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-11 w-11 place-items-center rounded-full border border-white/40 lg:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen}>
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </nav>
        <div aria-hidden={!menuOpen} className={`mobile-menu mx-5 rounded-2xl bg-[#f7f4ec] max-h-[70vh] overflow-y-auto p-5 text-[#173a2d] shadow-2xl lg:hidden ${menuOpen ? "is-open" : ""}`}>
            {["About", "Our Schools", "Academics", "Admissions", "School Life", "Contact", "Apply Now", "Parent & Student Portal"].map((item, index) => (
              <a key={item} onClick={() => setMenuOpen(false)} href={["#about", "#schools", "#programmes", "#admissions", "#gallery", "#contact", "#apply", "#portal"][index]} className="flex items-center justify-between border-b border-[#173a2d]/10 py-3 font-semibold">{item}<Icon name="chevron" className="h-4 w-4" /></a>
            ))}
          </div>
      </header>

      {route === "apply" ? <Apply /> : (
      <main>
        <section className="relative flex min-h-[760px] items-end overflow-hidden bg-[#102f25] pt-44 text-white md:min-h-[860px]">
          <img src={heroImage} alt="Cedarfield Academy students walking through campus" className="hero-zoom absolute inset-0 h-full w-full object-cover object-[62%_center]" fetchPriority="high" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,31,24,.94)_0%,rgba(7,31,24,.72)_38%,rgba(7,31,24,.16)_76%,rgba(7,31,24,.28)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#102f25]/75 to-transparent" />
          <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24">
            <div className="max-w-3xl" data-anim="left">
              <div className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#efc65b]">
                <span className="h-px w-10 bg-[#efc65b]" /> Knowledge. Character. Purpose.
              </div>
              <h1 className="text-balance font-serif text-[clamp(3.6rem,8vw,7.8rem)] leading-[0.88] tracking-[-0.045em]">
                Where bright minds <em className="font-normal text-[#efc65b]">take root.</em>
              </h1>
              <p className="mt-8 max-w-xl text-base leading-7 text-white/80 md:text-lg">A nurturing, future-focused education for children from nursery through secondary school—right here in the heart of Enugu.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#apply" className="inline-flex items-center gap-3 rounded-full bg-[#e9b949] px-7 py-4 text-sm font-bold text-[#173a2d] transition hover:-translate-y-0.5 hover:bg-[#f4cb63]">Begin your journey <Icon name="arrow" className="h-4 w-4" /></a>
                <a href="#about" className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-bold transition hover:bg-white hover:text-[#173a2d]">Discover Cedarfield</a>
              </div>
            </div>
            <div data-anim="up" data-delay="2" className="mt-14 flex items-center justify-between border-t border-white/25 pt-6 text-[11px] font-bold uppercase tracking-[0.2em] text-white/65">
              <span>Nursery · Primary · Secondary</span>
              <a href="#about" className="hidden items-center gap-2 sm:flex">Explore <span className="grid h-8 w-8 place-items-center rounded-full border border-white/30">↓</span></a>
            </div>
          </div>
        </section>

        <section id="about" className="relative px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div data-anim="left" className="relative mx-auto w-full max-w-lg">
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem]">
                <img src="https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=1000&q=85" alt="Teacher helping a student in the classroom" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-7 -right-3 flex h-36 w-36 flex-col items-center justify-center rounded-full bg-[#e9b949] text-center text-[#173a2d] md:-right-10 md:h-44 md:w-44">
                <span className="font-serif text-5xl leading-none">24</span>
                <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.18em]">Years of<br />excellence</span>
              </div>
              <div className="absolute -left-8 top-16 hidden h-32 w-20 rounded-l-full border border-[#173a2d]/20 md:block" />
            </div>
            <div data-anim="right" className="lg:pl-14">
              <p className="eyebrow">A school with purpose</p>
              <h2 className="section-title mt-5">Education that shapes <em>the whole person.</em></h2>
              <p className="mt-7 text-lg leading-8 text-[#476258]">At Cedarfield, we believe a great education goes beyond excellent grades. It awakens curiosity, forms character and gives every child the confidence to make a meaningful difference.</p>
              <p className="mt-5 leading-7 text-[#61766e]">Our close-knit community brings together inspiring teachers, engaged families and ambitious young people in an environment where every child is known, supported and challenged.</p>
              <div className="mt-9 grid grid-cols-3 gap-4 border-y border-[#173a2d]/15 py-7">
                <div><strong className="block font-serif text-3xl">650+</strong><span className="text-xs text-[#61766e]">Thriving learners</span></div>
                <div><strong className="block font-serif text-3xl">18:1</strong><span className="text-xs text-[#61766e]">Student–teacher ratio</span></div>
                <div><strong className="block font-serif text-3xl">98%</strong><span className="text-xs text-[#61766e]">Exam success rate</span></div>
              </div>
              <a href="#" className="mt-8 inline-flex items-center gap-3 text-sm font-bold">Our story & values <span className="grid h-9 w-9 place-items-center rounded-full bg-[#173a2d] text-white"><Icon name="arrow" className="h-4 w-4" /></span></a>
            </div>
          </div>
        </section>

        <section className="bg-[#173a2d] px-5 py-20 text-white md:px-10 md:py-28">
          <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div data-anim="left" className="relative mx-auto w-full max-w-sm">
              <div className="aspect-[4/5] overflow-hidden rounded-[12rem_12rem_1.5rem_1.5rem] border-8 border-white/10">
                <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=85" alt="Cedarfield Academy principal" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 grid h-20 w-20 place-items-center rounded-full bg-[#e9b949] text-[#173a2d]"><Icon name="play" className="h-7 w-7" /></div>
            </div>
            <div data-anim="right" className="lg:pl-12">
              <p className="eyebrow text-[#e9b949]">A welcome from our principal</p>
              <blockquote className="mt-6 font-serif text-[clamp(2rem,4vw,3.8rem)] leading-[1.08] tracking-[-0.03em]">“Every child carries a unique promise. Our work is to see it, nurture it, and help it flourish.”</blockquote>
              <p className="mt-7 max-w-2xl leading-7 text-white/65">We invite you to experience a school where ambition is balanced by compassion, tradition meets innovation, and young people grow into thoughtful leaders.</p>
              <div className="mt-8 flex items-center gap-4">
                <span className="h-px w-12 bg-[#e9b949]" />
                <div><strong className="block text-sm">Dr. Adaeze Nwosu</strong><span className="text-xs text-white/50">Principal, Cedarfield Academy</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="schools" className="px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1240px]">
            <div data-anim="up" className="text-center">
              <p className="eyebrow">One journey, every stage</p>
              <h2 className="section-title mx-auto mt-5 max-w-3xl">A place to grow, <em>from first steps to bold futures.</em></h2>
            </div>
            <div data-anim="in" className="mt-14 flex justify-center border-b border-[#173a2d]/15">
              {levels.map((item, index) => (
                <button key={item.label} onClick={() => setActiveLevel(index)} className={`relative px-5 pb-5 text-sm font-bold transition md:px-12 ${activeLevel === index ? "text-[#173a2d]" : "text-[#173a2d]/45 hover:text-[#173a2d]"}`}>
                  {item.label}
                  {activeLevel === index && <span className="absolute inset-x-0 bottom-0 h-1 rounded-t bg-[#e9b949]" />}
                </button>
              ))}
            </div>
            <div data-anim="up" className="mt-10 grid overflow-hidden rounded-[2rem] bg-[#e8eadf] lg:grid-cols-2">
              <div key={level.label} className="slide-in-left flex flex-col justify-center p-8 md:p-14 lg:p-16">
                <span className="w-fit rounded-full border border-[#173a2d]/20 px-4 py-2 text-[11px] font-bold uppercase tracking-widest">{level.age}</span>
                <h3 className="mt-6 font-serif text-4xl leading-tight md:text-5xl">{level.title}</h3>
                <p className="mt-5 max-w-lg leading-7 text-[#526a61]">{level.text}</p>
                <a href="#" className="mt-8 inline-flex items-center gap-3 text-sm font-bold">Explore {level.label} School <Icon name="arrow" className="h-4 w-4" /></a>
              </div>
              <div className="min-h-[380px] overflow-hidden">
                <img key={level.image} src={level.image} alt={`${level.label} students learning`} className="h-full w-full slide-in-right object-cover" />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#e9b949] px-5 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1240px]">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div data-anim="left">
                <p className="eyebrow">Why Cedarfield?</p>
                <h2 className="mt-5 font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">More than a school. <em className="font-normal">A foundation for life.</em></h2>
              </div>
              <div data-anim="right" className="grid gap-px overflow-hidden rounded-2xl bg-[#173a2d]/20 sm:grid-cols-2">
                {[
                  ["shield", "Safe & nurturing", "A secure, caring community where every learner feels seen."],
                  ["users", "Exceptional teachers", "Dedicated educators who inspire, guide and challenge."],
                  ["spark", "Future-ready learning", "Creative thinking, technology and real-world confidence."],
                  ["leaf", "Values that endure", "Integrity, respect and responsibility, lived every day."],
                ].map(([icon, title, text]) => (
                  <div key={title} className="bg-[#efc65b] p-7 md:p-9">
                    <Icon name={icon as IconName} className="h-7 w-7" />
                    <h3 className="mt-8 font-serif text-2xl">{title}</h3>
                    <p className="mt-3 text-sm leading-6 text-[#173a2d]/70">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="programmes" className="px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1240px]">
            <div data-anim="up" className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div><p className="eyebrow">Learning at Cedarfield</p><h2 className="section-title mt-5 max-w-2xl">An education designed for <em>what comes next.</em></h2></div>
              <p className="max-w-sm text-sm leading-6 text-[#61766e]">Our whole-child approach blends academic rigour with the skills, values and experiences young people need to thrive.</p>
            </div>
            <div className="mt-14 grid border-l border-t border-[#173a2d]/15 md:grid-cols-2 lg:grid-cols-4">
              {programmes.map((item, i) => (
                <article key={item.title} data-anim="up" data-delay={i + 1} className="group min-h-[340px] border-b border-r border-[#173a2d]/15 p-7 transition hover:bg-[#173a2d] hover:text-white md:p-8">
                  <div className="flex items-center justify-between text-xs font-bold"><span className="text-[#9a7650]">{item.number}</span><Icon name={item.icon} className="h-7 w-7 text-[#d4a733]" /></div>
                  <h3 className="mt-24 font-serif text-2xl leading-tight">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-[#61766e] transition group-hover:text-white/60">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-[#e7e9df] px-5 py-24 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1240px]">
            <div data-anim="down" className="flex items-end justify-between gap-6">
              <div><p className="eyebrow">Life beyond the lesson</p><h2 className="section-title mt-5">Every day, <em>something to discover.</em></h2></div>
              <a href="#" className="hidden items-center gap-3 text-sm font-bold sm:inline-flex">View our gallery <Icon name="arrow" className="h-4 w-4" /></a>
            </div>
            <div className="mt-12 grid auto-rows-[240px] gap-4 md:grid-cols-4">
              {gallery.map((image, i) => (
                <figure key={image.src} data-anim={i % 2 ? "right" : "left"} className={`group overflow-hidden rounded-2xl ${image.className}`}>
                  <img src={image.src} alt={image.alt} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-24 md:px-10 md:py-32">
          <div data-anim="zoom" className="mx-auto max-w-[1100px] text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#e9b949] font-serif text-4xl">“</div>
            <blockquote className="mt-8 font-serif text-[clamp(2rem,4vw,3.6rem)] leading-[1.16] tracking-tight">Cedarfield has helped our children become not only stronger students, but kinder, more confident people. It truly feels like a second home.</blockquote>
            <div className="mt-8 flex items-center justify-center gap-4">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=85" alt="Portrait of parent Mrs Okafor" className="h-12 w-12 rounded-full object-cover" />
              <div className="text-left"><strong className="block text-sm">Mrs. Amaka Okafor</strong><span className="text-xs text-[#61766e]">Parent since 2018</span></div>
            </div>
          </div>
        </section>

        <section id="admissions" className="px-5 pb-24 md:px-10 md:pb-32">
          <div data-anim="up" className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[2rem] bg-[#173a2d] px-7 py-16 text-white md:px-16 md:py-20">
            <div className="absolute -right-16 -top-28 h-96 w-96 rounded-full border border-white/10" />
            <div className="absolute -right-2 -top-12 h-64 w-64 rounded-full border border-white/10" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div><p className="eyebrow text-[#e9b949]">Admissions 2026/27</p><h2 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.05] md:text-6xl">Your child’s next chapter starts here.</h2><p className="mt-5 max-w-xl text-white/65">Come and see what makes Cedarfield special. Book a personal tour or begin your application today.</p></div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a href="#apply" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#e9b949] px-8 py-4 text-sm font-bold text-[#173a2d]">Start an application <Icon name="arrow" className="h-4 w-4" /></a>
                <a href="#" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-8 py-4 text-sm font-bold">Book a school tour <Icon name="calendar" className="h-4 w-4" /></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      )}

      <footer id="contact" className="bg-[#0e2c23] px-5 pb-20 pt-20 text-white md:px-10 lg:pb-0">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_0.7fr_1fr]">
            <div data-anim="left">
              <a href="#" className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full border border-[#e9b949] text-[#e9b949]"><Icon name="leaf" className="h-6 w-6" /></span><span className="font-serif text-xl tracking-wide">CEDARFIELD<br /><small className="text-[8px] tracking-[.35em] text-[#e9b949]">ACADEMY</small></span></a>
              <p className="mt-6 max-w-xs text-sm leading-6 text-white/55">Nurturing knowledge, character and purpose from nursery through secondary school.</p>
            </div>
            <div data-anim="up" data-delay="1"><h3 className="footer-title">Explore</h3><div className="footer-links"><a href="#about">About us</a><a href="#schools">Our schools</a><a href="#programmes">Academics</a><a href="#admissions">Admissions</a><a href="#gallery">School life</a></div></div>
            <div data-anim="up" data-delay="2"><h3 className="footer-title">Resources</h3><div className="footer-links"><a href="#">News & notices</a><a href="#">Events calendar</a><a href="#">Staff directory</a><a href="#">FAQs</a><a href="#portal">Portal login</a></div></div>
            <div data-anim="right" data-delay="3"><h3 className="footer-title">Visit us</h3><div className="space-y-4 text-sm leading-6 text-white/55"><p>14 Independence Avenue,<br />Enugu, Nigeria</p><a className="flex items-center gap-3" href="tel:+2348001234567"><Icon name="phone" className="h-4 w-4 text-[#e9b949]" />+234 800 123 4567</a><a className="flex items-center gap-3" href="mailto:hello@cedarfield.edu.ng"><Icon name="mail" className="h-4 w-4 text-[#e9b949]" />hello@cedarfield.edu.ng</a></div></div>
          </div>
          <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-7 text-[11px] text-white/40 sm:flex-row">
            <p>© 2026 Cedarfield Academy. All rights reserved.</p>
            <div className="flex gap-5"><a href="#">Privacy</a><a href="#">Safeguarding</a><a href="#">Terms</a></div>
          </div>
        </div>
      </footer>

    </div>
      <a href="https://wa.me/2348001234567" target="_blank" rel="noreferrer" aria-label="Chat with Cedarfield Academy on WhatsApp" className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_8px_30px_rgba(0,0,0,.25)] transition hover:scale-105 lg:bottom-7 lg:right-7 lg:h-14 lg:w-14">
        <Icon name="whatsapp" className="h-7 w-7" />
      </a>
      <BottomNav route={route} />
    </>
  );
}
