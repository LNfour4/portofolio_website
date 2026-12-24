import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import ProjectForm from "../../ProjectForm";
import { updateProject } from "../../actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Ubah Proyek",
  robots: { index: false, follow: false },
};

export default async function EditProjectPage({ params }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { id } = await params;
  const numericId = Number(id);
  if (!/^\d+$/.test(String(id)) || !Number.isSafeInteger(numericId) || numericId <= 0) {
    notFound();
  }

  const project = await prisma.project.findUnique({ where: { id: numericId } });
  if (!project) notFound();

  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl bg-background px-6 py-12 text-text-primary">
      <p className="text-sm text-text-secondary">
        <Link href="/admin/projects" className="hover:text-primary">
          &larr; Kelola Proyek
        </Link>
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">Ubah Proyek</h1>
      <ProjectForm action={updateProject.bind(null, project.id)} project={project} />
    </main>
  );
}
