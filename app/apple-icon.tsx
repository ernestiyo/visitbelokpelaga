import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#081910",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 64 64">
          <polygon points="9,45 24,19 39,45" fill="#fad75a" fillOpacity={0.55} />
          <polygon points="27,45 43,13 59,45" fill="#fad75a" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
