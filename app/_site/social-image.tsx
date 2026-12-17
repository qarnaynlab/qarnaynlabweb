import { ImageResponse } from "next/og";
import { Q_PATH } from "./components/icons";

export const socialImageSize = { width: 1200, height: 630 };
export const homeImageAlt = "Qarnayn Lab: from the means to the proof. Sabab → Ẹ̀rí. Health · AI · Education · Agriculture.";
export const svImageAlt = "SmartVerify by Qarnayn Lab: check a medicine against the person taking it.";

export const hvImageAlt = "HarvestValue by Qarnayn Lab: store, decide, sell for vegetable farmers in Osun State.";

const splitQ = (ink: string, dot: string, size: number) => (
  <svg width={size} height={size} viewBox="0 0 256 256">
    <path d={Q_PATH} fill={ink} />
    <circle cx="200.85" cy="200.85" r="26" fill={dot} />
  </svg>
);

/** The 1200×630 card shown when the home page is shared. */
export function homeSocialImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#F4EEE4", padding: "64px 72px", color: "#1E1A16" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {splitQ("#1E1A16", "#1E8C8A", 64)}
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800, letterSpacing: -1.5 }}>
            Qarnayn<span style={{ color: "#62594F", fontWeight: 500 }}>&nbsp;Lab</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 800, lineHeight: 0.98, letterSpacing: -4.5 }}>
          <div style={{ display: "flex" }}>From the means</div>
          <div style={{ display: "flex" }}>
            to the proof<span style={{ color: "#1E8C8A" }}>.</span>
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#4A4138" }}>Research &amp; development lab · Osogbo, Nigeria · Health · AI · Education · Agriculture</div>
      </div>
    ),
    socialImageSize,
  );
}

/** The card shown when the SmartVerify page is shared. */
export function svSocialImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#41533A", padding: "64px 72px", color: "#FFFFFF" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 700 }}>
          {splitQ("#F4EEE4", "#5FCFC9", 52)}
          Qarnayn Lab · SmartVerify
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 800, lineHeight: 1, letterSpacing: -3.5 }}>
          <div style={{ display: "flex" }}>Check a medicine against</div>
          <div style={{ display: "flex" }}>the person taking it.</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#E6ECDD" }}>Prototype built and tested. App launch in progress.</div>
      </div>
    ),
    socialImageSize,
  );
}

/** The card shown when the HarvestValue page is shared. */
export function hvSocialImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#2A6B3F", padding: "64px 72px", color: "#FFFFFF" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 700 }}>
          {splitQ("#F4EEE4", "#5FCFC9", 52)}
          Qarnayn Lab · HarvestValue
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 1, letterSpacing: -3.5 }}>
          <div style={{ display: "flex" }}>Store. Decide. Sell.</div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 600, letterSpacing: -1, marginTop: 24 }}>For vegetable farmers in Osun State.</div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#DDEBDF" }}>Working prototype. Pilot proposed in Osogbo.</div>
      </div>
    ),
    socialImageSize,
  );
}
