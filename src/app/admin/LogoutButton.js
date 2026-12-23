"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="w-full border border-subtle px-4 py-3 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-primary hover:text-primary"
    >
      Keluar
    </button>
  );
}
