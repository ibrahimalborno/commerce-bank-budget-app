import { type ReactNode, useEffect, useRef } from "react";
import { LuX } from "react-icons/lu";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Mount it to open it. Escape, the close button and the backdrop close it. */
export default function Modal({ title, onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      className="bg-surface text-ink m-auto max-h-[92dvh] w-[min(30rem,calc(100%-1.5rem))] rounded-3xl"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="text-2xl">{title}</h2>
          <button
            type="button"
            className="icon-btn -mr-2"
            aria-label="Close"
            onClick={onClose}
          >
            <LuX size={22} aria-hidden />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
