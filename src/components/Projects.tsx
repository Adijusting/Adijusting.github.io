import { projects } from "../data/portfolio";
import Window from "./Window";
import Button from "./Button";
import Chip from "./Chip";
import ProjectBanner from "./ProjectBanner";
import Reveal from "./Reveal";
import Highlight from "./Highlight";

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section section-alt">
      <div className="container-site">
        <Reveal>
          <p className="tag">{`$ ls -l ./projects`}</p>
          <h2 id="projects-heading" className="mt-3">
            Projects
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10">
          {featured.map((p) => (
            <Reveal key={p.slug}>
              <Window title={p.title} bodyClassName="!p-0" titleAs="h3">
                <ProjectBanner banner={p.banner} />
                <div className="px-5 py-5 md:px-8 md:py-7">
                  {p.stat && (
                    <p className="featured-stat">
                      <Highlight text={p.stat} />
                    </p>
                  )}
                  <ul className="sq-list mt-5 space-y-2.5 text-[1.125rem] leading-relaxed md:text-[1.1875rem]">
                    {p.bullets.map((b, i) => (
                      <li key={i}>
                        <Highlight text={b} />
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.tags.map((t, i) => (
                      <Chip key={i}>{t}</Chip>
                    ))}
                  </div>
                  {(p.repoUrl || p.demoUrl) && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {p.repoUrl && (
                        <Button href={p.repoUrl} external>
                          Source
                        </Button>
                      )}
                      {p.demoUrl && (
                        <Button href={p.demoUrl} external>
                          Live demo
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </Window>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 md:mt-20">
          <p className="tag tag-cyan">{`$ ls ./other`}</p>
          <h3 id="other-work-heading" className="mt-3 text-[1.375rem] md:text-[1.55rem]">
            Other work
          </h3>
          <ul className="other-list mt-5" aria-labelledby="other-work-heading">
            {other.map((p) => (
              <li key={p.slug} className="other-item">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <h4 className="other-title">{p.title}</h4>
                  {p.repoUrl && (
                    <Button href={p.repoUrl} external>
                      Source
                    </Button>
                  )}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {p.tags.map((t, i) => (
                    <Chip key={i}>{t}</Chip>
                  ))}
                </div>
                <ul className="sq-list mt-2.5 space-y-1.5 text-[1.0625rem] leading-relaxed">
                  {p.bullets.map((b, i) => (
                    <li key={i}>
                      <Highlight text={b} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
