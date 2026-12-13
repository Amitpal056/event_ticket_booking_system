// Renders the shared alert or yes/no confirmation dialog above the current page.
import { AlertCircle, CircleHelp, X } from "lucide-react";

const PopUp = ({ popup, onResolve }) => {
  if (!popup) return null;

  const isConfirm = popup.type === "confirm";
  const Icon = isConfirm ? CircleHelp : AlertCircle;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onResolve(false);
      }}
    >
      <section
        aria-labelledby="popup-title"
        aria-describedby="popup-message"
        aria-modal="true"
        role={isConfirm ? "alertdialog" : "dialog"}
        className="w-full max-w-sm rounded-2xl border border-slate-700 bg-[#1b1d2b] p-5 text-left shadow-2xl shadow-black/40"
      >
        {/* Use dialog semantics and labels so assistive technology can identify the message. */}
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-full bg-purple-500/15 p-2 text-purple-300">
            <Icon size={19} aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 id="popup-title" className="text-sm font-semibold text-white">
              {popup.title}
            </h2>
            <p
              id="popup-message"
              className="mt-1.5 whitespace-pre-wrap text-sm leading-5 text-slate-300"
            >
              {popup.message}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close popup"
            onClick={() => onResolve(false)}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-700 hover:text-white"
          >
            <X size={17} />
          </button>
        </div>

        <div className="mt-5 flex justify-end gap-2">
          {isConfirm && (
            <button
              type="button"
              onClick={() => onResolve(false)}
              className="rounded-lg border border-slate-600 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
            >
              {popup.cancelText}
            </button>
          )}
          <button
            type="button"
            autoFocus
            onClick={() => onResolve(true)}
            className="rounded-lg bg-purple-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
          >
            {popup.confirmText}
          </button>
        </div>
      </section>
    </div>
  );
};

export default PopUp;
