import { leadership } from "../data/portfolio";
import Reveal from "./Reveal";
import Highlight from "./Highlight";

export default function Leadership() {
  return (
    <section id="leadership" aria-labelledby="leadership-heading" className="section">
      <div className="container-site">
        <Reveal>
          <p className="tag tag-pink">{`$ whoami --roles`}</p>
          <h2 id="leadership-heading" className="mt-3">
            Leadership
          </h2>
        </Reveal>
        <Reveal className="mt-8">
          <ul className="border-t border-line">
            {leadership.map((role) => (
              <li key={role.short} className="border-b border-line py-3 md:py-4">
                <div className="flex items-baseline justify-between gap-3 md:gap-6">
                  <p className="min-w-0 text-[1rem] leading-snug md:text-[1.125rem]">
                    <span className="font-bold text-green">{role.title}</span>
                    <span className="hidden md:inline">
                      <span aria-hidden="true" className="text-dim">
                        {" · "}
                      </span>
                      <span className="font-bold">{role.org}</span>
                    </span>
                  </p>
                  <p className="shrink-0 whitespace-nowrap text-[0.95rem] font-bold text-yellow md:text-[1rem] md:text-right">
                    {role.period}
                  </p>
                </div>
                <p className="mt-0.5 text-[0.95rem] font-bold leading-snug md:hidden">{role.org}</p>
                <p className="mt-1 text-[0.95rem] leading-snug md:mt-1.5 md:text-[1.0625rem] md:leading-relaxed">
                  <span aria-hidden="true" className="mr-1 font-bold text-green">
                    &gt;
                  </span>
                  <Highlight text={role.summary} />
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
