import { resumes } from "../data/portfolio";

export default function Resumes() {
  return (
    <div className="container-site section">
      <p className="tag">{`$ ls ./resumes`}</p>
      <h2 className="mt-3">Resume</h2>
      <p className="mt-3 max-w-lg text-[1.125rem] leading-relaxed">
        My AI/ML resume — opens in a new tab.
      </p>
      <div className="mt-6 max-w-xl">
        {resumes.map((resume) => (
          <a
            key={resume.href}
            href={resume.href}
            target="_blank"
            rel="noopener noreferrer"
            className="tile tile-stack"
          >
            <span className="flex items-baseline gap-2">
              <span className="tile-label">{resume.label}</span>
              <span className="tile-leader" aria-hidden="true" />
              <span className="tile-arrow" aria-hidden="true">
                -&gt;
              </span>
            </span>
            <span className="text-[0.95rem] font-normal text-dim">
              [{resume.kind}] {resume.note}
            </span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </div>
  );
}
