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

function makeId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `img-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeInitialImages(certificate) {
  const images = Array.isArray(certificate?.images) ? certificate.images : [];
  return images.map((img, index) => ({
    id: `existing-${img.id ?? index}`,
    src: img.src || "",
    alt: img.alt || "",
    isNew: false,
    file: null,
  }));
}

function isCertPreviewSrc(src) {
  return typeof src === "string" && (src.startsWith("blob:") || src.startsWith("https://"));
}

export default function CertificateForm({ action, certificate = null }) {
  const [values, setValues] = useState({
    title: certificate?.title || "",
    issuer: certificate?.issuer || "",
    year: certificate?.year == null ? "" : String(certificate.year),
    sortOrder: certificate ? String(certificate.sortOrder ?? 0) : "0",
  });
  const [images, setImages] = useState(() => normalizeInitialImages(certificate));
  const [fileError, setFileError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const imagesRef = useRef(images);
  const uploadedPathsRef = useRef([]);
  const [state, formAction, isPending] = useActionState(action, INITIAL_STATE);

  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  useEffect(() => {
    return () => {
      for (const img of imagesRef.current) {
        if (img.isNew && img.src && img.src.startsWith("blob:")) {
          URL.revokeObjectURL(img.src);
        }
      }
    };
  }, []);

  useEffect(() => {
    const paths = uploadedPathsRef.current;
    if (paths.length === 0) return;
    if (state?.message || (state?.errors && Object.keys(state.errors).length > 0)) {
      uploadedPathsRef.current = [];
      const supabase = createClient();
      supabase.storage.from("portfolio").remove(paths).catch(() => {});
    }
  }, [state]);

  const setValue = (key) => (event) =>
    setValues((current) => ({ ...current, [key]: event.target.value }));

  const handleAltChange = (id, alt) => {
    setImages((current) => current.map((img) => (img.id === id ? { ...img, alt } : img)));
  };

  const moveImage = (index, direction) => {
    setImages((current) => {
      const nextIndex = index + direction;
      if (nextIndex < 0 || nextIndex >= current.length) return current;
      const next = [...current];
      const [item] = next.splice(index, 1);
      next.splice(nextIndex, 0, item);
      return next;
    });
  };

  const removeImage = (id) => {
    setImages((current) => {
      const target = current.find((img) => img.id === id);
      if (target?.isNew && target.src?.startsWith("blob:")) URL.revokeObjectURL(target.src);
      return current.filter((img) => img.id !== id);
    });
  };

  const handleFilesChange = (event) => {
    const selected = Array.from(event.target.files || []);
    event.target.value = "";
    if (selected.length === 0) return;

    setFileError("");
    const available = Math.max(0, 10 - imagesRef.current.length);
    const accepted = [];
    const errors = [];

    for (const file of selected) {
      if (accepted.length >= available) {
        errors.push("Maksimal total 10 gambar.");
        break;
      }
      if (!ALLOWED_TYPES.includes(file.type)) {
        errors.push(`${file.name}: format harus JPEG, PNG, atau WebP.`);
        continue;
      }
      if (file.size > MAX_SIZE) {
        errors.push(`${file.name}: ukuran maksimal 2 MB.`);
        continue;
      }
      accepted.push(file);
    }

    if (errors.length > 0) setFileError(errors.join(" "));

    if (accepted.length > 0) {
      const additions = accepted.map((file) => ({
        id: makeId(),
        src: URL.createObjectURL(file),
        alt: "",
        isNew: true,
        file,
      }));
      setImages((current) => [...current, ...additions].slice(0, 10));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setFileError("");
    setUploadProgress("");

    const currentImages = imagesRef.current;
    if (currentImages.length > 10) {
      setFileError("Maksimal 10 gambar.");
      return;
    }

    for (const img of currentImages) {
      if (img.isNew) {
        if (!img.file || !ALLOWED_TYPES.includes(img.file.type) || img.file.size > MAX_SIZE) {
          setFileError("Ada gambar baru yang tidak valid. Pilih ulang gambar tersebut.");
          return;
        }
      } else {
        if (!img.src || !img.src.startsWith("https://")) {
          setFileError("Data gambar tersimpan tidak valid.");
          return;
        }
      }
    }

    const titleValue = form.elements.namedItem("title")?.value?.trim() || values.title.trim();
    const fallbackAlt = titleValue ? `Sertifikat ${titleValue}` : "Sertifikat";
    const supabase = createClient();
    const uploadedPaths = [];
    const finalImages = [];

    try {
      const newItems = currentImages.filter((img) => img.isNew);
      let uploadedCount = 0;
      for (const img of currentImages) {
        const alt = (img.alt || "").trim() || fallbackAlt;
        if (!img.isNew) {
          finalImages.push({ src: img.src, alt });
          continue;
        }

        uploadedCount += 1;
        setUploading(true);
        setUploadProgress(`Mengunggah gambar ${uploadedCount} dari ${newItems.length}`);
        const ext = EXT_BY_TYPE[img.file.type];
        const path = `certificates/${crypto.randomUUID()}.${ext}`;
        const { error: uploadError } = await supabase.storage
          .from("portfolio")
          .upload(path, img.file, { contentType: img.file.type, upsert: false });

        if (uploadError) {
          if (uploadedPaths.length > 0) {
            await supabase.storage.from("portfolio").remove(uploadedPaths).catch(() => {});
          }
          setUploading(false);
          setUploadProgress("");
          setFileError(`Gagal mengunggah gambar. Coba lagi.`);
          return;
        }

        uploadedPaths.push(path);
        const { data } = supabase.storage.from("portfolio").getPublicUrl(path);
        finalImages.push({ src: data.publicUrl, alt });
      }

      uploadedPathsRef.current = uploadedPaths;
      setUploading(false);
      setUploadProgress("");

      const formData = new FormData(form);
      formData.set("images", JSON.stringify(finalImages));
      startTransition(() => {
        formAction(formData);
      });
    } catch {
      if (uploadedPaths.length > 0) {
        await supabase.storage.from("portfolio").remove(uploadedPaths).catch(() => {});
      }
      setUploading(false);
      setUploadProgress("");
      setFileError("Gagal menyiapkan gambar. Coba lagi.");
    }
  };

  const busy = isPending || uploading;
  const errors = state?.errors || {};
  const canAddMore = images.length < 10;

  return (
    <form action={formAction} onSubmit={handleSubmit} className="mt-8 space-y-6">
      <input type="hidden" name="images" value="[]" />

      {state?.message ? (
        <p role="alert" className="border border-subtle bg-background px-4 py-3 text-sm text-primary">
          {state.message}
        </p>
      ) : null}

      <div>
        <label htmlFor="cert-title" className="block text-sm text-text-secondary">
          Judul
        </label>
        <input
          id="cert-title"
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
        <label htmlFor="cert-issuer" className="block text-sm text-text-secondary">
          Penerbit (opsional)
        </label>
        <input
          id="cert-issuer"
          name="issuer"
          type="text"
          value={values.issuer}
          onChange={setValue("issuer")}
          className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
        />
        {errors.issuer ? <p className="mt-1 text-sm text-primary">{errors.issuer}</p> : null}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cert-year" className="block text-sm text-text-secondary">
            Tahun (opsional, 1990-2100)
          </label>
          <input
            id="cert-year"
            name="year"
            type="number"
            min="1990"
            max="2100"
            step="1"
            value={values.year}
            onChange={setValue("year")}
            className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
          />
          {errors.year ? <p className="mt-1 text-sm text-primary">{errors.year}</p> : null}
        </div>
        <div>
          <label htmlFor="cert-sort" className="block text-sm text-text-secondary">
            Urutan
          </label>
          <input
            id="cert-sort"
            name="sortOrder"
            type="number"
            step="1"
            value={values.sortOrder}
            onChange={setValue("sortOrder")}
            className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
          />
          {errors.sortOrder ? <p className="mt-1 text-sm text-primary">{errors.sortOrder}</p> : null}
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-text-secondary">Gambar sertifikat (0-10)</p>
            <p className="mt-1 text-xs text-text-muted">Urutan di daftar menentukan urutan tampil. Gambar pertama menjadi sampul.</p>
          </div>
          <label className={`inline-flex min-h-[44px] cursor-pointer items-center border border-subtle px-4 text-sm text-text-primary hover:border-primary hover:text-primary ${!canAddMore || busy ? "pointer-events-none opacity-50" : ""}`}>
            Tambah gambar
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleFilesChange}
              disabled={!canAddMore || busy}
              className="sr-only"
            />
          </label>
        </div>

        {fileError ? <p className="mt-2 text-sm text-primary">{fileError}</p> : null}
        {errors.images ? <p className="mt-2 text-sm text-primary">{errors.images}</p> : null}

        {images.length === 0 ? (
          <p className="mt-4 border border-subtle bg-background px-4 py-3 text-sm text-text-secondary">
            Belum ada gambar. Kamu bisa menyimpan sertifikat tanpa gambar.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {images.map((img, index) => (
              <li key={img.id} className="border border-subtle bg-background p-3">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="h-24 w-32 shrink-0 overflow-hidden border border-subtle bg-surface">
                    {isCertPreviewSrc(img.src) ? (
                      <Image
                        src={img.src}
                        alt=""
                        width={128}
                        height={96}
                        unoptimized
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-text-muted">Gambar {index + 1}{img.isNew ? " (baru)" : ""}</p>
                    <label htmlFor={`cert-alt-${img.id}`} className="mt-2 block text-sm text-text-secondary">
                      Teks alternatif
                    </label>
                    <input
                      id={`cert-alt-${img.id}`}
                      type="text"
                      value={img.alt}
                      onChange={(event) => handleAltChange(img.id, event.target.value)}
                      placeholder={`Sertifikat ${values.title || "..."}`}
                      className="mt-2 w-full min-h-[44px] border border-subtle bg-background px-3 py-2.5 text-sm text-text-primary outline-none focus:border-primary"
                    />
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => moveImage(index, -1)}
                        disabled={index === 0 || busy}
                        className="min-h-[44px] border border-subtle px-3 text-sm text-text-primary hover:border-primary hover:text-primary disabled:opacity-50"
                      >
                        Naik
                      </button>
                      <button
                        type="button"
                        onClick={() => moveImage(index, 1)}
                        disabled={index === images.length - 1 || busy}
                        className="min-h-[44px] border border-subtle px-3 text-sm text-text-primary hover:border-primary hover:text-primary disabled:opacity-50"
                      >
                        Turun
                      </button>
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        disabled={busy}
                        className="min-h-[44px] border border-subtle px-3 text-sm text-text-primary hover:border-primary hover:text-primary disabled:opacity-50"
                      >
                        Hapus gambar
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {uploadProgress ? <p className="text-sm text-text-secondary">{uploadProgress}</p> : null}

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
