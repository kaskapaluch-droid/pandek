import './globals.css';

export const metadata = {
  title: 'MatPanda — Red Panda Math Platformer',
  description: 'Tablet-friendly math platformer for classrooms',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
