import { useLayoutEffect, useRef } from "react";

export default function Modal({ labelledBy, onClose, children }) {
  const dialogRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    const scrollTop = window.scrollY;

    // The browser puts a modal dialog in the top layer and makes the page inert.
    dialog.showModal();
    // Cancel any in-flight smooth scroll to the trigger on touch devices.
    window.scrollTo({ top: scrollTop, behavior: "instant" });

    return () => {
      dialog.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
      // Mobile browsers can pan the viewport when changing focus.
      window.scrollTo({ top: scrollTop, behavior: "instant" });
    };
  }, []);

  function handleTab(event) {
    if (event.key !== "Tab") return;

    const controls = event.currentTarget.querySelectorAll("button:enabled, a[href]");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="detail-modal"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onKeyDown={handleTab}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        margin: 0,
        width: "100%",
        height: "100%",
        maxWidth: "none",
        maxHeight: "none",
        border: 0,
        background: "transparent",
        color: "inherit",
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(12px, 3vw, 32px)",
      }}
    >
      {children}
    </dialog>
  );
}
