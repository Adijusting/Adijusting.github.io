import { quickLinks } from "../data/portfolio";

export default function QuickLinks() {
  return (
    <div className="container-site py-12 md:py-16">
      <p className="tag">{`$ cd ~/`}</p>
      <h2 className="mt-3">Quick links</h2>
      <div className="tiles tiles-4 mt-6">
        {quickLinks.map((tile) => (
          <a key={tile.label} href={`#${tile.id}`} className="tile">
            <span className="tile-label">{tile.label}</span>
            <span className="tile-leader" aria-hidden="true" />
            <span className="tile-arrow" aria-hidden="true">
              -&gt;
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
