import { education, certifications, windowTitles } from "../data/portfolio";
import Window from "./Window";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="section section-alt">
      <div className="container-site">
        <Reveal>
          <p className="tag">{`$ cat academics.log`}</p>
          <h2 id="education-heading" className="mt-3">Education &amp; Certifications</h2>
        </Reveal>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <Reveal>
            <Window title={education.title}>
              <h3 className="text-[1.1875rem] font-bold leading-snug">{education.school}</h3>
              <p className="mt-1 text-[1.125rem] font-bold">{education.location}</p>
              <p className="mt-2 text-[1.125rem]">{education.degree}</p>
              <p className="mt-0.5 text-[1rem] font-bold">{education.period}</p>
              <p className="mt-1 text-[1.125rem]">
                CGPA: <span className="hl hl-amber">{education.cgpa}</span>
              </p>
            </Window>
          </Reveal>
          <Reveal>
            <Window title={windowTitles.certifications}>
              <ul className="space-y-4">
                {certifications.map((cert) => (
                  <li key={cert.name}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[1.0625rem] font-bold leading-snug">{cert.name}</h3>
                      {cert.year && <span className="chip">{cert.year}</span>}
                    </div>
                    <p className="mt-0.5 text-[1.125rem] font-bold">{cert.issuer}</p>
                    {cert.detail && <p className="mt-1 text-[1.125rem]">{cert.detail}</p>}
                  </li>
                ))}
              </ul>
            </Window>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
