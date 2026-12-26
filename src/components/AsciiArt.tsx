import type { Project } from "../data/portfolio";

/** Monospace ASCII artwork. All pieces are plain ASCII so they align in any terminal font. */

const heroArt = String.raw`
   +--------------------------+
   |  aditya@portfolio: ~     |
   +--------------------------+
   |  $ whoami                |
   |  robotics + ai student   |
   |                          |
   |     o---o                |
   |    /     \               |
   |   o       o--o           |
   |    \     /               |
   |     o---o                |
   |                          |
   |  $ _                     |
   +--------------------------+
`;

const banners: Record<Project["banner"], string> = {
  documents: String.raw`
    .--------.    .--------.
   /        /|   /        /|
  /________/ |  /________/ |
  |  PDF   | |  |  PDF   | |
  |  ===   | /  |  ===   | /
  |________|/   |________|/
        \          /
         \        /
      [ Qdrant ] --> [ answer ]
`,
  terrain: String.raw`
           /\         /\
      /\  /  \   /\  /  \      /\
     /  \/    \ /  \/    \____/  \
    /____________________________  \
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
`,
  network: String.raw`
    o           o           o
     \         / \         /
      o-------o---o-------o
     /         \ /         \
    o           o           o
         [ input -> output ]
`,
  query: String.raw`
    +----------+   +----------+
    |  table   |   |  schema  |
    +----------+   +----------+
          \             /
           \           /
          [ Qwen2.5 1.5B ]
                  |
        SELECT ... FROM ... ;
`,
  survey: String.raw`
   +-----------+   +-----------+
   |  ####     |   |  ######   |
   |  survey   |   | responses |
   +-----------+   +-----------+
          \             /
           \           /
        [ segments ] --> [ retain ]
`,
};

export function HeroAscii() {
  return (
    <pre className="ascii-art ascii-art-hero" aria-hidden="true" role="presentation">
      {heroArt}
    </pre>
  );
}

export function BannerAscii({ banner }: { banner: Project["banner"] }) {
  return (
    <div className="ascii-banner" aria-hidden="true">
      <pre className="ascii-art">{banners[banner]}</pre>
    </div>
  );
}
