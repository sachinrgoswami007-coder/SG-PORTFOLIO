"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Fallback client redirect if iframe isn't desired
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      window.location.replace("/portfolio.html");
    }
  }, []);

  return (
    <main style={{ width: "100%", height: "100dvh", margin: 0, padding: 0, overflow: "hidden", background: "#0D1117" }}>
      <iframe
        src="/portfolio.html"
        title="Sachin Rajendra Goswami Portfolio"
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          margin: 0,
          padding: 0,
          overflow: "hidden"
        }}
      />
    </main>
  );
}
