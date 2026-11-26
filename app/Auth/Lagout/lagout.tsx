"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useSyncExternalStore } from "react";

const subscribeAuth = (callback: () => void) => {
  window.addEventListener("auth-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("auth-change", callback);
    window.removeEventListener("storage", callback);
  };
};

const getTokenSnapshot = () => localStorage.getItem("token");
const getServerSnapshot = () => null;

const Lagout = () => {
  const router = useRouter();
  const token = useSyncExternalStore(subscribeAuth, getTokenSnapshot, getServerSnapshot);

  const HandleLagout = () => {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("auth-change"));
    router.push("/Auth/Login");
  };

  return (
    <div>
      {token ? (
        <button
          onClick={HandleLagout}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#94a3b8",
            padding: "9px 20px",
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 700,
            fontFamily: "inherit",
            letterSpacing: "0.03em",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.background = "rgba(239,68,68,0.1)";
            el.style.borderColor = "rgba(239,68,68,0.3)";
            el.style.color = "#fca5a5";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.background = "rgba(255,255,255,0.05)";
            el.style.borderColor = "rgba(255,255,255,0.1)";
            el.style.color = "#94a3b8";
          }}
        >
          <span style={{ fontSize: 11, opacity: 0.6 }}>⏻</span>
          Logout
        </button>
      ) : (
        <Link
          href="/Auth/Login"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
            color: "#fff",
            padding: "9px 22px",
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.03em",
            textDecoration: "none",
            transition: "all 0.25s",
            boxShadow: "0 4px 16px rgba(99,102,241,0.25)",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.boxShadow = "0 0 24px rgba(99,102,241,0.5)";
            el.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.boxShadow = "0 4px 16px rgba(99,102,241,0.25)";
            el.style.transform = "translateY(0)";
          }}
        >
          Sign In →
        </Link>
      )}
    </div>
  );
};

export default Lagout;