import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import ComparisonBar from "@/components/ComparisonBar";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import { CompareProvider } from "@/context/CompareContext";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-text">The page you're looking for doesn't exist.</p>
        <Link to="/" className="mt-6 inline-flex bg-violet text-white px-5 py-2.5 rounded-full font-semibold">Go home</Link>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CareerCompass — Career Consulting for Indian Engineering Aspirants" },
      { name: "description", content: "India's most trusted college and career consulting platform for 12th science students. Compare colleges, find scholarships, book expert sessions." },
      { property: "og:title", content: "CareerCompass — Find Your Dream Engineering College" },
      { property: "og:description", content: "Compare 100+ engineering colleges, get expert 1-on-1 guidance, find hidden scholarships." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  return (
    <CompareProvider>
      <ScrollProgressBar />
      <AnnouncementBar />
      <Navbar />
      <main className="min-h-[60vh]">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <ComparisonBar />
      <Toaster theme="dark" position="top-right" richColors closeButton />
    </CompareProvider>
  );
}
