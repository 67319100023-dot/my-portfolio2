"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import NewsCard from "@/app/components/NewsCard";
import { Search, Calendar, RefreshCw, AlertTriangle } from "lucide-react";

export default function NewsListPage() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [error, setError] = useState(null);

  const fallbackNews = [
    {
      id: "1",
      title: "ประกาศรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2569",
      content: "วิทยาลัยพณิชยการธนบุรีเปิดรับสมัครนักศึกษาใหม่ระดับ ปวช. และ ปวส. โควตาพิเศษและรอบทั่วไปแล้ววันนี้ สมัครด่วนเพื่อรับทุนการศึกษาพิเศษและสิทธิประโยชน์มากมาย มีแผนกวิชาให้เลือกหลากหลายทั้ง บัญชี การตลาด คอมพิวเตอร์ธุรกิจ และโลจิสติกส์",
      created_at: "2026-07-05T09:00:00Z",
      image_url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600",
      category: "ประชาสัมพันธ์"
    },
    {
      id: "2",
      title: "ยินดีกับนักศึกษา สาขาคอมพิวเตอร์ธุรกิจ คว้ารางวัลชนะเลิศการประกวดนวัตกรรม",
      content: "ตัวแทนนักศึกษาสร้างชื่อเสียงให้กับวิทยาลัยในการประกวดสิ่งประดิษฐ์คนรุ่นใหม่ระดับอาชีวศึกษา ประจำปีการศึกษา 2569 จากผลงานระบบจัดการเอกสารภายในด้วยเทคโนโลยีบล็อกเชน",
      created_at: "2026-06-28T10:30:00Z",
      image_url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600",
      category: "ข่าวกิจกรรม"
    },
    {
      id: "3",
      title: "กำหนดการลงทะเบียนเรียน และชำระเงินบำรุงการศึกษา ภาคเรียนที่ 2",
      content: "แจ้งนักศึกษาทุกชั้นปี ตรวจสอบตารางเรียนและขั้นตอนการชำระเงินผ่านระบบออนไลน์ภายในเวลาที่กำหนด เพื่อป้องกันการพ้นสภาพนักศึกษาและการปรับล่าช้า ติดต่อสอบถามเพิ่มเติมได้ที่งานทะเบียน",
      created_at: "2026-06-15T08:15:00Z",
      image_url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600",
      category: "ข่าววิชาการ"
    }
  ];

  async function fetchNews() {
    try {
      setLoading(true);
      setError(null);
      
      const { data, error: fetchErr } = await supabase
        .from("news")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchErr) {
        throw fetchErr;
      }

      if (data && data.length > 0) {
        setNewsList(data);
      } else {
        // Fallback to mock data if empty
        setNewsList(fallbackNews);
      }
    } catch (err) {
      console.error("Error fetching news:", err.message);
      setError("ไม่สามารถดึงข้อมูลข่าวสารจาก Database ได้ในขณะนี้ กำลังแสดงข้อมูลข่าวสารจำลองแทน");
      setNewsList(fallbackNews);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchNews();
  }, []);

  const categories = ["ทั้งหมด", "ประชาสัมพันธ์", "ข่าวกิจกรรม", "ข่าววิชาการ", "จัดซื้อจัดจ้าง"];

  const filteredNews = newsList.filter((item) => {
    const matchesCategory = selectedCategory === "ทั้งหมด" || item.category === selectedCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("th-TH", {
        day: "numeric",
        month: "short",
        year: "numeric"
      });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center md:text-left mb-10 pb-6 border-b border-slate-800">
          <h1 className="text-4xl font-extrabold text-white">ข่าวประชาสัมพันธ์</h1>
          <p className="mt-2 text-slate-400">ติดตามข่าวสาร กิจกรรม และประกาศต่างๆ ของวิทยาลัยพณิชยการธนบุรี</p>
        </div>

        {/* Warning Toast if DB Offline */}
        {error && (
          <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 flex items-center gap-3 text-sm">
            <AlertTriangle className="shrink-0" size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
          
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/25"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาหัวข้อข่าว หรือเนื้อหา..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-sm text-white transition-colors"
            />
          </div>

        </div>

        {/* News Cards Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-500">
            <RefreshCw className="animate-spin text-blue-500" size={32} />
            <p className="text-sm font-medium">กำลังโหลดข่าวสาร...</p>
          </div>
        ) : filteredNews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((news) => (
              <NewsCard
                key={news.id}
                id={news.id}
                title={news.title}
                description={news.content}
                date={formatDate(news.created_at)}
                imageUrl={news.image_url || "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600"}
                category={news.category}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-slate-800 rounded-3xl">
            <p className="text-slate-500 text-sm">ไม่พบข่าวสารที่ท่านค้นหา</p>
          </div>
        )}

      </div>
    </div>
  );
}
