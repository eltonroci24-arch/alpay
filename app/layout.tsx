import './globals.css';

export const metadata = {
  title: 'ALPAY Albania MVP',
  description: 'Private MVP for ALPAY Albania',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sq">
      <body>{children}</body>
    </html>
  );
}
