import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#1c2118",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 2,
          borderRadius: 8,
          paddingBottom: 5,
        }}
      >
        <div style={{ width: 4, height: 8, background: "#d6ff4a", borderRadius: 1, display: "flex" }} />
        <div style={{ width: 4, height: 12, background: "#d6ff4a", borderRadius: 1, display: "flex" }} />
        <div style={{ width: 4, height: 16, background: "#d6ff4a", borderRadius: 1, display: "flex" }} />
        <div style={{ width: 4, height: 20, background: "#d6ff4a", borderRadius: 1, display: "flex" }} />
      </div>
    ),
    size,
  );
}
