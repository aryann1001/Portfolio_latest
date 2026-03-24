import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ExperienceAccordion } from "@/components/ExperienceAccordion";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SectionHeading } from "@/components/SectionHeading";
import { SiteHeader } from "@/components/SiteHeader";
import { SkillFilter } from "@/components/SkillFilter";
import { portfolio } from "@/lib/portfolio";

export default function Home() {
  const { profile, social, hero, about, skills, projects, experience, contact } = portfolio;

  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-page-grid opacity-90" aria-hidden />
      <SiteHeader />
      <main className="relative mx-auto w-full max-w-6xl px-5 pb-24 pt-8 md:px-10 md:pt-12">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl glass-panel p-8 shadow-card md:p-12 lg:p-14">
          <div className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full bg-teal-400/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-violet-500/15 blur-[90px]" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,48rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />

          <div className="relative animate-fade-up">
            {hero.eyebrow ? (
              <p className="inline-flex items-center gap-2 rounded-full border border-teal-500/25 bg-teal-500/10 px-4 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.28em] text-teal-300/95">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-400 shadow-[0_0_8px_#2dd4bf]" />
                {hero.eyebrow}
              </p>
            ) : null}

            <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl md:leading-[1.05]">
              <span className="text-gradient-hero">{profile.fullName}</span>
            </h1>
            <p className="font-display mt-4 text-lg font-medium text-teal-200/90 md:text-xl">
              {profile.role}
            </p>
            <p className="mt-5 max-w-2xl text-balance text-base font-medium leading-relaxed text-zinc-300 md:text-lg">
              {hero.tagline}
            </p>
            <p className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-zinc-500 md:text-base">
              {hero.subtitle}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="#projects" className="btn-primary">
                View projects
              </a>
              <a href="#contact" className="btn-ghost">
                Get in touch
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-2.5 border-t border-white/[0.06] pt-8">
              {social.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.url.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.url.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="chip"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-20 scroll-mt-28 md:scroll-mt-32">
          <SectionHeading
            kicker="Profile"
            title="About"
            description="Background and focus areas — tune this copy anytime in your JSON file."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {about.paragraphs.map((point) => (
              <p
                key={point}
                className="glass-card group rounded-2xl border-white/[0.07] p-5 text-sm leading-relaxed text-zinc-300 transition duration-300 hover:border-teal-500/20 hover:shadow-lg hover:shadow-teal-950/20"
              >
                <span className="mb-3 block h-0.5 w-8 rounded-full bg-gradient-to-r from-teal-400 to-transparent opacity-60 transition group-hover:opacity-100" />
                {point}
              </p>
            ))}
            <div className="glass-card rounded-2xl border-teal-500/15 bg-gradient-to-br from-teal-500/[0.07] to-transparent p-5">
              <p className="font-display text-sm font-bold text-white">Quick facts</p>
              <ul className="mt-4 space-y-3 text-sm">
                {about.quickFacts.map((f) => (
                  <li
                    key={f.label}
                    className="flex flex-col gap-0.5 border-l-2 border-teal-500/40 py-1 pl-4 sm:flex-row sm:items-baseline sm:gap-3"
                  >
                    <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-teal-400/90">
                      {f.label}
                    </span>
                    <span className="text-zinc-300">{f.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-20 scroll-mt-28 md:scroll-mt-32">
          <SectionHeading
            kicker="Stack"
            title="Skills & tools"
            description={
              <>
                Categories and tags are defined in{" "}
                <code className="rounded-md border border-white/10 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[0.8rem] text-teal-200/90">
                  src/data/portfolio.json
                </code>
                .
              </>
            }
          />
          <div className="mt-8 rounded-3xl glass-panel p-6 md:p-8">
            <SkillFilter skills={skills} />
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-20 scroll-mt-28 md:scroll-mt-32">
          <SectionHeading
            kicker="Work"
            title="Featured builds"
            description="Search, filter by stack, or spotlight featured projects — all driven by your JSON list."
          />
          <div className="mt-8">
            <ProjectsSection projects={projects} />
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mt-20 scroll-mt-28 md:scroll-mt-32">
          <SectionHeading
            kicker="Timeline"
            title="Experience"
            description="Tap a role to reveal highlights. Great for recruiters skimming on mobile."
          />
          <div className="mt-8">
            <ExperienceAccordion items={experience} />
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="relative mt-20 scroll-mt-28 overflow-hidden rounded-3xl border border-violet-500/20 bg-gradient-to-br from-zinc-900/90 via-zinc-950 to-teal-950/30 p-8 shadow-glow-violet md:p-12 md:scroll-mt-32"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2220%22%20height=%2220%22%3E%3Ccircle%20cx=%221%22%20cy=%221%22%20r=%221%22%20fill=%22rgba(255,255,255,0.04)%22/%3E%3C/svg%3E')]"
            aria-hidden
          />
          <div className="relative">
            <SectionHeading title={contact.headline} description={contact.availability} kicker="Contact" />
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-3 text-sm">
                <p className="text-zinc-400">
                  Email{" "}
                  <a
                    className="block font-medium text-white underline decoration-teal-500/50 underline-offset-4 transition hover:decoration-teal-400"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                </p>
                <p className="text-zinc-400">
                  Phone <span className="font-medium text-zinc-200">{profile.phone}</span>
                </p>
                {social
                  .filter((s) => !s.url.startsWith("mailto:"))
                  .map((s) => (
                    <p key={s.url} className="text-zinc-400">
                      {s.label}{" "}
                      <a
                        className="font-medium text-teal-300/95 underline decoration-teal-500/40 underline-offset-4 transition hover:text-teal-200"
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {s.url.replace(/^https?:\/\//, "")}
                      </a>
                    </p>
                  ))}
              </div>
              <CopyEmailButton email={profile.email} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
