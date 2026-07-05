"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import NewsCard from "./NewsCard";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function NewsSection() {
  const [latestNews, setLatestNews] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. จำลองข้อมูลข่าวสารจาก Backend (Mock Data)
  const mockNewsData = [
    {
      id: "1",
      title: "ประกาศรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2569",
      content: "วิทยาลัยพณิชยการธนบุรีเปิดรับสมัครนักศึกษาใหม่ระดับ ปวช. และ ปวส. โควตาพิเศษและรอบทั่วไปแล้ววันนี้",
      created_at: "2026-07-05T09:00:00Z",
      image_url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600",
      category: "ประชาสัมพันธ์"
    },
    {
      id: "2",
      title: "ยินดีกับนักศึกษา สาขาคอมพิวเตอร์ธุรกิจ คว้ารางวัลชนะเลิศการประกวดนวัตกรรม",
      content: "ตัวแทนนักศึกษาสร้างชื่อเสียงให้กับวิทยาลัยในการประกวดสิ่งประดิษฐ์คนรุ่นใหม่ระดับอาชีวศึกษา",
      created_at: "2026-06-28T10:30:00Z",
      image_url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600",
      category: "ข่าวกิจกรรม"
    },
    {
      id: "3",
      title: "กำหนดการลงทะเบียนเรียน และชำระเงินบำรุงการศึกษา ภาคเรียนที่ 2",
      content: "แจ้งนักศึกษาทุกชั้นปี ตรวจสอบตารางเรียนและขั้นตอนการชำระเงินผ่านระบบออนไลน์ภายในเวลาที่กำหนด",
      created_at: "2026-06-15T08:15:00Z",
      image_url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600",
      category: "ข่าววิชาการ"
    }
  ];

  async function fetchLatestNews() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3);

      if (error) {
        throw error;
      }

      if (data && data.length > 0) {
        setLatestNews(data);
      } else {
        setLatestNews(mockNewsData);
      }
    } catch (err) {
      console.error("Error fetching latest news:", err.message);
      setLatestNews(mockNewsData);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchLatestNews();
  }, []);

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
    <section className="py-16 bg-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* หัวข้อประจำเซกชัน */}
        <div className="flex justify-between items-end mb-10 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white">ข่าวสารและกิจกรรม</h2>
            <p className="mt-2 text-slate-400">อัปเดตข่าวสารล่าสุดจากวิทยาลัยพณิชยการธนบุรี</p>
          </div>
          <Link href="/news" className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors">
            ดูข่าวทั้งหมด &rarr;
          </Link>
        </div>

        {/* 2. การใช้ .map() เพื่อแปลงข้อมูล Array เป็นการ์ดข่าว (Responsive Grid) */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-10 gap-2 text-slate-500">
            <RefreshCw className="animate-spin text-blue-500" size={24} />
            <p className="text-xs">กำลังโหลดข่าวเด่น...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestNews.map((news) => (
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
        )}

      </div>
    </section>
  );
}