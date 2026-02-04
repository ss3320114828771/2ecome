import React from 'react';
import './globals.css';

// This is the most common fix. If your 'components' folder is 
// at the same level as your 'app' folder, use this:
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Advanced Next.js App',
  description: 'Multifunctional Animated Design',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 overflow-x-hidden">
        {/* Top Header Section */}
        <header className="w-full bg-white border-b border-slate-200">
          <div className="container mx-auto px-4 py-2 flex flex-col items-center">
            {/* Arabic Bismillah */}
            <h1 className="text-2xl font-bold mb-2 text-slate-800" dir="rtl">
              بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </h1>
            
            {/* Social Media Icons */}
            <div className="flex gap-6 text-sm md:text-base font-semibold">
              <a href="#" className="text-red-600 hover:scale-110 transition-transform">YouTube</a>
              <a href="#" className="text-blue-700 hover:scale-110 transition-transform">Facebook</a>
              <a href="#" className="text-green-600 hover:scale-110 transition-transform">WhatsApp</a>
            </div>
          </div>
          
          {/* Navigation Component */}
          <Navbar />
        </header>

        {/* Page Content */}
        <main className="min-h-screen container mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="py-6 text-center text-slate-400 text-sm border-t">
          © {new Date().getFullYear()} Advanced Design Portfolio
        </footer>
      </body>
    </html>
  );
}