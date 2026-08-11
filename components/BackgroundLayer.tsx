/**
 * BackgroundLayer
 *
 * Renders the single decorative artwork (flowers, lanterns, gold border,
 * emerald texture) as one fixed background layer pinned to the viewport.
 *
 * `fixed` + `bg-cover` means the artwork always fills the full screen,
 * scaled to match the device's own screen ratio, and stays in place while
 * the page content scrolls over it — a single copy, never repeated/tiled.
 */
export default function BackgroundLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-screen w-screen select-none bg-emerald bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/wedding-background.png')" }}
    />
  );
}
