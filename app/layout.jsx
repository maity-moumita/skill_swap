import './globals.css';
export const metadata = { title: 'SkillSwap: teach one skill, learn another', description: 'Students trade skills with each other.' };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Figtree:wght@400;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
