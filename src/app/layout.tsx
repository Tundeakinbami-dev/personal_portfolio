import type { Metadata, Viewport } from "next";
import { Inter, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { profileData } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F7FA" },
    { media: "(prefers-color-scheme: dark)", color: "#101B2D" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(profileData.siteUrl),
  title: {
    default: `${profileData.name} | Full-Stack Developer, Applied AI Engineer & AutoCAD Draughtsman`,
    template: `%s | ${profileData.name}`,
  },
  description:
    "Engineering portfolio of Babatunde Abidemi Akinbami — Full-Stack Developer, Applied AI & Software Engineer, Data Analyst, and AutoCAD Technical Draughtsman building practical software across AI, PropTech, Construction Technology, and Sustainability.",
  keywords: [
    "Babatunde Abidemi Akinbami",
    "Full-Stack Developer",
    "Applied AI Engineer",
    "Software Engineer",
    "Python Developer",
    "AI Application Developer",
    "AutoCAD Technical Draughtsman",
    "PropTech Developer",
    "Construction Technology",
    "Software Development",
  ],
  authors: [{ name: profileData.name, url: profileData.siteUrl }],
  creator: profileData.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profileData.siteUrl,
    siteName: `${profileData.name} — Engineering Portfolio`,
    title: `${profileData.name} | Full-Stack Developer & Applied AI Engineer`,
    description: profileData.heroDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.name} | Full-Stack Developer & Applied AI Engineer`,
    description: profileData.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: profileData.name,
        url: profileData.siteUrl,
        email: `mailto:${profileData.contact.email}`,
        jobTitle: profileData.primaryTitle,
        description: profileData.tagline,
        sameAs: [
          profileData.contact.linkedin,
          profileData.contact.githubUrl,
          profileData.contact.cadServiceUrl,
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "National Open University of Nigeria (NOUN)",
        },
        knowsAbout: [
          "Full-Stack Software Development",
          "Applied Artificial Intelligence",
          "Retrieval-Augmented Generation (RAG)",
          "Python",
          "TypeScript",
          "FastAPI",
          "AutoCAD",
          "Data Analytics",
          "PropTech",
          "Environmental Science",
        ],
      },
      {
        "@type": "WebSite",
        name: `${profileData.name} Portfolio`,
        url: profileData.siteUrl,
        description: profileData.heroDescription,
        author: {
          "@type": "Person",
          name: profileData.name,
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground selection:bg-accent/20 selection:text-foreground">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
