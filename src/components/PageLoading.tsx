/** Fills the page while its code downloads, which is usually too quick to see. */
export default function PageLoading() {
  return (
    <p
      role="status"
      className="text-muted grid min-h-[70dvh] place-content-center text-lg"
    >
      Loading…
    </p>
  );
}
