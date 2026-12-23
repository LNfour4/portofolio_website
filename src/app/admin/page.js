import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "./LogoutButton";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Panel Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-16 text-text-primary">
      <div className="w-full max-w-md border border-subtle bg-surface p-8">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Panel Admin</h1>
        <p className="mt-4 text-sm text-text-secondary">Masuk sebagai {user.email}</p>
        <p className="mt-4 text-sm text-text-secondary">Fitur kelola proyek dan sertifikat menyusul.</p>
        <div className="mt-8">
          <LogoutButton />
        </div>
      </div>
    </main>
  );
}
