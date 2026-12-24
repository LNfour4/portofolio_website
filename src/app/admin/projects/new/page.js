import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProjectForm from "../ProjectForm";
import { createProject } from "../actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Tambah Proyek",
  robots: { index: false, follow: false },
};

export default async function NewProjectPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl bg-background px-6 py-12 text-text-primary">
      <p className="text-sm text-text-secondary">
        <Link href="/admin/projects" className="hover:text-primary">
          &larr; Kelola Proyek
        </Link>
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">Tambah Proyek</h1>
      <ProjectForm action={createProject} />
    </main>
  );
}
