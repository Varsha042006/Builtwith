/**
 * ============================================================================
 *  BUILTWITH — CENTRAL ASSET REGISTRY
 * ============================================================================
 *  Every brand asset (logo, hero video, founder photographs, OG imagery) is
 *  registered here. Nothing else in the codebase hardcodes an asset path, so
 *  replacing an asset is a one-line change.
 *
 *  ── APPROVED LOGO ──────────────────────────────────────────────────────────
 *  No approved logo file was present in the workspace when this project was
 *  built. `public/brand/builtwith-logo.svg` is a clearly-labelled PROVISIONAL
 *  wordmark used so the interface is complete. To use the approved artwork:
 *      1. Export it as SVG (preferred) or 2x PNG.
 *      2. Save it as `public/brand/builtwith-logo.svg` (same filename), or
 *         point `logo.src` below at the new file.
 *      3. Update `logo.width` / `logo.height` to the artwork's real ratio.
 *  The logo is rendered at its natural proportions everywhere; do not crop it.
 *
 *  ── REFERENCE VIDEO ────────────────────────────────────────────────────────
 *  The reference MP4 described in the brief was NOT present in the workspace,
 *  so it could not be inspected or cropped. The hero therefore renders its
 *  documented FALLBACK atmosphere instead of pretending to show that footage.
 *  To use the original animation as the landing background:
 *      1. Place the original file at `public/media/hero-background.mp4`.
 *      2. Set `heroVideo.src` below to "/media/hero-background.mp4".
 *      3. (Recommended) Also export `public/media/hero-background.webm`, a
 *         poster frame at `public/media/hero-poster.jpg`, and set `poster`.
 *  The video element autoplays, loops, is muted, has no controls and is
 *  cropped with object-fit: cover. It is never recoloured — the teal interface
 *  is a separate overlay. If the supplied MP4 turns out to be a screen
 *  recording of a whole website, crop only the clean animation region with
 *  e.g. `ffmpeg -i input.mp4 -vf "crop=w:h:x:y" -an hero-background.mp4`
 *  and keep that crop as the source of truth.
 * ============================================================================
 */

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type FounderPhoto = {
  /** `null` renders the initials monogram placeholder — never a stock human. */
  src: string | null;
  alt: string;
  /** Set to false once the real approved portrait is in place. */
  isPlaceholder: boolean;
};

export const logo = {
  src: "/brand/builtwith-logo.png",
  markSrc: "/brand/builtwith-mark.png",
  width: 835,
  height: 595,
  alt: "BUILTWITH",
  isPlaceholder: false,
} satisfies ImageAsset & { markSrc: string; isPlaceholder: boolean };

export const heroVideo = {
  /**
   * Set to "/media/hero-background.mp4" after adding the supplied footage.
   * `null` means "no source registered" and the clean fallback is used, so the
   * site never fires a request for a file that does not exist.
   */
  src: null as string | null,
  webmSrc: null as string | null,
  poster: null as string | null,
  /** Only the animated region of a screen recording should live here. */
  credit: "Original BUILTWITH motion reference — not yet supplied",
};

export const founderPhotos: Record<"nikhil" | "varsha" | "nikhil-kp", FounderPhoto> = {
  nikhil: {
    src: "/team/nikhil-kulkarni.jpeg",
    alt: "Portrait of Nikhil Kulkarni, Co-Founder & Full-Stack Developer",
    isPlaceholder: false,
  },
  varsha: {
    src: "/team/varsha-a.jpeg",
    alt: "Portrait of Varsha A., Co-Founder & Creative Designer",
    isPlaceholder: false,
  },
  "nikhil-kp": {
    src: "/team/nikhil-kp.jpeg",
    alt: "Portrait of Nikhil K P, Co-Founder & Full-Stack Developer",
    isPlaceholder: false,
  },
};

export const ogImage = {
  src: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "BUILTWITH — Built With Vision. Driven by Innovation.",
};
