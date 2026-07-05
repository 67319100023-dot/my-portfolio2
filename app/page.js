import Hero from "./components/Hero";
import NewsSection from "./components/NewsSection";
import SystemShortcuts from "./components/SystemShortcuts";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      {/* 1. ส่วนต้อนรับและภาพวิทยาลัย */}
      <Hero />
      
      {/* 2. ส่วนแสดงข่าวสารเด่นที่ดึงมาจาก Backend */}
      <NewsSection />
      
      {/* 3. ส่วนปุ่มทางลัดระบบต่างๆ ของวิทยาลัย */}
      <SystemShortcuts />
    </main>
  );
}