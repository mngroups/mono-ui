"use client";

import { cn } from "@mono/utils";
import type { ReactNode } from "react";

interface DataNotAvailableProps {
  /** Illustration URL (e.g. "/empty-2.png" from the app's public folder). Omit for text only. */
  image?: string;
  /** Shown in a tinted tile when there is no `image`, e.g. a lucide icon. */
  icon?: ReactNode;
  /** Ukuran gambar dalam px (width = height). Default: 120 */
  imageSize?: number;
  /** Heading text. Default: "Data belum tersedia". */
  title?: string;
  /** Teks deskripsi. Pass `null` untuk menyembunyikan. */
  description?: string | null;
  /** Extra classes for the outer box, e.g. a different `min-h-*`. */
  className?: string;
  /** Jika diisi, gambar menjadi clickable dan memanggil handler ini. */
  onImageClick?: () => void;
}

/**
 * Global "Data belum tersedia" empty state. Big centered illustration + copy —
 * reserves the content area so there's no layout shift when the real data
 * arrives. Gambar & teks bisa dikustom lewat props.
 */
export function DataNotAvailable({
  image,
  icon,
  imageSize = 120,
  title = "Data belum tersedia",
  description = "Data untuk periode ini belum tersedia atau belum diperbarui. Silahkan coba beberapa saat lagi",
  className,
  onImageClick,
}: DataNotAvailableProps = {}) {
  return (
    <div
      className={cn(
        "flex min-h-[420px] w-full flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card px-6 py-16 text-center",
        className
      )}
    >
      {image ? (
        <img
          src={image}
          alt=""
          width={imageSize}
          height={imageSize}
          className={onImageClick ? "cursor-pointer" : undefined}
          onClick={onImageClick}
        />
      ) : icon ? (
        <span
          data-slot="empty-illustration"
          className={cn(
            "flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary [&_svg]:size-8",
            onImageClick && "cursor-pointer"
          )}
          onClick={onImageClick}
        >
          {icon}
        </span>
      ) : null}
      <div>
        <p className="text-lg font-bold text-foreground">{title}</p>
        {description ? (
          <p className="mx-auto mt-1 max-w-sm text-sm text-foreground/50">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
