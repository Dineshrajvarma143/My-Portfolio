import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Penugonda Dinesh Raj Varma | Python Backend & Django Developer",
  description: "Enterprise backend portfolio of Penugonda Dinesh Raj Varma specializing in Python, Django, DRF, PostgreSQL, REST APIs, role-based access control (RBAC), and audit logging. Software Intern at IMCS Group.",
  keywords: [
    "Penugonda Dinesh Raj Varma",
    "Python Developer",
    "Django Developer",
    "Backend Developer",
    "DRF",
    "Django REST Framework",
    "PostgreSQL",
    "RBAC",
    "Hyderabad Backend Developer"
  ],
  authors: [{ name: "Penugonda Dinesh Raj Varma" }],
};

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: any;
}) {
  return (
    <html lang="en" className="dark h-full antialiased scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />
      </head>
      <body className="min-h-full bg-[#050608] text-[#d1f4ff] font-sans flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
