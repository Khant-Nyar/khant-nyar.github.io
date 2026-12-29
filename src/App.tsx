import { useEffect, useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Home as HomeIcon, User, FileText, LayoutGrid, Menu, X, MapPin, Share2, Mail, Phone,
  Image as ImageIcon, BarChart3, CalendarX2, Paintbrush, Database, CircleDashed, Shield, Anchor,
  Power, RadioTower, Fingerprint, ChevronRight, type LucideIcon,
} from "lucide-react";
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";
import type { IconType } from "react-icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { profile, nav, ui, socials, about, resume, portfolio, contact, blog, type PageId, type TimelineItem, type BlogPost } from "@/data";

type PageKey = PageId | "blog";
type Route = { page: PageKey; slug?: string };
const pages = nav.map((n) => n.id) as PageId[];
const pageLabel = (id: PageKey) => (id === "blog" ? ui.blog : (nav.find((n) => n.id === id)?.label ?? id));
const readRoute = (): Route => {
  const [head, slug] = location.hash.slice(1).replace(/\/+$/, "").split("/");
  if (head === "blog") return slug ? { page: "blog", slug: decodeURIComponent(slug) } : { page: "blog" };
  return { page: pages.find((id) => id === head) ?? "home" };
};

const brandIcons: Record<string, IconType> = { twitter: FaTwitter, facebook: FaFacebookF, instagram: FaInstagram, linkedin: FaLinkedinIn, github: FaGithub };
const icons: Record<string, LucideIcon> = {
  image: ImageIcon, chart: BarChart3, calendar: CalendarX2, paintbrush: Paintbrush, database: Database, target: CircleDashed,
  file: FileText, shield: Shield, anchor: Anchor, power: Power, radio: RadioTower, fingerprint: Fingerprint,
  "map-pin": MapPin, share: Share2, mail: Mail, phone: Phone,
};
const Icon = ({ name, className, color }: { name: string; className?: string; color?: string }) => {
  const C = icons[name] ?? FileText;
  return <C className={className} color={color} aria-hidden="true" />;
};

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-black";
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const SectionTitle = ({ label, title }: { label: string; title: string }) => (
  <div className="mb-6">
    <p className="flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-white/85">
      {label}
      <span aria-hidden="true" className="h-px w-[96px] bg-accent" />
    </p>
    <h2 className="mt-3.5 font-display text-[26px] font-extrabold uppercase leading-none tracking-tight text-white md:text-[35px]">{title}</h2>
  </div>
);

const SubTitle = ({ children, className }: { children: string; className?: string }) => (
  <h3 className={cn("mb-5 flex items-center gap-3 font-display text-xs font-bold uppercase tracking-[0.14em] text-white", className)}>
    {children}
    <span aria-hidden="true" className="h-px w-[96px] bg-accent" />
  </h3>
);

const navLinks: { id: PageKey; label: string }[] = [...nav, { id: "blog", label: ui.blog }];

const NavLinks = ({ page, className }: { page: PageKey | null; className?: string }) => (
  <nav aria-label="Primary" className={className}>
    {navLinks.map((n) => (
      <a
        key={n.id}
        href={`#${n.id}`}
        aria-current={page === n.id ? "page" : undefined}
        className={cn(
          "relative inline-block pb-1.5 transition-colors hover:text-accent",
          page === n.id ? "text-white" : "text-white/90",
        )}
      >
        {n.label}
        {page === n.id && <span aria-hidden="true" className="absolute inset-x-[6%] bottom-0 h-0.5 bg-accent" />}
      </a>
    ))}
  </nav>
);

const SocialLinks = () => (
  <div className="flex items-center gap-1.5">
    {socials.map((s) => {
      const Brand = brandIcons[s.icon] ?? FaTwitter;
      return (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          className={cn("grid h-11 w-11 place-items-center rounded-full text-white transition-transform hover:scale-110 md:h-9 md:w-9", focus)}
          style={{ backgroundColor: s.color }}
        >
          <Brand aria-hidden="true" size={18} />
        </a>
      );
    })}
  </div>
);

/* ---------- Home ---------- */

const HomeHero = () => (
  <section className="relative flex min-h-[100dvh] items-center overflow-hidden">
    <div aria-hidden="true" className="absolute inset-0 bg-black/60 md:hidden" />
    <div className="relative mx-auto w-full max-w-[1200px] px-5 pb-[calc(env(safe-area-inset-bottom)+6rem)] pt-[calc(env(safe-area-inset-top)+2rem)] md:w-[75.4%] md:px-0 md:py-0">
      <h1 className="animate-fade-up font-display text-[32px] font-bold leading-[1.15] text-white sm:text-[42px] md:text-[46px] lg:text-[48px]">{profile.name}</h1>
      <p className="mt-3 font-display text-[22px] font-medium leading-snug text-white md:mt-4 lg:text-[23px]">
        {profile.hero.before}
        <span className="border-b-[3px] border-accent pb-0.5">{profile.hero.highlight}</span>
        {profile.hero.after}
        <span className="text-accentDark">{profile.hero.origin}</span>
      </p>
      <p className="mt-4 text-[15px] leading-relaxed text-white md:mt-5 md:text-base">
        {profile.hero.introBefore}
        <span className="text-accent">{profile.name}</span>
        {profile.hero.introAfter}
      </p>
      <NavLinks page="home" className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-display text-[15px] md:mt-7 md:gap-x-[30px] md:gap-y-3 md:text-[17px]" />
      <div className="mt-6 md:mt-7">
        <SocialLinks />
      </div>
      <div className="mt-6 h-px w-full bg-accent md:mt-7" />
      <p className="mt-2 text-right font-display text-base font-bold leading-snug text-teal md:text-[20px] lg:text-[21px]">{profile.hero.quote}</p>
    </div>
  </section>
);

/* ---------- About ---------- */

const AboutSection = () => (
  <>
    <SectionTitle label={about.label} title={about.title} />
    <div className="grid gap-8 lg:grid-cols-[300px_1fr] xl:grid-cols-[320px_1fr]">
      <img
        src={asset(about.photo)}
        alt={profile.name}
        width={640}
        height={640}
        loading="lazy"
        className="mx-auto aspect-square w-full max-w-[320px] object-cover lg:mx-0"
      />
      <div className="min-w-0">
        <h3 className="font-display text-[21px] font-bold leading-snug text-accent md:text-[22px]">{about.role}</h3>
        <p className="mt-2 text-[15px] italic leading-relaxed text-white/90">{about.intro}</p>
        <dl className="mt-4 grid gap-x-6 gap-y-3.5 text-sm sm:grid-cols-2">
          {about.details.flat().map((d) => (
            <div key={d.label}>
              <dt className="inline font-bold text-white">{d.label}: </dt>
              <dd className="inline text-white/90">{d.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-white/90">{about.text}</p>
      </div>
    </div>

    <div className="mt-12 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4 lg:gap-7">
      {about.stats.map((s) => (
        <Card key={s.label} className="px-3 py-6 text-center md:py-7">
          <p className="font-display text-[32px] font-bold leading-none text-white md:text-[40px]">{s.value}</p>
          <p className="mt-2 text-xs text-white/80 md:text-sm">{s.label}</p>
        </Card>
      ))}
    </div>

    <div className="mt-12">
      <SubTitle>{about.skillsHeading}</SubTitle>
      <div className="grid gap-x-8 gap-y-6 md:grid-cols-2 md:gap-y-9">
        {about.skills.map((s) => (
          <div key={s.name}>
            <div className="flex items-center justify-between font-display text-xs font-bold uppercase tracking-wide md:text-[13px]">
              <span>{s.name}</span>
              <span>{s.level}%</span>
            </div>
            <div
              className="mt-2.5 h-2 w-full bg-white/20"
              role="progressbar"
              aria-label={s.name}
              aria-valuenow={s.level}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full bg-accent" style={{ width: `${s.level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="mt-5">
      <SubTitle className="mb-3">{about.interestsHeading}</SubTitle>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2 md:gap-x-5 lg:grid-cols-4">
        {about.interests.map((i) => (
          <li key={i.label} className="flex min-h-[52px] items-center gap-3 bg-white/[0.08] px-3.5 py-3.5 md:min-h-[64px] md:px-4">
            <Icon name={i.icon} color={i.color} className="h-5 w-5 shrink-0" />
            <span className="text-sm font-semibold leading-snug text-white">{i.label}</span>
          </li>
        ))}
      </ul>
    </div>

    {about.testimonials.length > 0 && (
      <div className="mt-7">
        <SubTitle>{about.testimonialsHeading}</SubTitle>
        <div className="grid gap-4 md:grid-cols-2">
          {about.testimonials.map((t) => (
            <Card key={t.name} className="p-5">
              <p className="text-sm italic leading-relaxed text-white/90">“{t.quote}”</p>
              <p className="mt-3 text-sm font-bold text-white">
                {t.name} <span className="font-normal text-white/70">— {t.role}</span>
              </p>
            </Card>
          ))}
        </div>
      </div>
    )}
  </>
);

/* ---------- Resume ---------- */

const ResumeHeading = ({ children }: { children: string }) => (
  <h3 className="mb-4 flex items-center gap-2.5 font-display text-lg font-bold uppercase tracking-wide text-white md:text-xl">
    <span aria-hidden="true" className="h-5 w-1 shrink-0 bg-accent" />
    {children}
  </h3>
);

const Dot = () => <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-accent" />;

const Timeline = ({ items }: { items: TimelineItem[] }) => (
  <ol className="ml-[6px] space-y-5 border-l border-accent/40 pl-6">
    {items.map((item) => (
      <li key={item.title} className="relative">
        <span aria-hidden="true" className="absolute -left-[31.5px] top-6 h-[13px] w-[13px] rounded-full bg-accent" />
        <Card className="min-w-0 p-5 transition-colors hover:bg-white/[0.11]">
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2.5">
            <h4 className="min-w-0 font-display text-[15px] font-bold uppercase leading-snug tracking-wide text-white">{item.title}</h4>
            {item.when && (
              <p className="shrink-0 rounded-[3px] bg-white/[0.14] px-3 py-1 font-display text-[13px] font-semibold leading-none text-white">{item.when}</p>
            )}
          </div>
          {item.where && (
            <p className="mt-2.5 flex items-start gap-2.5 text-sm italic leading-snug text-white/85">
              <Dot />
              {item.where}
            </p>
          )}
          {item.text && <p className="mt-3 text-sm leading-relaxed text-white/80">{item.text}</p>}
          {item.points && (
            <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-white/80">
              {item.points.map((p) => (
                <li key={p} className="flex gap-2.5">
                  <Dot />
                  {p}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </li>
    ))}
  </ol>
);

const SummaryPanel = () => (
  <Card className="relative overflow-hidden p-6">
    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent to-accent/0" />
    <p className="font-display text-xl font-bold uppercase tracking-wide text-accent">{resume.summary.title}</p>
    <p className="mt-3 text-sm italic leading-relaxed text-white/90">{resume.summary.text}</p>
    {resume.summary.points && (
      <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
        {resume.summary.points.map((p) => (
          <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-white/85">
            <Dot />
            {p}
          </li>
        ))}
      </ul>
    )}
  </Card>
);

const ResumeSection = () => (
  <>
    <SectionTitle label={resume.label} title={resume.title} />
    <div className="mt-7 grid items-start gap-9 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-10">
      <div className="min-w-0 space-y-9">
        <div>
          <ResumeHeading>{resume.summaryHeading}</ResumeHeading>
          <SummaryPanel />
        </div>
        <div>
          <ResumeHeading>{resume.educationHeading}</ResumeHeading>
          <Timeline items={resume.education} />
        </div>
      </div>
      <div className="min-w-0">
        <ResumeHeading>{resume.experienceHeading}</ResumeHeading>
        <Timeline items={resume.experience} />
      </div>
    </div>
  </>
);

/* ---------- Portfolio ---------- */

type Work = (typeof portfolio.items)[number];

const PortfolioSection = () => {
  const [filter, setFilter] = useState("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const norm = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const matches = (id: string) => portfolio.items.filter((w) => id === "all" || norm(w.category) === id);
  const visible = matches(filter);
  const open = activeIndex !== null;
  const active: Work | undefined = activeIndex !== null ? visible[activeIndex] : undefined;
  const activeFilter = portfolio.filters.find((f) => f.id === filter) ?? portfolio.filters[0];
  const step = (delta: number) =>
    setActiveIndex((i) => (i === null ? i : (i + delta + visible.length) % visible.length));

  // Lightbox: lock body scroll and support arrow-key navigation on top of Radix's Escape/backdrop close.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? i : (i + 1) % visible.length));
      else if (e.key === "ArrowLeft") setActiveIndex((i) => (i === null ? i : (i - 1 + visible.length) % visible.length));
    };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      removeEventListener("keydown", onKey);
    };
  }, [open, visible.length]);

  const ctrl = "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-black/55 text-white backdrop-blur-sm transition-all hover:border-accent/60 hover:bg-black/85 hover:text-accent md:h-12 md:w-12";

  return (
    <>
      <SectionTitle label={portfolio.label} title={portfolio.title} />
      <div className="mb-7 grid gap-4 border border-white/10 bg-white/[0.03] p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:p-5">
        <div className="min-w-0">
          <p className="max-w-2xl text-sm leading-relaxed text-white/75">
            A small selection of builds across web, mobile, security, and CTF work. Use the filters to browse by focus area and open a project for a closer look.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 md:min-w-[260px]">
          {[
            { value: String(portfolio.items.length), label: "Projects" },
            { value: String(portfolio.filters.length - 1), label: "Focus areas" },
            { value: String(visible.length), label: "Showing" },
          ].map((s) => (
            <div key={s.label} className="border border-white/10 bg-black/20 px-3 py-3">
              <p className="font-display text-lg font-bold leading-none text-accent">{s.value}</p>
              <p className="mt-1 font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">Filter by category</p>
          <p className="mt-1 text-xs text-white/45">
            Showing <span className="font-semibold text-white/80">{visible.length}</span> {visible.length === 1 ? "project" : "projects"}
            {filter !== "all" ? <span> in <span className="text-accent">{activeFilter.label}</span></span> : null}
          </p>
        </div>
        {/* biome-ignore lint/a11y/useSemanticElements: role=group keeps the existing filter semantics/assertions */}
        <div role="group" aria-label="Filter works" className="flex flex-wrap gap-2 md:justify-end md:gap-2.5">
          {portfolio.filters.map((f) => {
            const count = matches(f.id).length;
            const on = filter === f.id;
            return (
              <Button
                key={f.id}
                type="button"
                variant={on ? "default" : "outline"}
                aria-pressed={on}
                onClick={() => { setFilter(f.id); setActiveIndex(null); }}
                className={cn(
                  "h-11 rounded-full px-5 text-[11px] font-bold uppercase tracking-[0.14em] md:h-9 md:px-4",
                  on ? "shadow-[0_0_0_1px_rgba(24,210,110,0.35),0_8px_24px_rgba(24,210,110,0.18)]" : "border border-white/10 bg-white/[0.06] hover:border-white/20 hover:bg-white/[0.1]",
                )}
              >
                {f.label}{" "}
                <span aria-hidden="true" className={cn("ml-0.5 text-[11px] font-semibold tabular-nums", on ? "text-black/60" : "text-white/45")}>{count}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {visible.length === 0 ? (
        <p role="status" className="border border-white/10 bg-white/[0.04] px-5 py-12 text-center text-sm text-white/75">{portfolio.empty}</p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-3 lg:gap-6">
          {visible.map((w, i) => (
            <li key={w.image}>
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`View ${w.title} larger`}
                className={cn("group relative block aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-white/10 bg-[#0b0b0b] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)]", focus)}
              >
                <img
                  src={asset(w.image)}
                  alt={w.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.04] group-hover:brightness-[0.72]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/35 to-black/0 p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4"
                >
                  <span className="mb-2 h-px w-8 bg-accent/90" />
                  <span className="font-display text-sm font-semibold leading-snug text-white sm:text-[15px]">{w.title}</span>
                  <span className="mt-1 flex items-center justify-between gap-3">
                    <span className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{w.category}</span>
                    <span className="hidden items-center gap-1 font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-white/70 sm:inline-flex">
                      Details
                      <ChevronRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                  {w.category}
                </span>
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog.Root open={open} onOpenChange={(next) => { if (!next) setActiveIndex(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 animate-fade-in bg-black/90 backdrop-blur-[2px]" />
          {active && (
            <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-5xl -translate-x-1/2 -translate-y-1/2 animate-fade-in focus:outline-none">
              <Dialog.Title className="sr-only">{active.title}</Dialog.Title>
              <Dialog.Description className="sr-only">{active.category}</Dialog.Description>
              <div className="overflow-hidden rounded-md border border-white/10 bg-[#0a0a0a] shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
                  <div className="min-w-0">
                    <p className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">Project details</p>
                    <p className="mt-1 truncate font-display text-sm font-semibold text-white md:text-base">
                      {active.title}
                      <span className="ml-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{active.category}</span>
                    </p>
                  </div>
                  <p className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-display text-[11px] font-semibold tracking-[0.12em] text-white/70">
                    {(activeIndex ?? 0) + 1} / {visible.length}
                  </p>
                </div>
                <div className="relative bg-black">
                  <img src={asset(active.image)} alt={active.title} className="mx-auto max-h-[68dvh] w-full object-contain md:max-h-[74dvh]" />
                  {visible.length > 1 && (
                    <>
                      <button type="button" onClick={() => step(-1)} aria-label="Previous work" className={cn(ctrl, "left-3 md:left-4", focus)}>
                        <ChevronRight className="h-5 w-5 rotate-180" aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => step(1)} aria-label="Next work" className={cn(ctrl, "right-3 md:right-4", focus)}>
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3 sm:px-5">
                  <p className="text-xs text-white/55">
                    <span className="text-white/75">{active.category}</span>
                    <span className="mx-2 text-white/25">/</span>
                    Use arrow keys to navigate
                  </p>
                  <Dialog.Close
                    aria-label="Close"
                    className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white transition-colors hover:border-white/20 hover:bg-white/[0.12]", focus)}
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </Dialog.Close>
                </div>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
};

/* ---------- Blog ---------- */

// Listing and sidebar show the newest posts first.
const blogPosts = [...blog.posts].sort((a, b) => b.dateISO.localeCompare(a.dateISO));

const BlogCard = ({ post }: { post: BlogPost }) => (
  <Card className="overflow-hidden transition-colors hover:bg-white/[0.12]">
    <a
      href={`#blog/${post.slug}`}
      className={cn("group grid sm:grid-cols-[minmax(0,1fr)_180px] md:grid-cols-[minmax(0,1fr)_220px]", focus)}
    >
      <div className="order-2 flex min-w-0 flex-col p-5 sm:order-1">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">{post.categories.join(" · ")}</p>
        <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-accent">{post.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/80">{post.excerpt}</p>
        <span className="mt-3 inline-flex items-center gap-1 font-display text-xs font-bold uppercase tracking-wide text-accent">
          {blog.readMore}
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
      <div className="order-1 aspect-[16/9] w-full overflow-hidden bg-black sm:order-2 sm:aspect-auto sm:h-full sm:min-h-[160px]">
        {post.image ? (
          <img src={asset(post.image)} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="grid h-full w-full place-items-center bg-gradient-to-br from-accent/25 via-black to-teal/25">
            <span className="font-display text-xl font-extrabold uppercase tracking-wide text-white/25">{post.categories[0] ?? blog.label}</span>
          </div>
        )}
      </div>
    </a>
  </Card>
);

const BlogSection = () => (
  <>
    <SectionTitle label={blog.label} title={blog.title} />
    <ol className="ml-[6px] space-y-7 border-l border-accent pl-6 md:space-y-8">
      {blogPosts.map((p) => (
        <li key={p.slug} className="relative min-w-0">
          <span aria-hidden="true" className="absolute -left-[31.5px] top-2 h-[13px] w-[13px] rounded-full bg-accent" />
          <p className="inline-block rounded-[3px] bg-white/[0.14] px-3 py-1 font-display text-sm font-semibold text-white">
            <time dateTime={p.dateISO}>{p.date}</time>
          </p>
          <div className="mt-3">
            <BlogCard post={p} />
          </div>
        </li>
      ))}
    </ol>
  </>
);

const BlogSidebar = ({ post }: { post: BlogPost }) => {
  const counts = new Map<string, number>();
  blogPosts.forEach((p) => { p.categories.forEach((c) => { counts.set(c, (counts.get(c) ?? 0) + 1); }); });
  return (
    <aside aria-label="Blog sidebar" className="min-w-0 space-y-5">
      <Card className="p-5">
        <SubTitle className="mb-3">{blog.sidebar.recentHeading}</SubTitle>
        <ul className="space-y-1">
          {blogPosts.map((p) => (
            <li key={p.slug}>
              <a
                href={`#blog/${p.slug}`}
                aria-current={p.slug === post.slug ? "page" : undefined}
                className={cn(
                  "flex min-h-11 flex-col justify-center border-l-2 py-1.5 pl-3 text-sm font-semibold leading-snug transition-colors hover:text-accent",
                  p.slug === post.slug ? "border-accent text-white" : "border-white/15 text-white/75",
                )}
              >
                {p.title}
                <span className="mt-0.5 font-sans text-xs font-normal text-white/55">{p.date}</span>
              </a>
            </li>
          ))}
        </ul>
      </Card>
      <Card className="p-5">
        <SubTitle className="mb-3">{blog.sidebar.categoriesHeading}</SubTitle>
        <ul className="flex flex-wrap gap-2">
          {[...counts].map(([name, count]) => (
            <li key={name} className="bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-white/90">
              {name} <span className="text-accent">{count}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card className="p-5">
        <SubTitle className="mb-3">{blog.sidebar.aboutHeading}</SubTitle>
        <div className="flex items-center gap-3">
          <img src={asset(about.photo)} alt="" className="h-14 w-14 shrink-0 rounded-full object-cover" />
          <div className="min-w-0">
            <p className="font-display text-sm font-bold text-white">{profile.name}</p>
            <p className="mt-0.5 text-xs leading-snug text-white/70">{about.role}</p>
          </div>
        </div>
        <a
          href="#about"
          className={cn("mt-3 inline-flex min-h-11 items-center gap-1 font-display text-xs font-bold uppercase tracking-wide text-accent transition-colors hover:text-white", focus)}
        >
          {blog.sidebar.aboutLink}
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </Card>
    </aside>
  );
};

const BlogPostView = ({ post }: { post: BlogPost }) => (
  <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10">
    <article className="min-w-0">
      <a
        href="#blog"
        className={cn("mb-4 inline-flex min-h-11 items-center gap-1 font-display text-xs font-bold uppercase tracking-wide text-accent transition-colors hover:text-white", focus)}
      >
        <ChevronRight className="h-4 w-4 rotate-180" aria-hidden="true" />
        {blog.back}
      </a>
      <SectionTitle label={blog.label} title={post.title} />
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70">
        <time dateTime={post.dateISO}>{post.date}</time>
        <span className="text-accent">{post.categories.join(" · ")}</span>
      </p>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: blog bodies are trusted static HTML in src/data.ts */}
      <div className="blog-body mt-5" dangerouslySetInnerHTML={{ __html: post.body }} />
    </article>
    <BlogSidebar post={post} />
  </div>
);

/* ---------- Contact ---------- */

type FormValues = { name: string; email: string; subject: string; message: string };
type FormErrors = Partial<Record<keyof FormValues, string>>;

const inputCls = (invalid: boolean) =>
  cn(
    "w-full bg-white/[0.08] px-3.5 text-sm text-white placeholder:text-white/50 focus-visible:ring-offset-0",
    invalid && "ring-1 ring-red-400",
  );

const validate = (v: FormValues): FormErrors => {
  const e: FormErrors = {};
  if (!v.name.trim()) e.name = contact.form.errors.name;
  if (!v.email.trim()) e.email = contact.form.errors.email;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = contact.form.errors.emailInvalid;
  if (!v.subject.trim()) e.subject = contact.form.errors.subject;
  if (!v.message.trim()) e.message = contact.form.errors.message;
  return e;
};

const ContactSection = () => {
  const [values, setValues] = useState<FormValues>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [sending, setSending] = useState(false);
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

  const update = (key: keyof FormValues, value: string) => {
    setValues((p) => ({ ...p, [key]: value }));
    setErrors((p) => (p[key] ? { ...p, [key]: undefined } : p));
    setStatus(null);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      setStatus(null);
      return;
    }
    if (!endpoint) {
      setStatus({ kind: "error", text: contact.form.missingEndpoint });
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ kind: "success", text: contact.form.success });
      setValues({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({ kind: "error", text: contact.form.error });
    } finally {
      setSending(false);
    }
  };

  const field = (key: keyof FormValues, placeholder: string, props: { type?: string; autoComplete?: string } = {}) => {
    const id = `contact-${key}`;
    const error = errors[key];
    return (
      <div>
        <label htmlFor={id} className="sr-only">{placeholder}</label>
        <input
          id={id}
          name={key}
          value={values[key]}
          onChange={(e) => update(key, e.target.value)}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(inputCls(!!error), "h-11 md:h-10")}
          {...props}
        />
        {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-red-400">{error}</p>}
      </div>
    );
  };

  return (
    <>
      <SectionTitle label={contact.label} title={contact.title} />
      <div className="grid gap-4 sm:grid-cols-2 md:gap-x-4 md:gap-y-6">
        {contact.cards.map((c) => (
          <Card key={c.title} className="flex items-center gap-4 p-5 md:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-accent">
              <Icon name={c.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-base font-semibold text-white">{c.title}</h3>
              {c.href ? (
                <a href={c.href} className="mt-0.5 block break-words text-[13px] text-white/85 hover:text-accent">{c.value}</a>
              ) : (
                <p className="mt-0.5 break-words text-[13px] text-white/85">{c.value}</p>
              )}
            </div>
          </Card>
        ))}
      </div>

      <form noValidate onSubmit={onSubmit} className="mt-5 bg-white/[0.04] p-4 md:mt-6 md:p-7">
        <div className="grid gap-3 sm:grid-cols-2">
          {field("name", contact.form.name, { autoComplete: "name" })}
          {field("email", contact.form.email, { type: "email", autoComplete: "email" })}
        </div>
        <div className="mt-3">{field("subject", contact.form.subject)}</div>
        <div className="mt-3">
          <label htmlFor="contact-message" className="sr-only">{contact.form.message}</label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder={contact.form.message}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(inputCls(!!errors.message), "min-h-[120px] resize-y py-2.5")}
          />
          {errors.message && <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
        </div>
        {status && (
          <p
            role={status.kind === "error" ? "alert" : "status"}
            className={cn("mt-3 text-center text-sm", status.kind === "error" ? "text-red-400" : "text-accent")}
          >
            {status.text}
          </p>
        )}
        <div className="mt-4 flex justify-center">
          <Button type="submit" disabled={sending} className="h-11 px-7 md:h-10">
            {sending ? contact.form.sending : contact.form.submit}
          </Button>
        </div>
      </form>
    </>
  );
};

/* ---------- Chrome: desktop header, mobile bars, sheet ---------- */

const DesktopHeader = ({ page }: { page: PageKey }) => (
  <header className="fixed inset-x-0 top-0 z-40 hidden h-[84px] animate-slide-down bg-[rgba(0,0,0,0.9)] md:block">
    <div className="mx-auto flex h-full w-[75.4%] max-w-[1200px] items-center justify-between">
      <a
        href="#home"
        className={cn("whitespace-nowrap pl-0 font-display text-[2.6vw] font-bold leading-none text-white xl:pl-[7vw] xl:text-[2.64vw] 2xl:text-[38px]", focus)}
      >
        {profile.name}
      </a>
      <NavLinks
        page={page}
        className="flex items-center gap-3.5 whitespace-nowrap font-display text-[12px] lg:gap-5 lg:text-[14px] xl:gap-7 xl:text-[16px]"
      />
    </div>
  </header>
);

const MobileTopBar = ({ page }: { page: PageKey }) => (
  <header className="sticky top-0 z-30 border-b border-white/10 bg-[rgba(0,0,0,0.9)] pt-[env(safe-area-inset-top)] backdrop-blur md:hidden">
    <div className="flex h-14 items-center justify-between gap-3 px-4">
      <a href="#home" className="truncate font-display text-lg font-bold text-white">{profile.name}</a>
      <span className="shrink-0 font-display text-[11px] font-semibold uppercase tracking-wider text-accent">{pageLabel(page)}</span>
    </div>
  </header>
);

const tabs = [
  { id: "home", icon: HomeIcon },
  { id: "about", icon: User },
  { id: "resume", icon: FileText },
  { id: "portfolio", icon: LayoutGrid },
] as const;

const BottomTabs = ({ page, moreOpen, onMore }: { page: PageKey; moreOpen: boolean; onMore: () => void }) => {
  const moreActive = moreOpen || page === "contact" || page === "blog";
  const item = "flex h-16 flex-col items-center justify-center gap-1 font-display text-[11px] font-medium transition-colors";
  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-white/10 bg-[rgba(10,10,10,0.92)] pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      {tabs.map(({ id, icon: TabIcon }) => (
        <a key={id} href={`#${id}`} aria-current={page === id ? "page" : undefined} className={cn(item, page === id ? "text-accent" : "text-white/65")}>
          <TabIcon className="h-5 w-5" aria-hidden="true" />
          {pageLabel(id)}
        </a>
      ))}
      <button type="button" onClick={onMore} aria-haspopup="dialog" aria-expanded={moreOpen} className={cn(item, moreActive ? "text-accent" : "text-white/65")}>
        <Menu className="h-5 w-5" aria-hidden="true" />
        {ui.more}
      </button>
    </nav>
  );
};

const sheetLinks: { id: PageKey; icon: LucideIcon }[] = [
  { id: "contact", icon: Mail },
  { id: "blog", icon: FileText },
];
const sheetRow = "flex h-14 items-center justify-between rounded-[6px] px-3 font-display text-base font-medium text-white transition-colors hover:bg-white/[0.07]";

const MoreSheet = ({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) => (
  <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 animate-fade-in bg-black/70 md:hidden" />
      <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 animate-sheet-up rounded-t-2xl border-t border-white/10 bg-[#1b1b1b] px-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] pt-3 focus:outline-none md:hidden">
        <div aria-hidden="true" className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/25" />
        <div className="flex items-center justify-between">
          <Dialog.Title className="font-display text-lg font-bold text-white">{ui.more}</Dialog.Title>
          <Dialog.Description className="sr-only">More pages</Dialog.Description>
          <Dialog.Close aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full text-white/80 hover:bg-white/10">
            <X className="h-5 w-5" aria-hidden="true" />
          </Dialog.Close>
        </div>
        <ul className="mt-2 space-y-1">
          {sheetLinks.map(({ id, icon: RowIcon }) => (
            <li key={id}>
              <Dialog.Close asChild>
                <a href={`#${id}`} className={sheetRow}>
                  <span className="flex items-center gap-3">
                    <RowIcon className="h-5 w-5 text-accent" aria-hidden="true" />
                    {pageLabel(id)}
                  </span>
                  <ChevronRight className="h-5 w-5 text-white/40" aria-hidden="true" />
                </a>
              </Dialog.Close>
            </li>
          ))}
        </ul>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

/* ---------- App ---------- */

export default function App() {
  const [route, setRoute] = useState<Route>(readRoute);
  const [more, setMore] = useState(false);
  const page = route.page;
  const post = page === "blog" && route.slug ? blog.posts.find((p) => p.slug === route.slug) : undefined;

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll to top on route change
  useEffect(() => {
    scrollTo(0, 0);
  }, [route.page, route.slug]);

  const background = asset(profile.background);

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden">
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-dark bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${background})` }}
      />

      {page !== "home" && (
        <>
          <DesktopHeader page={page} />
          <MobileTopBar page={page} />
        </>
      )}

      {page === "home" ? (
        <HomeHero />
      ) : (
        <main
          key={route.slug ?? page}
          className="px-4 pb-[calc(env(safe-area-inset-bottom)+6rem)] pt-4 md:px-0 md:pb-10 md:pt-[94px]"
        >
          <section className="mx-auto w-full max-w-[720px] animate-fade-up bg-[rgba(0,0,0,0.9)] p-5 md:w-[75.4%] md:max-w-[1200px] md:p-7">
            {page === "about" && <AboutSection />}
            {page === "resume" && <ResumeSection />}
            {page === "portfolio" && <PortfolioSection />}
            {page === "blog" && (post ? <BlogPostView post={post} /> : <BlogSection />)}
            {page === "contact" && <ContactSection />}
          </section>
        </main>
      )}

      <BottomTabs page={page} moreOpen={more} onMore={() => setMore(true)} />
      <MoreSheet open={more} onOpenChange={setMore} />
    </div>
  );
}
