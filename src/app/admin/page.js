import Link from "next/link";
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
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center bg-background px-6 py-16 text-text-primary">
      <h1 className="font-display text-3xl font-semibold tracking-tight">Panel Admin</h1>
      <p className="mt-4 text-sm text-text-secondary">Masuk sebagai {user.email}</p>

      <div className="mt-10 space-y-3">
        <Link
          href="/admin/projects"
          className="flex min-h-[44px] items-center justify-between border border-subtle bg-surface px-5 py-3 text-sm text-text-primary hover:border-primary hover:text-primary"
        >
          <span>Kelola Proyek</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
        <Link
          href="/admin/certificates"
          className="flex min-h-[44px] items-center justify-between border border-subtle bg-surface px-5 py-3 text-sm text-text-primary hover:border-primary hover:text-primary"
        >
          <span>Kelola Sertifikat</span>
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>

      <div className="mt-10">
        <LogoutButton />
      </div>
    </main>
  );
}
