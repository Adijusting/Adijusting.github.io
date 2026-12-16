import type { ReactNode } from "react";

/** Black frame + paper sheet that hosts the menubar, the scrolling sections and the footer. */
export default function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="page">
      {children}
    </div>
  );
}
