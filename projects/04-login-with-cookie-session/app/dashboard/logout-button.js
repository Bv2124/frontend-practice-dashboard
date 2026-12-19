"use client";
/**
 * WHAT:  A "Log out" button.
 * WHY:   Logout has to call the server so the session is deleted there, not only in the browser.
 * HOW:   POST /api/logout, then go to /login and refresh so server components forget the user.
 */
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <button className="secondary" onClick={logout} disabled={busy}>
      {busy ? "Logging out..." : "Log out"}
    </button>
  );
}
