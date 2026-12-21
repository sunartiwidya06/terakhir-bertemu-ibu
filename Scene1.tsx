
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30, 90], [0, 1, 1], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [35, 65], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #101827 0%, #49372f 55%, #bd9470 100%)",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Georgia, serif",
        color: "#fff1d6",
        opacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "15%",
          fontSize: 22,
          letterSpacing: 8,
          color: "#e7c99b",
        }}
      >
        HARI IBU
      </div>

      <div
        style={{
          textAlign: "center",
          padding: 40,
          opacity: titleOpacity,
        }}
      >
        <div style={{ fontSize: 64, lineHeight: 1.3 }}>
          TERAKHIR
          <br />
          BERTEMU IBU
        </div>

        <div
          style={{
            marginTop: 35,
            fontSize: 25,
            fontStyle: "italic",
            color: "#f3d9b5",
          }}
        >
          Sebuah kisah tentang cinta
          <br />
          yang tak pernah berakhir.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "12%",
          fontSize: 20,
          letterSpacing: 3,
          color: "#f4dfc5",
        }}
      >
        22 DESEMBER 2026
      </div>
    </AbsoluteFill>
  );
};
