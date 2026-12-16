import { links, hero } from "../data/portfolio";
import Button from "./Button";
import CopyEmailButton from "./CopyEmailButton";
import HeroIllustration from "./HeroIllustration";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="section">
      <div className="container-site grid items-center gap-10 min-[640px]:grid-cols-[1.3fr_1fr] md:gap-12">
        <div>
          <p className="boot-line">
            aditya@portfolio:~$ <span className="text-green">whoami</span>
          </p>
          <p className="hero-tag mt-3">[ ai + ml · robotics · autonomous systems ]</p>
          <h1 id="hero-heading" className="mt-4">
            {hero.h1Line1}
            <br />
            <span className="text-green">{hero.h1Line2}</span>
            <span className="visually-hidden"> Deshpande</span>
          </h1>
          <p className="mt-5 max-w-md text-[1.125rem] leading-relaxed text-dim">
            I&apos;m a Robotics and AI student at TIET building{" "}
            <a href="#projects" className="u-link">
              RAG systems
            </a>{" "}
            and applied ML pipelines.
          </p>
          <p className="mt-3 text-[1.0625rem] font-bold text-cyan">
            Seeking AI/ML internships · Graduating 2027 · Based in Patiala, India
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Button href="#projects" variant="primary">
              View projects
            </Button>
            <Button href="#resumes">Resume</Button>
            <Button href={links.github} external>
              GitHub
              <span className="visually-hidden"> (opens in a new tab)</span>
            </Button>
            <Button href={links.linkedin} external>
              LinkedIn
              <span className="visually-hidden"> (opens in a new tab)</span>
            </Button>
            <Button href={links.emailCompose} external>
              Mail
              <span className="visually-hidden"> (opens a Gmail compose window in a new tab)</span>
            </Button>
            <CopyEmailButton />
          </div>
        </div>
        <div className="order-first flex justify-center min-[640px]:order-none min-[640px]:block lg:justify-self-end">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
