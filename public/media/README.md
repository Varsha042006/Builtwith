# Hero motion layer

The landing-page background reads its footage from **one** place:
`src/config/assets.ts` → `heroVideo`.

No reference MP4 was present in the workspace when the site was built, so the
hero currently renders its documented fallback atmosphere instead of pretending
to show the supplied animation. Nothing in the interface is labelled as the
original footage.

## Add the original reference video

1. Copy the supplied file into this folder as `hero-background.mp4`.
2. If it is a **screen recording of a whole website**, crop only the clean
   animation region first. Example (replace `w:h:x:y` after inspecting a frame):

   ```bash
   ffmpeg -i original.mp4 -vf "crop=1920:1080:0:0" -an -movflags +faststart hero-background.mp4
   ```

   `-an` strips audio (the background is muted anyway), `+faststart` moves the
   index to the front so playback can begin before the whole file downloads.
3. Recommended companion files:

   ```bash
   # WebM (smaller, supported by most modern browsers)
   ffmpeg -i hero-background.mp4 -c:v libvpx-vp9 -b:v 0 -crf 34 -an hero-background.webm
   # Poster frame shown before playback starts
   ffmpeg -i hero-background.mp4 -ss 00:00:01 -frames:v 1 hero-poster.jpg
   ```

4. Register them in `src/config/assets.ts`:

   ```ts
   export const heroVideo = {
     src: "/media/hero-background.mp4",
     webmSrc: "/media/hero-background.webm",
     poster: "/media/hero-poster.jpg",
     credit: "Original BUILTWITH motion reference",
   };
   ```

The `<video>` element is already autoplay, muted, looping, `playsInline` and
controls-free, cropped with `object-fit: cover`. If the file fails to load the
hero automatically falls back — no error state is shown to visitors. The teal
overlays are CSS layers above the footage; the source video is never recoloured.
