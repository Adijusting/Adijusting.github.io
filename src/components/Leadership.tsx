import { leadership, volunteering } from "../data/portfolio";
import Window from "./Window";
import Reveal from "./Reveal";
import Highlight from "./Highlight";

export default function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="section">
      <div className="container-site">
        <Reveal>
          <p className="tag tag-pink">{`$ whoami --roles`}</p>
          <h2 id="leadership-heading" className="mt-3">Leadership</h2>
        </Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-x-16">
          {leadership.map((role) => (
            <Reveal key={role.short}>
              <Window title={role.short}>
                <h3 className="text-[1.1875rem] font-bold leading-snug">{role.title}</h3>
                <p className="mt-1 text-[1.125rem] font-bold">{role.org}</p>
                <p className="mt-0.5 text-[1rem] font-bold">{role.period}</p>
                <ul className="sq-list mt-3 space-y-2 text-[1.125rem]">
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

        <Reveal className="mt-16 lg:mt-14">
          <p className="tag tag-pink">{`$ ls ./community`}</p>
          <h3 id="volunteering-heading" className="mt-3 text-[1.375rem] font-bold leading-snug">
            Volunteering
          </h3>
        </Reveal>
        <div className="mt-5 grid gap-8 md:grid-cols-3">
          {volunteering.map((v) => (
            <Reveal key={v.short}>
              <Window title={v.short} bodyClassName="!p-0">
                <div className="px-5 py-4">
                  <p className="text-[1.375rem] md:text-[1.5rem] leading-relaxed">{v.title}</p>
                  <p className="mt-0.5 text-[1rem] font-bold">{v.period}</p>
                  <p className="mt-3 text-[1.125rem] leading-relaxed">{v.detail}</p>
                </div>
              </Window>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
