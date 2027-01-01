import Link from "next/link";
import { STYLES, STYLE_IDS, type StyleId } from "@/lib/styles";

export function StyleSwitcher({ current }: { current: StyleId }) {
  return (
    <nav className="switcher" aria-label="Preview styles">
      <p className="switcher-label">Preview</p>
      <ul className="switcher-tabs">
        {STYLE_IDS.map((id) => {
          const style = STYLES[id];
          const selected = id === current;
          return (
            <li key={id}>
              <Link
                href={`/?style=${id}`}
                className="switcher-tab"
                aria-current={selected ? "page" : undefined}
              >
                <span className="switcher-num">{id}</span>
                {style.short}
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="switcher-direct">
        Direct:{" "}
        {STYLE_IDS.map((id, index) => (
          <span key={id}>
            {index > 0 ? " · " : null}
            <Link href={`/${id}`}>/{id}</Link>
          </span>
        ))}
      </p>
    </nav>
  );
}
