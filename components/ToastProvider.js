"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 3000,
        style: {
          background: "#171c28",
          color: "#f1f5f9",
          border: "1px solid #242b3a",
          fontSize: "14px",
        },
        success: { iconTheme: { primary: "#8b5cf6", secondary: "#171c28" } },
        error: { iconTheme: { primary: "#f87171", secondary: "#171c28" } },
      }}
    />
  );
}
