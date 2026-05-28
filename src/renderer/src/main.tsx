import "./assets/main.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { I18nProvider } from "./components/I18nProvider";
import { initAnalytics } from "./utils/analytics";

// Initialize analytics (privacy-first, only if user consented and key is configured)
initAnalytics();

if (typeof window.hermesAPI === "undefined") {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          width: "100vw",
          backgroundColor: "#171717",
          color: "#ececec",
          fontFamily: "'Google Sans', system-ui, sans-serif",
          textAlign: "center",
          padding: "20px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            maxWidth: "480px",
            padding: "40px",
            borderRadius: "16px",
            backgroundColor: "#212121",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              backgroundColor: "rgba(239, 68, 68, 0.1)",
              border: "1px solid rgba(239, 68, 68, 0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "24px",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>

          <h1
            style={{
              fontSize: "22px",
              fontWeight: 500,
              margin: "0 0 12px 0",
              color: "#ffffff",
            }}
          >
            Desktop Integration API Not Found
          </h1>

          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.6",
              color: "#b4b4b4",
              margin: "0 0 24px 0",
            }}
          >
            This application is designed to run inside the{" "}
            <strong>ACGS Agent</strong> container. It cannot be accessed
            directly via a standard web browser as it requires Electron-level
            system access.
          </p>

          <div
            style={{
              width: "100%",
              textAlign: "left",
              backgroundColor: "#171717",
              padding: "16px",
              borderRadius: "8px",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              fontSize: "13px",
              lineHeight: "1.5",
            }}
          >
            <span style={{ fontWeight: 600, color: "#006acd" }}>
              How to launch:
            </span>
            <ul style={{ margin: "8px 0 0 0", paddingLeft: "20px" }}>
              <li style={{ marginBottom: "6px" }}>Close this browser tab.</li>
              <li style={{ marginBottom: "6px" }}>
                Run the companion app from your terminal inside the
                hermes-desktop directory:
              </li>
              <code
                style={{
                  display: "block",
                  backgroundColor: "#2a2a2a",
                  padding: "6px 10px",
                  borderRadius: "4px",
                  fontFamily: "monospace",
                  color: "#ef4444",
                  marginTop: "4px",
                  wordBreak: "break-all",
                }}
              >
                npm run dev -- -- --no-sandbox
              </code>
            </ul>
          </div>
        </div>
      </div>
    </StrictMode>,
  );
} else {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <I18nProvider>
        <App />
      </I18nProvider>
    </StrictMode>,
  );
}
