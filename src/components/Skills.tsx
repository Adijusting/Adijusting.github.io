import { skillRows, windowTitles } from "../data/portfolio";
import Window from "./Window";
import Chip from "./Chip";
import Reveal from "./Reveal";

/** Category names cycle through the accent colours so rows are easy to tell apart. */
const categoryColors = ["text-green", "text-cyan", "text-yellow", "text-pink"];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section">
      <div className="container-site">
        <Reveal>
          <p className="tag tag-cyan">{`$ cat stack.txt`}</p>
          <h2 id="skills-heading" className="mt-3">Skills</h2>
        </Reveal>
        <Reveal className="mt-8">
          <Window title={windowTitles.skills} bodyClassName="!p-0">
            <ul>
              {skillRows.map((row, i) => (
                <li
                  key={row.category}
                  className="border-b border-line px-5 py-3.5 last:border-b-0 md:flex md:items-start md:gap-6 md:px-6"
                >
                  <div className={`font-bold ${categoryColors[i % categoryColors.length]} md:w-40 md:shrink-0 md:pt-0.5`}>
                    {row.category}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5 md:mt-0 md:flex-1">
                    {row.items.map((item) => (
                      <Chip key={item}>{item}</Chip>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Window>
        </Reveal>
      </div>
    </section>
  );
}
