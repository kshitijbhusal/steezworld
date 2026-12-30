import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CommandMenu } from "@/components/command-menu";
import { getPosts, getProfile, getProjects } from "@/lib/content";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://steezworld.xyz"),
  title: { default: "steezworld · Kshitij Bhusal", template: "%s · steezworld" },
  description: "Kshitij (steez), indie dev from Kathmandu building at AI, finance and crypto.",
  openGraph: { title: "steezworld", description: "my small space on the internet.", url: "https://steezworld.xyz", siteName: "steezworld" },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf7ef" },
    { media: "(prefers-color-scheme: dark)", color: "#151a22" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [profile, projects, posts] = await Promise.all([getProfile(), getProjects(), getPosts()]);
  const links = [
    { label: "GitHub", href: profile.github },
    { label: "Email", href: `mailto:${profile.email}` },
    ...(profile.x ? [{ label: "X", href: profile.x }] : []),
  ];

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CommandMenu
            data={{
              projects: projects.map((p) => ({ slug: p.slug, title: p.title })),
              posts: posts.map((p) => ({ slug: p.slug, title: p.title })),
              links,
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
