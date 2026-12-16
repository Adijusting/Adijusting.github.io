import { contact } from "../data/portfolio";
import CopyEmailButton from "./CopyEmailButton";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section">
      <div className="container-site">
        <Reveal>
          <p className="tag tag-amber">{`$ mail -s "hello"`}</p>
          <h2 id="contact-heading" className="mt-3">
            Contact
          </h2>
        </Reveal>
        <Reveal>
          <p className="mt-4 max-w-lg text-[1.125rem] leading-relaxed text-dim">{contact.line}</p>
        </Reveal>
        <Reveal className="mt-7">
          <div className="tiles tiles-3">
            {contact.tiles.map((tile) => (
              <a
                key={tile.label}
                href={tile.href}
                className="tile"
                {...(tile.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="text-[0.85rem] font-bold uppercase tracking-[0.16em] text-dim">
                    {tile.label}
                  </span>
                  <span className="tile-label truncate text-[1rem]">{tile.value}</span>
                </span>
                <span className="tile-leader" aria-hidden="true" />
                <span className="tile-arrow" aria-hidden="true">
                  -&gt;
                </span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-5">
          <div className="flex flex-wrap items-center gap-3">
            <CopyEmailButton />
            <p className="text-[1rem] leading-relaxed text-dim">
              No mail app or signed-in Google session? Copy the address and paste it into
              any mail provider.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
