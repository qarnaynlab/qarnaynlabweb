import Link from "next/link";

/** Living Valley hero. The canvas is drawn by <LivingValley/>; the SVG valley is the fallback without canvas. */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-h">
      <canvas className="hero-canvas" aria-hidden="true" />
      <svg className="hero-land" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g className="ly" data-depth=".06">
          <g className="rise">
            <path d="M-60 360C180 300 300 330 420 300S660 250 780 290S1020 330 1140 280S1340 250 1500 290V700H-60Z" fill="#E3D8C8" />
          </g>
        </g>
        <g className="ly" data-depth=".06">
          <g className="landdot">
            <g className="drift">
              <circle className="halo" cx="770" cy="282" r="16" fill="none" stroke="#1E8C8A" strokeWidth="2" />
              <circle cx="770" cy="282" r="14" fill="#1E8C8A" />
            </g>
          </g>
        </g>
        <g className="ly" data-depth=".12">
          <g className="rise r2">
            <path d="M-60 410C160 370 260 400 380 380S600 340 720 380S960 420 1100 370S1320 350 1500 390V700H-60Z" fill="#D2C3AE" />
          </g>
        </g>
        <g className="ly" data-depth=".2">
          <g className="rise r3">
            <path d="M-60 470C140 440 300 470 420 450S640 420 760 460S1000 480 1140 450S1340 430 1500 460V700H-60Z" fill="#AE9A80" />
          </g>
        </g>
        <g className="ly" data-depth=".3">
          <g className="rise r4">
            <path d="M-60 540C220 515 420 560 600 548S880 520 1040 555S1300 575 1500 545V700H-60Z" fill="#4A4138" />
            <path d="M758 462C770 474 748 492 716 506S640 538 668 566S772 606 744 640H858C884 604 812 580 782 556S826 510 800 492S772 472 766 462Z" fill="#1E8C8A" />
            <path className="flow" d="M764 466C770 480 740 496 712 510S650 540 676 566S764 604 760 640" fill="none" stroke="#5FCFC9" strokeWidth="3" strokeLinecap="round" />
            <path className="flow f2" d="M772 470C780 486 760 500 736 514S690 546 716 570S798 606 800 640" fill="none" stroke="#9FE3DE" strokeWidth="2" strokeLinecap="round" />
            <path className="flow f3" d="M768 474C774 490 752 504 726 518S668 548 696 572S782 608 780 640" fill="none" stroke="#5FCFC9" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </g>
        <g className="ly" data-depth=".4">
          <g className="rise r5">
            <path d="M-60 600C300 585 600 612 900 598S1300 588 1500 600V700H-60Z" fill="#1E1A16" />
          </g>
        </g>
      </svg>
      <div className="wrap hero-top">
        <span className="eyebrow" style={{ color: "var(--muted)" }}>
          Research &amp; development lab · Osogbo, Nigeria
        </span>
        <h1 className="h1" id="hero-h">
          <span className="ln">
            <span className="li">From the means</span>
          </span>
          <span className="ln">
            <span className="li">to the proof.</span>
          </span>
        </h1>
        <p className="lede">We find real problems in Nigeria and Africa and build working, tested proof that they can be solved.</p>
        <div className="hero-ctas">
          <Link className="btn btn-ink" href="/#work" data-to="work">
            See the work
          </Link>
          <Link className="btn btn-line" href="/#method" data-to="method">
            How we work
          </Link>
          <span className="tag-sabab">
            Sabab <b>→</b> <span lang="yo">Ẹ̀rí</span>
          </span>
        </div>
      </div>
    </section>
  );
}
