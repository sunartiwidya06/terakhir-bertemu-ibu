
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30, 90], [0, 1, 1], {
    extrapolateRight: "clamp",
  });

  const messageOpacity = interpolate(frame, [25, 65], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #17252a 0%, #53665b 55%, #c2a77e 100%)",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Georgia, serif",
        color: "#fff4df",
        opacity,
        textAlign: "center",
        padding: 35,
      }}
    >
      <div
        style={{
          fontSize: 25,
          letterSpacing: 7,
          color: "#f3d8a8",
          marginBottom: 55,
        }}
      >
        UNTUK IBU TERCINTA
      </div>

      <div style={{ opacity: messageOpacity }}>
        <div
          style={{
            fontSize: 58,
            lineHeight: 1.4,
            fontWeight: "bold",
          }}
        >
          IBU,
          <br />
          TERIMA KASIH
        </div>

        <div
          style={{
            fontSize: 27,
            lineHeight: 1.8,
            marginTop: 45,
            color: "#f8e5c8",
          }}
        >
          Maaf untuk setiap kata
          <br />
          yang belum sempat terucap.
          <br />
          Doaku akan selalu menyertaimu.
          <br />
          Kasihmu tak akan pernah tergantikan.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "13%",
          fontSize: 25,
          letterSpacing: 3,
          color: "#f8dba9",
        }}
      >
        SELAMAT HARI IBU
        <div style={{ fontSize: 19, marginTop: 15 }}>
          22 DESEMBER 2026
        </div>
      </div>
    </AbsoluteFill>
  );
};
