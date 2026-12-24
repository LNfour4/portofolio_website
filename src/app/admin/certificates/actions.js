"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const CERT_PREFIX = SUPABASE_URL
  ? `${SUPABASE_URL}/storage/v1/object/public/portfolio/certificates/`
  : "";

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return supabase;
}

function text(formData, key) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function parseIntField(raw, field, errors, { min, max, required = false }) {
  if (raw === "") {
    if (required) errors[field] = "Wajib diisi.";
    return null;
  }
  if (!/^-?\d+$/.test(raw) || !Number.isSafeInteger(Number(raw))) {
    errors[field] = "Harus berupa angka bulat.";
    return null;
  }
  const value = Number(raw);
  if (min !== undefined && value < min) {
    errors[field] = `Nilai minimal ${min}.`;
    return null;
  }
  if (max !== undefined && value > max) {
    errors[field] = `Nilai maksimal ${max}.`;
    return null;
  }
  return value;
}

function parseImages(raw) {
  if (!raw) return [];
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { error: "Data gambar tidak valid." };
  }
  if (!Array.isArray(parsed)) return { error: "Data gambar tidak valid." };
  if (parsed.length > 10) return { error: "Maksimal 10 gambar." };

  const images = [];
  for (const item of parsed) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return { error: "Data gambar tidak valid." };
    }
    const src = typeof item.src === "string" ? item.src.trim() : "";
    const alt = typeof item.alt === "string" ? item.alt.trim() : "";
    if (!src) return { error: "URL gambar tidak boleh kosong." };
    if (!CERT_PREFIX || !src.startsWith(CERT_PREFIX)) {
      return { error: "URL gambar tidak valid." };
    }
    if (alt.length > 200) return { error: "Teks alternatif maksimal 200 karakter." };
    images.push({ src, alt });
  }
  return { images };
}

function validateCertificate(formData) {
  const errors = {};
  const title = text(formData, "title");
  const issuer = text(formData, "issuer");
  const yearRaw = text(formData, "year");
  const sortOrderRaw = text(formData, "sortOrder");
  const imagesRaw = text(formData, "images");

  if (!title) errors.title = "Judul wajib diisi.";
  else if (title.length > 150) errors.title = "Judul maksimal 150 karakter.";

  if (issuer.length > 150) errors.issuer = "Penerbit maksimal 150 karakter.";

  const year = parseIntField(yearRaw, "year", errors, { min: 1990, max: 2100 });
  const sortOrder = parseIntField(sortOrderRaw === "" ? "0" : sortOrderRaw, "sortOrder", errors, {});

  const parsed = parseImages(imagesRaw);
  if (parsed.error) errors.images = parsed.error;

  return {
    errors,
    values: {
      title,
      issuer: issuer || null,
      year,
      sortOrder: sortOrder ?? 0,
      images: parsed.images || [],
    },
  };
}

function certStoragePath(url) {
  if (!CERT_PREFIX || typeof url !== "string" || !url.startsWith(CERT_PREFIX)) return null;
  const rest = url.slice(CERT_PREFIX.length).split("?")[0];
  if (!rest || rest.includes("..")) return null;
  return `certificates/${rest}`;
}

async function removeImages(supabase, urls) {
  const paths = [...new Set(urls.map(certStoragePath).filter(Boolean))];
  if (paths.length === 0) return;
  try {
    await supabase.storage.from("portfolio").remove(paths);
  } catch {}
}

function refreshPublicPages() {
  revalidatePath("/");
  revalidatePath("/admin/certificates");
}

export async function createCertificate(prevState, formData) {
  const supabase = await requireUser();
  const { values, errors } = validateCertificate(formData);
  if (Object.keys(errors).length > 0) {
    return { errors, message: "Periksa kembali data yang diisi." };
  }

  try {
    await prisma.certificate.create({
      data: {
        title: values.title,
        issuer: values.issuer,
        year: values.year,
        sortOrder: values.sortOrder,
        images: {
          create: values.images.map((img, index) => ({
            src: img.src,
            alt: img.alt,
            sortOrder: index,
          })),
        },
      },
    });
  } catch {
    return { errors: {}, message: "Gagal menyimpan sertifikat. Coba lagi." };
  }

  refreshPublicPages();
  redirect("/admin/certificates");
}

export async function updateCertificate(id, prevState, formData) {
  const supabase = await requireUser();
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return { errors: {}, message: "Sertifikat tidak ditemukan." };
  }

  const existing = await prisma.certificate.findUnique({
    where: { id: numericId },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
  if (!existing) return { errors: {}, message: "Sertifikat tidak ditemukan." };

  const { values, errors } = validateCertificate(formData);
  if (Object.keys(errors).length > 0) {
    return { errors, message: "Periksa kembali data yang diisi." };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.certificate.update({
        where: { id: numericId },
        data: {
          title: values.title,
          issuer: values.issuer,
          year: values.year,
          sortOrder: values.sortOrder,
        },
      });
      await tx.certificateImage.deleteMany({ where: { certificateId: numericId } });
      if (values.images.length > 0) {
        await tx.certificateImage.createMany({
          data: values.images.map((img, index) => ({
            src: img.src,
            alt: img.alt,
            sortOrder: index,
            certificateId: numericId,
          })),
        });
      }
    });
  } catch {
    return { errors: {}, message: "Gagal menyimpan perubahan. Coba lagi." };
  }

  const nextSrcs = new Set(values.images.map((img) => img.src));
  const removed = existing.images.map((img) => img.src).filter((src) => !nextSrcs.has(src));
  await removeImages(supabase, removed);

  refreshPublicPages();
  redirect("/admin/certificates");
}

export async function deleteCertificate(id) {
  const supabase = await requireUser();
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) redirect("/admin/certificates");

  const existing = await prisma.certificate.findUnique({
    where: { id: numericId },
    include: { images: true },
  });

  if (existing) {
    try {
      await prisma.certificate.delete({ where: { id: numericId } });
    } catch {}
  }

  if (existing?.images?.length) {
    await removeImages(supabase, existing.images.map((img) => img.src));
  }

  refreshPublicPages();
  redirect("/admin/certificates");
}
