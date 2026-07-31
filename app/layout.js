import "./globals.css";
import ToastProvider from "@/components/ToastProvider";

export const metadata = {
  title: "Shelf — Personal Book Manager",
  description: "Apni kitaabon ka apna shelf. Simple, elegant, quietly powerful.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body bg-ink text-slate-100 antialiased">
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
