import { Navbar } from "@/components/Navbar";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { certifications, contact, education, experience, profile, projects } from "@/data/portfolio";
import Image from "next/image";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)]">
      <Navbar />
      <main>
        <section className="hero-wrap relative overflow-hidden px-6 pb-20 pt-18 md:px-10 md:pt-24">
          <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <Reveal className="animate-rise">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-accent)]">AI Engineer Portfolio</p>
              <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">{profile.name}</h1>
              <p className="mt-4 text-lg font-medium text-[var(--color-ink-soft)] md:text-xl">{profile.role}</p>
              <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--color-ink-soft)] md:text-lg">{profile.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-white transition duration-300 ease-out hover:-translate-y-0.5 hover:opacity-90">
                  View Projects
                </a>
                <a href={`mailto:${contact.email}`} className="rounded-full border border-black/12 px-6 py-3 text-sm font-medium text-[var(--color-ink)] transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/70">
                  Contact Me
                </a>
              </div>
            </Reveal>
            <Reveal className="animate-rise-delay">
              <aside className="rounded-2xl border border-black/10 bg-white/90 p-6 shadow-[0_24px_50px_-32px_rgba(16,16,16,0.55)]">
                <div className="mb-5 flex items-center gap-4 rounded-xl bg-[var(--color-card)] p-3">
                  <Image
                    src={profile.photo}
                    alt={`${profile.name} profile photo`}
                    width={72}
                    height={72}
                    className="h-18 w-18 rounded-xl border border-black/10 object-cover"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]">Profile Photo</p>
                    <p className="mt-1 text-sm text-[var(--color-ink-soft)]">You can replace this with your own image.</p>
                  </div>
                </div>
              <p className="text-sm uppercase tracking-[0.16em] text-[var(--color-accent)]">Value Snapshot</p>
              <p className="mt-4 text-sm leading-6 text-[var(--color-ink-soft)]">{profile.mission}</p>
              <ul className="mt-5 space-y-3">
                {profile.highlights.map((highlight) => (
                  <li key={highlight} className="rounded-lg bg-[var(--color-card)] px-3 py-2 text-sm text-[var(--color-ink)] transition duration-300 ease-out hover:translate-x-1">
                    {highlight}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-[var(--color-ink-soft)]">{profile.location}</p>
              </aside>
            </Reveal>
          </div>
        </section>

        <section id="about" className="px-6 py-18 md:px-10">
          <Reveal className="mx-auto w-full max-w-6xl rounded-3xl border border-black/8 bg-white p-8 md:p-12">
            <SectionHeading
              eyebrow="About"
              title="Engineering AI That Performs in Production"
              description="I build practical AI systems with measurable outcomes, reliability guardrails, and production readiness from day one."
            />
            <div className="grid gap-6 text-sm leading-7 text-[var(--color-ink-soft)] md:grid-cols-2 md:text-base">
              <p>
                My approach combines strong AI/ML fundamentals with hands-on product engineering. I enjoy solving real problems using
                LLM workflows, retrieval strategies, and robust evaluation loops.
              </p>
              <p>
                I am particularly interested in GenAI, AI safety guardrails, and building systems that are transparent, scalable, and
                useful for both technical and business teams.
              </p>
            </div>
          </Reveal>
        </section>

        <section id="education" className="px-6 py-18 md:px-10">
          <div className="mx-auto w-full max-w-6xl">
            <Reveal>
              <SectionHeading eyebrow="Education" title="Academic Foundation" />
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2">
              {education.map((item, index) => (
                <Reveal key={`${item.school}-${item.degree}`} delayMs={index * 80}>
                  <article className="rounded-2xl border border-black/10 bg-white p-6 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_30px_-24px_rgba(8,20,18,0.65)]">
                  <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-accent)]">{item.duration}</p>
                  <h3 className="mt-2 text-lg font-semibold text-[var(--color-ink)]">{item.degree}</h3>
                  <p className="mt-1 text-sm font-medium text-[var(--color-ink-soft)]">{item.school}</p>
                  <p className="mt-4 text-sm leading-6 text-[var(--color-ink-soft)]">{item.details}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="px-6 py-18 md:px-10">
          <div className="mx-auto w-full max-w-6xl">
            <Reveal>
              <SectionHeading
                eyebrow="Work Experience"
                title="From Ideas to Production Impact"
                description="Experience focused on deploying AI workflows that improve speed, quality, and decision-making."
              />
            </Reveal>
            <div className="space-y-5">
              {experience.map((item, index) => (
                <Reveal key={`${item.company}-${item.role}`} delayMs={index * 90}>
                  <article className="rounded-2xl border border-black/10 bg-white p-6 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_30px_-24px_rgba(8,20,18,0.65)] md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold">{item.role}</h3>
                    <p className="text-sm text-[var(--color-ink-soft)]">{item.duration}</p>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--color-ink-soft)]">{item.company}</p>
                  <ul className="mt-5 space-y-2 text-sm leading-6 text-[var(--color-ink-soft)] md:text-base">
                    {item.impact.map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" aria-hidden />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <li key={tech} className="rounded-full bg-[var(--color-card)] px-3 py-1 text-xs text-[var(--color-ink-soft)]">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-6 py-18 md:px-10">
          <div className="mx-auto w-full max-w-6xl">
            <Reveal>
              <SectionHeading
                eyebrow="Projects"
                title="Selected AI Projects"
                description="A snapshot of practical AI projects focused on RAG, security operations, and NLP applications."
              />
            </Reveal>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => (
                <Reveal key={project.title} delayMs={index * 90}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="px-6 py-18 md:px-10">
          <div className="mx-auto w-full max-w-6xl">
            <Reveal>
              <SectionHeading eyebrow="Certification" title="Credentials and Continuous Learning" />
            </Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {certifications.map((cert, index) => (
                <Reveal key={cert.name} delayMs={index * 80}>
                  <article className="rounded-2xl border border-black/10 bg-white p-6 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_20px_30px_-24px_rgba(8,20,18,0.65)]">
                  <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-accent)]">{cert.year}</p>
                  <h3 className="mt-2 text-lg font-semibold">{cert.name}</h3>
                  <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{cert.issuer}</p>
                  {cert.credentialLink ? (
                    <a
                      href={cert.credentialLink}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-block text-sm font-medium text-[var(--color-accent)]"
                    >
                      Verify Credential
                    </a>
                  ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 pb-16 pt-18 md:px-10">
          <Reveal className="mx-auto w-full max-w-6xl rounded-3xl border border-black/10 bg-[var(--color-card)] p-8 md:p-12">
            <SectionHeading
              eyebrow="Contact"
              title="Let us Build Something Valuable"
              description="Open to AI engineering opportunities, collaboration, and impactful applied AI projects."
            />
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <a href={`mailto:${contact.email}`} className="text-base font-medium text-[var(--color-ink)] md:text-lg">
                {contact.email}
              </a>
              <ul className="flex flex-wrap gap-3">
                {contact.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex rounded-full border border-black/15 bg-white px-4 py-2 text-sm text-[var(--color-ink-soft)] transition duration-300 ease-out hover:-translate-y-0.5 hover:text-[var(--color-ink)]"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-black/8 px-6 py-6 text-center text-xs text-[var(--color-ink-soft)] md:px-10">
        © {new Date().getFullYear()} {profile.name} · AI Engineer Portfolio
      </footer>
    </div>
  );
}
