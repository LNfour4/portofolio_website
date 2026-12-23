// Hanya untuk server. Jangan di-import dari komponen client.
import { prisma } from "./prisma";
import { projects as fallbackProjects } from "../data/projects";
import { certificates as fallbackCertificates } from "../data/certificates";

const text = (value) => value ?? "";

export async function getProjects() {
  try {
    const rows = await prisma.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    });
    if (rows.length === 0) return fallbackProjects;
    return rows.map((row) => ({
      slug: text(row.slug),
      title: text(row.title),
      image: text(row.image),
      description: text(row.description),
      goal: text(row.goal),
      role: text(row.role),
      techStack: Array.isArray(row.techStack) ? row.techStack : [],
      demoUrl: text(row.demoUrl),
      repoUrl: text(row.repoUrl),
      isPlaceholder: false,
    }));
  } catch (error) {
    console.error("getProjects: gagal membaca proyek dari database, memakai fallback.");
    return fallbackProjects;
  }
}

export async function getCertificates() {
  try {
    const rows = await prisma.certificate.findMany({
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      include: {
        images: { orderBy: [{ sortOrder: "asc" }, { id: "asc" }] },
      },
    });
    if (rows.length === 0) return fallbackCertificates;
    return rows.map((row) => ({
      id: String(row.id),
      title: text(row.title),
      issuer: text(row.issuer),
      year: row.year === null || row.year === undefined ? "" : String(row.year),
      images: (Array.isArray(row.images) ? row.images : []).map((img) => ({
        src: text(img.src),
        alt: text(img.alt),
      })),
    }));
  } catch (error) {
    console.error("getCertificates: gagal membaca sertifikat dari database, memakai fallback.");
    return fallbackCertificates;
  }
}
