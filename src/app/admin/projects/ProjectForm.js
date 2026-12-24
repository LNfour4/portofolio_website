"use client";

import { useActionState, useEffect, useRef, useState, startTransition } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;
const EXT_BY_TYPE = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const INITIAL_STATE = { errors: {}, message: "" };

export default function ProjectForm({ action, project = null }) {
  const [values, setValues] = useState({
    title: project?.title || "",
    slug: project?.slug || "",
    description: project?.description || "",
    goal: project?.goal || "",
    role: project?.role || "",
    techStack: Array.isArray(project?.techStack) ? project.techStack.join(", ") : "",
    demoUrl: project?.demoUrl || "",
    repoUrl: project?.repoUrl || "",
    sortOrder: project ? String(project.sortOrder ?? 0) : "0",
  });
  const [savedImage, setSavedImage] = useState(project?.image || "");
  const [removePhoto, setRemovePhoto] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(project?.image || "");
  const [fileError, setFileError] = useState("");
  const [uploading, setUploading] = useState(false);
  const previewUrlRef = useRef(null);
  const uploadedPathRef = useRef(null);
  const [state, formAction, isPending] = useActionState(action, INITIAL_STATE);

  useEffect(() => {
    return () => {
      if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    };
  }, []);

  useEffect(() => {
    const path = uploadedPathRef.current;
    if (!path) return;
    if (state?.message || (state?.errors && Object.keys(state.errors).length > 0)) {
      uploadedPathRef.current = null;
      const supabase = createClient();
      supabase.storage.from("portfolio").remove([path]).catch(() => { });
    }
  }, [state]);

  const setValue = (key) => (event) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  const handleFileChange = (event) => {
    const selected = event.target.files?.[0] || null;
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setFileError("");
    setRemovePhoto(false);
    setFile(null);

    if (!selected) {
      setPreview(savedImage);
      return;
    }
    if (!ALLOWED_TYPES.includes(selected.type)) {
      setFileError("Gambar harus berformat JPEG, PNG, atau WebP.");
      event.target.value = "";
      setPreview(savedImage);
      return;
    }
    if (selected.size > MAX_SIZE) {
      setFileError("Ukuran gambar maksimal 2 MB.");
      event.target.value = "";
      setPreview(savedImage);
      return;
    }

    const objectUrl = URL.createObjectURL(selected);
    previewUrlRef.current = objectUrl;
    setFile(selected);
    setPreview(objectUrl);
  };

  const handleRemovePhoto = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setRemovePhoto(true);
    setFile(null);
    setFileError("");
    setPreview("");
  };

  const handleSubmit = async (event) => {
    if (!effectiveFile) return;
    event.preventDefault();
    const form = event.currentTarget;

    if (!ALLOWED_TYPES.includes(effectiveFile.type) || effectiveFile.size > MAX_SIZE) {
      setFileError("Gambar harus JPEG/PNG/WebP dan ukuran maksimal 2 MB.");
      return;
    }

    setUploading(true);
    setFileError("");
    const ext = EXT_BY_TYPE[effectiveFile.type];
    const path = `projects/${crypto.randomUUID()}.${ext}`;
    const supabase = createClient();
    const { error: uploadError } = await supabase.storage
      .from("portfolio")
      .upload(path, effectiveFile, { contentType: effectiveFile.type, upsert: false });

    if (uploadError) {
      setUploading(false);
      setFileError("Gagal mengunggah gambar. Coba lagi.");
      return;
    }

    const { data } = supabase.storage.from("portfolio").getPublicUrl(path);
    uploadedPathRef.current = path;
    setUploading(false);

    const formData = new FormData(form);
    formData.set("image", data.publicUrl);
    startTransition(() => {
      formAction(formData);
    });
  };

  const busy = isPending || uploading;
  const errors = state?.errors || {};
  const hasActionError = Boolean(state?.message || Object.keys(errors).length > 0);
  const effectiveSavedImage = hasActionError ? project?.image || "" : savedImage;
  const effectivePreview = hasActionError ? project?.image || "" : preview;
  const effectiveFile = hasActionError ? null : file;
  const imageValue = removePhoto ? "" : effectiveSavedImage;

  return (
    <form action={formAction} onSubmit={handleSubmit} className="mt-8 space-y-6">
      <input type="hidden" name="image" value={imageValue} />
      <input type="hidden" name="oldImage" value={project?.image || ""} />

      {state?.message ? (
        <p role="alert" className="border border-subtle bg-background px-4 py-3 text-sm text-primary">
          {state.message}
        </p>
      ) : null}

      <div>
        <label htmlFor="project-title" className="block text-sm text-text-secondary">
          Judul
        </label>
        <input
          id="project-title"
          name="title"
          type="text"
          required
          value={values.title}
          onChange={setValue("title")}
          className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.title ? <p className="mt-1 text-sm text-primary">{errors.title}</p> : null}
      </div>

      <div>
        <label htmlFor="project-slug" className="block text-sm text-text-secondary">
          Slug (opsional, dibuat otomatis dari judul bila kosong)
        </label>
        <input
          id="project-slug"
          name="slug"
          type="text"
          value={values.slug}
          onChange={setValue("slug")}
          className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.slug ? <p className="mt-1 text-sm text-primary">{errors.slug}</p> : null}
      </div>

      <div>
        <label htmlFor="project-description" className="block text-sm text-text-secondary">
          Deskripsi
        </label>
        <textarea
          id="project-description"
          name="description"
          required
          rows={4}
          value={values.description}
          onChange={setValue("description")}
          className="mt-2 w-full border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.description ? <p className="mt-1 text-sm text-primary">{errors.description}</p> : null}
      </div>

      <div>
        <label htmlFor="project-goal" className="block text-sm text-text-secondary">
          Tujuan (opsional)
        </label>
        <textarea
          id="project-goal"
          name="goal"
          rows={3}
          value={values.goal}
          onChange={setValue("goal")}
          className="mt-2 w-full border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.goal ? <p className="mt-1 text-sm text-primary">{errors.goal}</p> : null}
      </div>

      <div>
        <label htmlFor="project-role" className="block text-sm text-text-secondary">
          Peran (opsional)
        </label>
        <textarea
          id="project-role"
          name="role"
          rows={2}
          value={values.role}
          onChange={setValue("role")}
          className="mt-2 w-full border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.role ? <p className="mt-1 text-sm text-primary">{errors.role}</p> : null}
      </div>

      <div>
        <label htmlFor="project-tech" className="block text-sm text-text-secondary">
          Tech Stack (dipisah koma, maksimal 20)
        </label>
        <input
          id="project-tech"
          name="techStack"
          type="text"
          placeholder="Next.js, Tailwind CSS"
          value={values.techStack}
          onChange={setValue("techStack")}
          className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.techStack ? <p className="mt-1 text-sm text-primary">{errors.techStack}</p> : null}
      </div>

      <div>
        <label htmlFor="project-demo" className="block text-sm text-text-secondary">
          URL Demo (opsional)
        </label>
        <input
          id="project-demo"
          name="demoUrl"
          type="url"
          value={values.demoUrl}
          onChange={setValue("demoUrl")}
          className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.demoUrl ? <p className="mt-1 text-sm text-primary">{errors.demoUrl}</p> : null}
      </div>

      <div>
        <label htmlFor="project-repo" className="block text-sm text-text-secondary">
          URL Repositori (opsional)
        </label>
        <input
          id="project-repo"
          name="repoUrl"
          type="url"
          value={values.repoUrl}
          onChange={setValue("repoUrl")}
          className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.repoUrl ? <p className="mt-1 text-sm text-primary">{errors.repoUrl}</p> : null}
      </div>

      <div>
        <label htmlFor="project-sort" className="block text-sm text-text-secondary">
          Urutan
        </label>
        <input
          id="project-sort"
          name="sortOrder"
          type="number"
          step="1"
          value={values.sortOrder}
          onChange={setValue("sortOrder")}
          className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.sortOrder ? <p className="mt-1 text-sm text-primary">{errors.sortOrder}</p> : null}
      </div>

      <div>
        <label htmlFor="project-image" className="block text-sm text-text-secondary">
          Foto proyek (JPEG/PNG/WebP, maksimal 2 MB)
        </label>
        <input
          id="project-image"
          name="photo"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2 text-sm text-text-primary"
        />
        {fileError ? <p className="mt-1 text-sm text-primary">{fileError}</p> : null}
        {errors.image ? <p className="mt-1 text-sm text-primary">{errors.image}</p> : null}
        {effectivePreview ? (
          <div className="mt-3 w-48">
            <Image
              src={effectivePreview}
              alt="Pratinjau foto proyek"
              width={192}
              height={128}
              unoptimized
              className="h-32 w-48 border border-subtle object-cover"
            />
          </div>
        ) : null}
        {project?.image && !removePhoto ? (
          <button
            type="button"
            onClick={handleRemovePhoto}
            className="mt-3 min-h-[44px] border border-subtle px-4 text-sm text-text-primary hover:border-primary hover:text-primary"
          >
            Hapus foto
          </button>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={busy}
        className="min-h-[44px] border border-primary bg-primary px-6 text-sm font-medium text-background disabled:opacity-50"
      >
        {busy ? "Menyimpan..." : "Simpan"}
      </button>
    </form>
  );
}
