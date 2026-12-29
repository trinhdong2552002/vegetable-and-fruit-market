import './global.css';
import { QueryProvider } from '../presentation/providers/QueryProvider';

export const metadata = {
  title: 'FruitMarket Admin',
  description: 'Vegetable and Fruit Market Admin Console',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
