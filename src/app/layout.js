import "./globals.css";
import ThemeProvider from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import { CartProvider } from "@/context/CartContext"; // ✅ ADD THIS

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">

        <ThemeProvider>

          {/* ✅ CartProvider wrap */}
          <CartProvider>

            <Navbar />

            <main className="min-h-screen">
              {children}
            </main>

          </CartProvider>

        </ThemeProvider>

      </body>
    </html>
  );
}