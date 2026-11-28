import { SplitQ } from "./icons";

export function SiteFooter() {
  return (
    <footer className="ftr" data-dark>
      <div className="wrap">
        <span className="brand">
          <SplitQ ink="#F4EEE4" dot="#5FCFC9" style={{ width: 24, height: 24 }} />
          <span>Qarnayn Lab</span>
          <span style={{ font: "400 14px var(--sans)", color: "var(--mutedDark)" }}>Sabab → Ẹ̀rí</span>
        </span>
        <p>Research and development across health, AI, education and agriculture. Every project here shows its honest status.</p>
      </div>
      <div className="wordmark" id="wordmark" aria-hidden="true">
        Qarnayn<span>.</span>
      </div>
    </footer>
  );
}
