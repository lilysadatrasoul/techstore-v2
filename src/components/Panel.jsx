import React, { useEffect, useRef } from "react";
import { ArrowLeft, X } from "lucide-react";

export default function Panel({ title, children, close, back }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="panel-title"
      onCancel={event => {
        event.preventDefault();
        close();
      }}
      onClick={event => {
        const rect = dialogRef.current.getBoundingClientRect();
        if (event.target === dialogRef.current &&
          (event.clientX < rect.left || event.clientX > rect.right ||
           event.clientY < rect.top || event.clientY > rect.bottom)) {
          close();
        }
      }}
    >
      <div className="bar">
        {back && <button aria-label="Back to cart" onClick={back}><ArrowLeft /></button>}
        <h2 id="panel-title">{title}</h2>
        <button ref={closeRef} aria-label="Close panel" onClick={close}><X /></button>
      </div>
      {children}
    </dialog>
  );
}
