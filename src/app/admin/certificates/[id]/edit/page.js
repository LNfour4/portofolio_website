import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import CertificateForm from "../../CertificateForm";
import { updateCertificate } from "../../actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Ubah Sertifikat",
  robots: { index: false, follow: false },
};

export default async function EditCertificatePage({ params }) {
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

  const certificate = await prisma.certificate.findUnique({
    where: { id: numericId },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
  if (!certificate) notFound();

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl bg-background px-6 py-12 text-text-primary">
      <p className="text-sm text-text-secondary">
        <Link href="/admin/certificates" className="hover:text-primary">
          &larr; Kelola Sertifikat
        </Link>
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">Ubah Sertifikat</h1>
      <CertificateForm action={updateCertificate.bind(null, certificate.id)} certificate={certificate} />
    </main>
  );
}
