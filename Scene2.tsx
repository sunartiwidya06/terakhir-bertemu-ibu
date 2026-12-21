
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 25, 80], [0, 1, 1], {
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(frame, [20, 55], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #30251f 0%, #74513e 55%, #c49b75 100%)",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Georgia, serif",
        color: "#fff1dc",
        opacity,
      }}
    >
      <div
        style={{
          fontSize: 26,
          letterSpacing: 5,
          color: "#f3d5a9",
          marginBottom: 55,
        }}
      >
        KENANGAN BERSAMA IBU
      </div>

      <div
        style={{
          textAlign: "center",
          padding: 40,
          opacity: textOpacity,
        }}
      >
        <div style={{ fontSize: 48, lineHeight: 1.5 }}>
          Dulu, tangan Ibu
          <br />
          selalu menggenggamku.
        </div>

        <div
          style={{
            marginTop: 45,
            fontSize: 28,
            lineHeight: 1.7,
            color: "#f8dfbd",
          }}
        >
          Nasihatnya sederhana,
          <br />
          kasih sayangnya luar biasa.
          <br />
          Setiap pelukannya menjadi
          <br />
          kenangan yang berharga.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "12%",
          fontSize: 23,
          fontStyle: "italic",
          color: "#f5d9b5",
        }}
      >
        Cinta Ibu selalu hidup dalam kenangan.
      </div>
    </AbsoluteFill>
  );
};
