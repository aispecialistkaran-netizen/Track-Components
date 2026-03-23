import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { BrandLogo } from "@/components/brand-logo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Track Components Ltd. | Manufacturing Excellence",
  description: "High-performance manufacturing, precision components, and industrial excellence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
              <Link href="/" className="group transition-transform hover:scale-105 active:scale-95 flex items-center">
                <BrandLogo />
              </Link>
              <nav className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-wide">
                <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                <Link href="/about" className="hover:text-primary transition-colors">About Us</Link>
                <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
                <Link href="/plants" className="hover:text-primary transition-colors">Facilities</Link>
                <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
              </nav>
              <div className="flex items-center gap-4">
                <ThemeToggle />
                <MobileMenu />
              </div>
            </div>
          </header>
          <main className="flex-1">
            {children}
          </main>
          <footer className="border-t border-white/5 py-12 bg-neutral-950 text-neutral-400 dark:bg-black">
            <div className="container mx-auto px-4 md:px-6 grid gap-8 md:grid-cols-4">
              <div>
                <Link href="/" className="mb-4 block">
                  <BrandLogo />
                </Link>
                <p className="text-sm">Established in 2002, Track Components Limited is an ISO 9001:2008 & TS-16949 certified leader in automotive tier-1 manufacturing ecosystem.</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                  <li><Link href="/about" className="hover:text-white transition-colors">About Legacy</Link></li>
                  <li><Link href="/products" className="hover:text-white transition-colors">Products Catalog</Link></li>
                  <li><Link href="/plants" className="hover:text-white transition-colors">Facilities Network</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Contact</h3>
                <ul className="space-y-4 text-sm">
                  <li className="leading-relaxed">Plant 2: A1/4, Phase IV, M&M Vendor Park, Chakan MIDC, Chakan, Pune, MH-410501</li>
                  <li className="text-primary font-bold">info@trackcomponents.in</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-4">Newsletter</h3>
                <p className="text-sm mb-4">Subscribe to our industry updates.</p>
                <div className="flex">
                  <input type="email" placeholder="Email" className="bg-neutral-900 border border-neutral-800 text-white px-3 py-2 text-sm w-full outline-none focus:border-primary transition-colors" />
                  <button className="bg-primary text-primary-foreground px-4 py-2 text-sm font-semibold hover:bg-primary/90 transition-colors">Go</button>
                </div>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
