type ToastProps = {
  message: string;
  type?: "success" | "error";
  onClose?: () => void;
};

export function Toast({ message, type = "success", onClose }: ToastProps) {
  return (
    <div
      className={`fixed left-1/2 top-14 z-50 w-[min(90vw,360px)] -translate-x-1/2 rounded-xl px-4 py-3 text-center text-sm font-medium shadow-xl transition-opacity duration-200 ${
        type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
      }`}
      role="status"
      aria-live="polite"
    >
      {message}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="ml-3 rounded px-2 py-1 text-xs font-semibold opacity-80 hover:opacity-100"
        >
          Close
        </button>
      )}
    </div>
  );
}
