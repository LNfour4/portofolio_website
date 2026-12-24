import Link from "next/link";
import { redirect } from "next/navigation";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import DeleteButton from "./DeleteButton";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Kelola Proyek",
  robots: { index: false, follow: false },
};

export default async function ProjectsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const projects = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl bg-background px-6 py-12 text-text-primary">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-text-secondary">
            <Link href="/admin" className="hover:text-primary">
              Panel Admin
            </Link>
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">Kelola Proyek</h1>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex min-h-[44px] items-center border border-primary bg-primary px-5 text-sm font-medium text-background"
        >
          Tambah proyek
        </Link>
      </div>

      {projects.length === 0 ? (
        <p className="mt-10 border border-subtle bg-surface px-5 py-4 text-sm text-text-secondary">
          Belum ada proyek. Situs publik menampilkan slot kosong sampai kamu menambah proyek.
        </p>
      ) : (
        <ul className="mt-10 space-y-3">
          {projects.map((project) => (
            <li key={project.id} className="flex flex-wrap items-center gap-4 border border-subtle bg-surface p-4">
              <div className="h-14 w-20 shrink-0 overflow-hidden border border-subtle bg-background">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt=""
                    width={80}
                    height={56}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-medium">{project.title}</p>
                <p className="mt-1 truncate text-xs text-text-secondary">
                  {project.slug} &middot; {project.techStack.length} teknologi
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/admin/projects/${project.id}/edit`}
                  className="inline-flex min-h-[44px] items-center border border-subtle px-4 text-sm text-text-primary hover:border-primary hover:text-primary"
                >
                  Ubah
                </Link>
                <DeleteButton id={project.id} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
