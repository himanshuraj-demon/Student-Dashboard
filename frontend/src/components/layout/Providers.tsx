"use client";

import { type ReactNode } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "../../context/AuthProvider";
import ThemeProvider from "../../context/ThemeContext";

const GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
  "885526376921-cv7sdpvjk6qmpsalcb0idpihh1lr8.apps.googleusercontent.com";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AuthProvider>
        <ThemeProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "12px",
                fontSize: "13px",
              },
            }}
          />
          {children}
        </ThemeProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}
