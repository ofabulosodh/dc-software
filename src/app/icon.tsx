import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#050608",
        color: "#ffffff",
        border: "2px solid #1A2130",
        fontSize: 24,
        fontWeight: 700,
        letterSpacing: "-2px",
      }}
    >
      <span style={{ color: "#3ABEFF" }}>D</span>
      <span style={{ color: "#7A5CFF", marginLeft: -2 }}>C</span>
    </div>,
    size,
  );
}
