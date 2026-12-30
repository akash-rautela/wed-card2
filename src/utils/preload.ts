/**
 * Preloads entrance fonts and any configured custom replacement image assets.
 * Always resolves cleanly within `timeoutMs` so slow networks never trap the guest.
 */
export async function preloadEntranceAssets(
  imageUrls: Array<string | undefined>,
  timeoutMs = 2400
): Promise<void> {
  const validUrls = imageUrls.filter((u): u is string => Boolean(u));

  const fontPromise =
    typeof document !== 'undefined' && 'fonts' in document
      ? document.fonts.ready.catch(() => undefined)
      : Promise.resolve();

  const imagePromises = validUrls.map(
    (src) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      })
  );

  const timeoutPromise = new Promise<void>((resolve) => {
    setTimeout(resolve, timeoutMs);
  });

  await Promise.race([Promise.all([fontPromise, ...imagePromises]).then(() => undefined), timeoutPromise]);
}
