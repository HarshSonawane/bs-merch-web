"use client";

import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  size?: "sm" | "md" | "lg" | "hero";
  showWordmark?: boolean;
  href?: string | null;
  className?: string;
};

const sizeMap = {
  sm: { img: 28, text: "text-base" },
  md: { img: 36, text: "text-lg" },
  lg: { img: 48, text: "text-2xl" },
  hero: { img: 88, text: "text-4xl sm:text-5xl" },
};

export function BrandLogo({
  size = "md",
  showWordmark = true,
  href = "/",
  className = "",
}: BrandLogoProps) {
  const s = sizeMap[size];
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/logo.png"
        alt="biznessMerch"
        width={s.img}
        height={s.img}
        className="rounded-sm object-contain"
        priority={size === "hero"}
      />
      {showWordmark && (
        <span
          className={`font-semibold tracking-tight text-ink ${s.text}`}
          style={{ letterSpacing: "-0.03em" }}
        >
          bizness<span className="text-flame">Merch</span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-sm">
        {content}
      </Link>
    );
  }
  return content;
}
