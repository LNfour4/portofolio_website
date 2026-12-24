import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import CertificateForm from "../CertificateForm";
import { createCertificate } from "../actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Tambah Sertifikat",
  robots: { index: false, follow: false },
};

export default async function NewCertificatePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl bg-background px-6 py-12 text-text-primary">
      <p className="text-sm text-text-secondary">
        <Link href="/admin/certificates" className="hover:text-primary">
          &larr; Kelola Sertifikat
        </Link>
      </p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">Tambah Sertifikat</h1>
      <CertificateForm action={createCertificate} />
    </main>
  );
}
