"use client";

import { useEffect } from "react";

export default function MediaProtection() {
  useEffect(() => {
    // 🚫 Disable right-click (images + videos)
    const disableContextMenu = (e) => {
      if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") {
        e.preventDefault();
      }
    };
    document.addEventListener("contextmenu", disableContextMenu);

    // 🚫 Disable dragging images and videos
    const disableDrag = (e) => {
      if (
        e.target.tagName === "IMG" ||
        e.target.tagName === "VIDEO" ||
        e.target.closest("img") ||
        e.target.closest("video")
      ) {
        e.preventDefault();
      }
    };
    document.addEventListener("dragstart", disableDrag);

    // 🚫 Block keyboard shortcuts
    const disableKeys = (e) => {
      const key = e.key.toLowerCase();

      if (
        // Save
        ((e.ctrlKey || e.metaKey) && key === "s") ||
        // View source
        ((e.ctrlKey || e.metaKey) && key === "u") ||
        // Dev tools
        ((e.ctrlKey || e.metaKey) && e.shiftKey && key === "i") ||
        // Print
        ((e.ctrlKey || e.metaKey) && key === "p")
      ) {
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", disableKeys);

    // 🚫 Mobile long-press on images/videos
    const disableLongPress = (e) => {
      if (e.target.tagName === "IMG" || e.target.tagName === "VIDEO") {
        e.preventDefault();
      }
    };
    document.addEventListener("touchstart", disableLongPress, { passive: false });

    return () => {
      document.removeEventListener("contextmenu", disableContextMenu);
      document.removeEventListener("dragstart", disableDrag);
      document.removeEventListener("keydown", disableKeys);
      document.removeEventListener("touchstart", disableLongPress);
    };
  }, []);

  return null;
}
