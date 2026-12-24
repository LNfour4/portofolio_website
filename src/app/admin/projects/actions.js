"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const IMAGE_PREFIX = SUPABASE_URL
  ? `${SUPABASE_URL.replace(/\/+$/, "")}/storage/v1/object/public/portfolio/`
  : "";
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const URL_RE = /^https?:\/\//i;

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

function slugify(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseTechStack(value) {
  const seen = new Set();
  const result = [];
  for (const raw of value.split(",")) {
    const item = raw.trim();
    if (!item) continue;
    const key = item.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(item);
  }
  return result;
}

function isValidHttpUrl(value) {
  if (!URL_RE.test(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function validateProject(formData) {
  const errors = {};
  const title = text(formData, "title");
  const description = text(formData, "description");
  const goal = text(formData, "goal");
  const role = text(formData, "role");
  const demoUrl = text(formData, "demoUrl");
  const repoUrl = text(formData, "repoUrl");
  const image = text(formData, "image");
  const sortOrderRaw = text(formData, "sortOrder");
  const slugInput = text(formData, "slug");
  const techStackRaw = text(formData, "techStack");

  if (!title) errors.title = "Judul wajib diisi.";
  else if (title.length > 120) errors.title = "Judul maksimal 120 karakter.";

  if (!description) errors.description = "Deskripsi wajib diisi.";
  else if (description.length > 2000) errors.description = "Deskripsi maksimal 2000 karakter.";

  if (goal.length > 500) errors.goal = "Tujuan maksimal 500 karakter.";
  if (role.length > 500) errors.role = "Peran maksimal 500 karakter.";

  if (demoUrl && !isValidHttpUrl(demoUrl)) errors.demoUrl = "URL harus diawali http:// atau https://.";
  if (repoUrl && !isValidHttpUrl(repoUrl)) errors.repoUrl = "URL harus diawali http:// atau https://.";

  let sortOrder = 0;
  if (sortOrderRaw !== "") {
    if (!/^-?\d+$/.test(sortOrderRaw) || !Number.isSafeInteger(Number(sortOrderRaw))) {
      errors.sortOrder = "Urutan harus berupa angka bulat.";
    } else {
      sortOrder = Number(sortOrderRaw);
    }
  }

  const techStack = parseTechStack(techStackRaw);
  if (techStackRaw.split(",").some((item) => item.trim()) && techStack.length > 20) {
    errors.techStack = "Maksimal 20 teknologi.";
  }

  const slug = slugInput ? slugInput : slugify(title);
  if (!slug) errors.slug = "Slug wajib diisi atau dibuat dari judul.";
  else if (!SLUG_RE.test(slug)) errors.slug = "Slug hanya boleh huruf kecil, angka, dan tanda minus.";

  if (image && (!IMAGE_PREFIX || !image.startsWith(IMAGE_PREFIX))) {
    errors.image = "URL gambar tidak valid.";
  }

  return {
    errors,
    values: {
      slug,
      title,
      description,
      goal: goal || null,
      role: role || null,
      techStack,
      demoUrl: demoUrl || null,
      repoUrl: repoUrl || null,
      image: image || null,
      sortOrder,
    },
  };
}

function isUniqueConflict(error) {
  return Boolean(error && typeof error === "object" && error.code === "P2002");
}

function imageStoragePath(url) {
  if (!IMAGE_PREFIX || typeof url !== "string" || !url.startsWith(IMAGE_PREFIX)) return null;
  const rest = url.slice(IMAGE_PREFIX.length).split("?")[0];
  if (!rest || rest.includes("..") || !rest.includes("/")) return null;
  return rest;
}

async function removeImage(supabase, url) {
  const path = imageStoragePath(url);
  if (!path) return;
  try {
    await supabase.storage.from("portfolio").remove([path]);
  } catch {}
}

function refreshPublicPages() {
  revalidatePath("/");
  revalidatePath("/admin/projects");
}

export async function createProject(prevState, formData) {
  const supabase = await requireUser();
  const { values, errors } = validateProject(formData);
  if (Object.keys(errors).length > 0) {
    return { errors, message: "Periksa kembali data yang diisi." };
  }

  try {
    await prisma.project.create({ data: values });
  } catch (error) {
    if (isUniqueConflict(error)) {
      return { errors: { slug: "Slug sudah dipakai, ganti yang lain." }, message: "" };
    }
    return { errors: {}, message: "Gagal menyimpan proyek. Coba lagi." };
  }

  refreshPublicPages();
  redirect("/admin/projects");
}

export async function updateProject(id, prevState, formData) {
  const supabase = await requireUser();
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return { errors: {}, message: "Proyek tidak ditemukan." };
  }

  const existing = await prisma.project.findUnique({ where: { id: numericId } });
  if (!existing) return { errors: {}, message: "Proyek tidak ditemukan." };

  const { values, errors } = validateProject(formData);
  if (Object.keys(errors).length > 0) {
    return { errors, message: "Periksa kembali data yang diisi." };
  }

  try {
    await prisma.project.update({ where: { id: numericId }, data: values });
  } catch (error) {
    if (isUniqueConflict(error)) {
      return { errors: { slug: "Slug sudah dipakai, ganti yang lain." }, message: "" };
    }
    return { errors: {}, message: "Gagal menyimpan perubahan. Coba lagi." };
  }

  if (existing.image && existing.image !== values.image) {
    await removeImage(supabase, existing.image);
  }

  refreshPublicPages();
  redirect("/admin/projects");
}

export async function deleteProject(id) {
  const supabase = await requireUser();
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) redirect("/admin/projects");

  const existing = await prisma.project.findUnique({ where: { id: numericId } });
  if (existing) {
    try {
      await prisma.project.delete({ where: { id: numericId } });
    } catch {}
  }

  if (existing?.image) await removeImage(supabase, existing.image);

  refreshPublicPages();
  redirect("/admin/projects");
}
