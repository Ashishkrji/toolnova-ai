import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ToolNova AI | 100+ Free AI & Utility Tools",
  description: "Boost productivity with powerful AI tools, PDF utilities, and image enhancers in one place. Free, fast, and secure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <div className="relative min-h-screen flex flex-col">
          {/* Header/Navbar */}
          <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/60 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 to-cyan-400 rounded-lg flex items-center justify-center font-bold text-white">T</div>
                <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">ToolNova AI</span>
              </div>
              
              <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
                <a href="/" className="hover:text-white transition-colors">Home</a>
                <a href="#tools" className="hover:text-white transition-colors">Tools</a>
                <a href="#categories" className="hover:text-white transition-colors">Categories</a>
                <a href="#blog" className="hover:text-white transition-colors">Blog</a>
              </div>

              <div className="flex items-center gap-4">
                <button className="hidden sm:block text-slate-400 hover:text-white text-sm font-medium">Log in</button>
                <button className="btn-primary py-2 px-5 text-sm">Get Started</button>
              </div>
            </div>
          </nav>

          <main className="flex-grow">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-white/10 bg-slate-950/50 py-12">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-1">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-xs font-bold">T</div>
                  <span className="font-bold">ToolNova AI</span>
                </div>
                <p className="text-sm text-slate-400">Making AI accessible for everyone. 100+ free tools in one place.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-500">Tools</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-white">PDF Tools</a></li>
                  <li><a href="#" className="hover:text-white">Image Tools</a></li>
                  <li><a href="#" className="hover:text-white">AI Tools</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-500">Legal</h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-slate-500">Social</h4>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 cursor-pointer">𝕏</div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 cursor-pointer">f</div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
