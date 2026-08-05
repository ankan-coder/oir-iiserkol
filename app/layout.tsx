import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Office of International Relations | IISER Kolkata',
  description: 'Official website for the Office of International Relations, Indian Institute of Science Education and Research Kolkata (IISER Kolkata)',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
