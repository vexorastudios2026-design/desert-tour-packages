export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[55vh] w-full flex-col items-center justify-center gap-3 bg-[#FAF7F2] px-4 py-16"
    >
      <div className="h-8 w-8 rounded-full border-2 border-[#E2D9C9] border-t-[#141210] animate-spin" />
      <p className="text-xs font-medium text-[#5C544B]">Loading...</p>
    </div>
  );
}
