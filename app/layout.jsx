// app/layout.jsx
import './global.css'   // ← ADD THIS LINE
import Navbar from './components/Navbar'
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}