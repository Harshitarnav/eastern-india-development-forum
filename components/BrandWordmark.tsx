import { cn } from "@/lib/utils";

/** Default logo path. The CMS stores this value until someone uploads a custom logo. */
export const DEFAULT_LOGO = "/images/logo.png";

/** Reversed (white) artwork, for navy backgrounds. */
const ARTWORK = {
  wordmark: { src: "/images/brand/eidf-wordmark-reverse.svg", width: 853, height: 290 },
  lockup: { src: "/images/brand/eidf-lockup-reverse.svg", width: 1067, height: 471 },
} as const;

/**
 * EIDF logo for dark surfaces. `wordmark` is the letters only; `lockup` adds the
 * full name and tagline. A custom logo uploaded in the CMS takes precedence and
 * sits on a white tile, since its colours are unknown.
 */
export function BrandWordmark({
  logo,
  variant = "wordmark",
  alt = "Eastern India Development Forum",
  className,
}: {
  logo?: string;
  variant?: keyof typeof ARTWORK;
  alt?: string;
  className?: string;
}) {
  if (logo && logo !== DEFAULT_LOGO) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logo}
        alt={alt}
        className={cn("w-auto shrink-0 rounded-xl bg-white object-contain p-1", className)}
      />
    );
  }

  const art = ARTWORK[variant];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={art.src}
      alt={alt}
      width={art.width}
      height={art.height}
      className={cn("w-auto shrink-0", className)}
    />
  );
}
