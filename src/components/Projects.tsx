import { projects } from "../data/portfolio";
import Window from "./Window";
import Button from "./Button";
import Chip from "./Chip";
import ProjectBanner from "./ProjectBanner";
import Reveal from "./Reveal";
import Highlight from "./Highlight";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section section-alt">
      <div className="container-site">
        <Reveal>
          <p className="tag">{`$ ls -l ./projects`}</p>
          <h2 id="projects-heading" className="mt-3">Projects</h2>
        </Reveal>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <Reveal key={p.slug}>
              <Window title={p.title} bodyClassName="!p-0" titleAs="h3">
                <ProjectBanner banner={p.banner} />
                <div className="px-5 py-4">
                  <ul className="sq-list space-y-2 text-[1.125rem]">
                    {p.bullets.map((b, i) => (
                      <li key={i}>
                        <Highlight text={b} />
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t, i) => (
                      <Chip key={i}>{t}</Chip>
                    ))}
                  </div>
                  {(p.repoUrl || p.demoUrl) && (
                    <div className="mt-4 flex flex-wrap gap-3">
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
      </div>
    </section>
  );
}
