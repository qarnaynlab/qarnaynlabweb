import Link from "next/link";
import { ExternalLink } from "../components/icons";
import type { Chapter } from "../data";

/** "From research to Ẹ̀rí": the method as a scroll story (sticky step list, one chapter per step). */
export function MethodStory({ chapters, project, id }: { chapters: Chapter[]; project: string; id: string }) {
  return (
    <section className="sec" aria-labelledby={id}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Where it is on our method</span>
          <h2 className="h2" id={id}>
            From research to Ẹ̀rí.
          </h2>
          <p className="lede">How {project} went through each step of our method, and where it is now.</p>
        </div>
        <div className="story">
          <div className="story-nav">
            <div className="story-rail" aria-hidden="true">
              <i />
            </div>
            <ol id="story-nav" aria-label="Steps">
              {chapters.map((c, i) => (
                <li key={c.k} className={[c.next ? "nx" : "", i === 0 ? "on" : ""].filter(Boolean).join(" ") || undefined} data-c={i}>
                  <button type="button" aria-controls={`chap-${i}`}>
                    <span className="cn" aria-hidden="true">
                      {c.next ? "→" : c.k}
                    </span>
                    <span className="ct">{c.title}</span>
                    <small>{c.status}</small>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="story-body" id="story-body">
            {chapters.map((c, i) => (
              <article key={c.k} id={`chap-${i}`} className={["chap", c.next ? "nx" : "", i === 0 ? "on" : ""].filter(Boolean).join(" ")} data-c={i} aria-labelledby={`chap-h-${i}`}>
                <span className="chap-k">
                  {c.k} · {c.title}
                  <em>{c.status}</em>
                </span>
                <h3 id={`chap-h-${i}`}>{c.heading}</h3>
                <p>{c.body}</p>
                <ul>
                  {c.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
                {c.link &&
                  (c.link.external ? (
                    <ExternalLink className="src" href={c.link.href}>
                      {c.link.label}
                    </ExternalLink>
                  ) : (
                    <Link className="src" href={c.link.href}>
                      {c.link.label}
                    </Link>
                  ))}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

