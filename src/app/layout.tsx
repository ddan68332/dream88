import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { QueryProvider } from "@/components/query-provider";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ZyloProvider } from "@/components/zylo-provider";
import { AuthProvider } from "@/contexts/auth-context";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "MyDream88 - Premium Online Gaming Platform",
  description: "India's most trusted online gaming platform featuring Wingo, Dragon vs Tiger, Baccarat, Aviator, Plinko, and live cricket betting. Join thousands of winners today!",
  keywords: "online gaming, wingo, dragon tiger, baccarat, aviator, plinko, cricket betting, Indian gaming platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>

      </head>
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        <ZyloProvider>
          <QueryProvider>
            <AuthProvider>
              <ThemeProvider
                attribute="class"
                defaultTheme="dark"
                enableSystem={false}
                disableTransitionOnChange
              >
                <TooltipProvider>
                  {children}
                  <Toaster />
                  <Sonner />
                </TooltipProvider>
              </ThemeProvider>
            </AuthProvider>
          </QueryProvider>
        </ZyloProvider>
      </body>
    </html>
  );
}
