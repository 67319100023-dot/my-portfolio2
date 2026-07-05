import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css"; // หรือ path ไฟล์ css ของคุณ

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>
        {/* Navbar อยู่บนสุด ครอบทุกหน้า */}
        <Navbar />
        
        {/* children คือเนื้อหาของแต่ละหน้า (เช่น หน้า page.js จะมาโผล่ตรงนี้) */}
        <main>{children}</main>
        
        {/* Footer อยู่ล่างสุด ครอบทุกหน้า */}
        <Footer />
      </body>
    </html>
  );
}