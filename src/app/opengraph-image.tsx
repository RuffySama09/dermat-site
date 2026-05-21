import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const runtime = "edge";
export const alt = "Dr. Shankar Datturao Desai";
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background:
            "linear-gradient(135deg, #fbfaf6 0%, #f7f2e9 44%, #dfbba8 100%)",
          color: "#191817",
          padding: 70,
          position: "relative",
          fontFamily: "Georgia"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 34,
            border: "1px solid rgba(25,24,23,0.14)"
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 8,
              textTransform: "uppercase",
              color: "#365f50",
              fontFamily: "Arial"
            }}
          >
            Consultant Dermatologist
          </div>
          <div
            style={{
              marginTop: 70,
              fontSize: 92,
              lineHeight: 0.94,
              maxWidth: 850
            }}
          >
            {siteConfig.doctor.name}
          </div>
          <div
            style={{
              marginTop: 46,
              fontSize: 30,
              color: "rgba(25,24,23,0.68)",
              fontFamily: "Arial"
            }}
          >
            42 Years of Trusted Dermatology. Malleshwaram, Bangalore.
          </div>
        </div>
      </div>
    ),
    size
  );
}
