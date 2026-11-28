import { ImageResponse } from "next/og";
import { Q_PATH } from "./_site/components/icons";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone and iPad: the Split Q on clay, opaque as iOS expects. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#F4EEE4" }}>
        <svg width="132" height="132" viewBox="0 0 256 256">
          <path d={Q_PATH} fill="#1E1A16" />
          <circle cx="200.85" cy="200.85" r="26" fill="#1E8C8A" />
        </svg>
      </div>
    ),
    size,
  );
}
