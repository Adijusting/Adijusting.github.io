import { leadership } from "../data/portfolio";
import Reveal from "./Reveal";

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
              <li
                key={role.short}
                className="border-b border-line py-4 md:flex md:items-baseline md:justify-between md:gap-6"
              >
                <p className="text-[1.125rem] leading-snug">
                  <span className="font-bold text-green">{role.title}</span>
                  <span aria-hidden="true" className="text-dim">
                    {" · "}
                  </span>
                  <span className="font-bold">{role.org}</span>
                </p>
                <p className="mt-1 shrink-0 text-[1rem] font-bold text-yellow md:mt-0 md:text-right">
                  {role.period}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
