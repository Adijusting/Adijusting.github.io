import { experiences } from "../data/portfolio";
import Window from "./Window";
import Reveal from "./Reveal";
import Highlight from "./Highlight";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="section section-alt">
      <div className="container-site">
        <Reveal>
          <p className="tag tag-amber">{`$ cat work.log`}</p>
          <h2 id="experience-heading" className="mt-3">Experience</h2>
        </Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {experiences.map((role) => (
            <Reveal key={`${role.title}-${role.org}`}>
              <Window title={`${role.title} · ${role.org}`}>
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-[1.125rem] font-bold text-yellow">{role.mode}</span>
                  <span aria-hidden="true" className="font-bold text-dim">·</span>
                  <span className="text-[1.125rem] font-bold text-yellow">{role.period}</span>
                </div>
                <ul className="sq-list mt-4 space-y-2 text-[1.125rem]">
                  {role.bullets.map((b, i) => (
                    <li key={i}>
                      <Highlight text={b} />
                    </li>
                  ))}
                </ul>
              </Window>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
