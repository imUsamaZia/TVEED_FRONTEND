import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const DropdownPortal = ({ targetRef, visible, children }) => {
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  const updatePosition = () => {
    if (!targetRef?.current) return;

    const rect = targetRef.current.getBoundingClientRect();

    // Use viewport-based fixed position (not scroll-dependent)
    setCoords({
      top: rect.bottom,
      left: rect.right - 192, // adjust based on dropdown width
    });
  };

  useEffect(() => {
    if (!visible) return;

    updatePosition();

    const observer = new ResizeObserver(updatePosition);
    observer.observe(document.body);

    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [visible, targetRef?.current]);

  if (!visible) return null;

  return createPortal(
    <div
      style={{
        position: "fixed",
        top: coords.top,
        left: coords.left,
        zIndex: 9999,
      }}
      className="mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200"
    >
      {children}
    </div>,
    document.body
  );
};

export default DropdownPortal;
