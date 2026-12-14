"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

export default function ConsentWidgets() {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const read = () => {
      try {
        setAccepted(localStorage.getItem("habitat-cookies") === "aceptadas");
      } catch {
        setAccepted(false);
      }
    };
    read();
    window.addEventListener("habitat-cookies", read);
    return () => window.removeEventListener("habitat-cookies", read);
  }, []);

  if (!accepted) return null;

  return (
    <>
      <div
        dangerouslySetInnerHTML={{
          __html:
            '<elevenlabs-convai agent-id="agent_0801m7j75b5zfc8thw4n8smzpp30"></elevenlabs-convai>',
        }}
      />
      <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed" strategy="afterInteractive" />
    </>
  );
}
