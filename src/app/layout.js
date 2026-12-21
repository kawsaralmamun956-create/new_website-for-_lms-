import fs from 'node:fs';
import path from 'node:path';


// মূল HTML-এর <head> ও Tailwind কনফিগ হুবহু একই (src/legacy ফোল্ডারে রাখা)
const tailwindConfig = fs.readFileSync(path.join(process.cwd(), 'src/legacy/tailwind-config.js'), 'utf8');
const headCss = fs.readFileSync(path.join(process.cwd(), 'src/legacy/head.css'), 'utf8');

export const metadata = {
  title: 'English Hujur Academy — সহজ বাংলায় ইংরেজি শেখার প্ল্যাটফর্ম',
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@400;500;600;700;800&family=Tinos:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        <script src="https://cdn.tailwindcss.com/3.4.17" />
        <script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js" />
        <script dangerouslySetInnerHTML={{ __html: tailwindConfig }} />
        <style dangerouslySetInnerHTML={{ __html: headCss }} />
      </head>
      <body className="bg-brand-deep text-brand-light min-h-screen flex flex-col pb-20 md:pb-0">
        {children}
      </body>
    </html>
  );
}
