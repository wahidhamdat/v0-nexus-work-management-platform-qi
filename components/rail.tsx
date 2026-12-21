import { site } from "@/lib/content/site"

/** The fixed section index. Decorative on narrow screens, so it is hidden from
 *  assistive technology — every link in it also exists in the nav or the page. */
export function Rail() {
  return (
    <nav className="rail" aria-hidden="true">
      <ol>
        {site.rail.map((entry) => (
          <li key={entry.id}>
            <a href={`#${entry.id}`} data-rail={entry.id} tabIndex={-1}>
              {entry.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
