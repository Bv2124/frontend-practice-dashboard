import { redirect } from "next/navigation";

// The home page has nothing to show. /dashboard decides: show it, or send you to /login.
export default function Home() {
  redirect("/dashboard");
}
