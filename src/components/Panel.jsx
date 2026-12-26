import React, { useEffect, useRef } from "react";
import { ArrowLeft, X } from "lucide-react";

export default function Panel({ title, children, close, back }) {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      d.close();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (
          e.target === ref.current &&
          e.clientX < ref.current.getBoundingClientRect().left
        )
          close();
      }}
    >
      <div className="bar">
        {back && (
          <button aria-label="Back to cart" onClick={back}>
            <ArrowLeft />
          </button>
        )}
        <h2>{title}</h2>
        <button aria-label="Close panel" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}
