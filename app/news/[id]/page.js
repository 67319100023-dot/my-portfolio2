import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { ArrowLeft, Calendar, FileText, Download, AlertTriangle } from "lucide-react";

export default async function NewsDetailPage({ params }) {
  // Await params promise for Next.js 15/16 compat
  const { id } = await params;

  const fallbackNews = {
    1: {
      title: "ประกาศรับสมัครนักศึกษาใหม่ ประจำปีการศึกษา 2569",
      content: `วิทยาลัยพณิชยการธนบุรีเปิดรับสมัครนักศึกษาใหม่ระดับประกาศนียบัตรวิชาชีพ (ปวช.) และระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.) โควตาพิเศษและรอบทั่วไปแล้ววันนี้ 
      
      คุณสมบัติของผู้สมัคร:
      - ระดับ ปวช.: สำเร็จการศึกษาระดับมัธยมศึกษาตอนต้น (ม.3) หรือเทียบเท่า
      - ระดับ ปวส.: สำเร็จการศึกษาระดับประกาศนียบัตรวิชาชีพ (ปวช.) หรือมัธยมศึกษาตอนปลาย (ม.6) หรือเทียบเท่า
      
      หลักฐานการสมัคร:
      1. ใบแสดงผลการเรียน (ระเบียนแสดงผลการเรียน)
      2. รูปถ่ายขนาด 1 นิ้ว จำนวน 3 รูป
      3. สำเนาทะเบียนบ้านและบัตรประชาชนของนักศึกษา บิดา มารดา หรือผู้ปกครอง อย่างละ 1 ชุด
      
      สมัครออนไลน์ได้แล้ววันนี้ผ่านระบบรับสมัคร หรือยื่นใบสมัครด้วยตนเอง ณ อาคารอำนวยการ วิทยาลัยพณิชยการธนบุรี`,
      category: "ประชาสัมพันธ์",
      image_url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600",
      file_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      created_at: "2026-07-05T09:00:00Z"
    },
    2: {
      title: "ยินดีกับนักศึกษา สาขาคอมพิวเตอร์ธุรกิจ คว้ารางวัลชนะเลิศการประกวดนวัตกรรม",
      content: `ขอแสดงความยินดีกับตัวแทนนักศึกษาสาขาคอมพิวเตอร์ธุรกิจและเทคโนโลยีสารสนเทศ ที่ได้รับรางวัลชนะเลิศการประกวดสิ่งประดิษฐ์และนวัตกรรมคนรุ่นใหม่ ระดับอาชีวศึกษาจังหวัด ประจำปีการศึกษา 2569 
      
      โดยผลงานที่ส่งเข้าประกวดคือ "ระบบจัดการเอกสารสำคัญและทรานสคริปต์ดิจิทัลด้วยเทคโนโลยี Blockchain (Decentralized Academic Records)" ซึ่งเป็นผลงานการพัฒนาร่วมกันระหว่างอาจารย์และนักศึกษา
      
      ทางวิทยาลัยมุ่งมั่นที่จะสนับสนุนนวัตกรรมและเทคโนโลยีของนักศึกษา เพื่อพัฒนาต่อยอดไปสู่ระดับชาติและนานาชาติอย่างต่อเนื่อง`,
      category: "ข่าวกิจกรรม",
      image_url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600",
      file_url: null,
      created_at: "2026-06-28T10:30:00Z"
    },
    3: {
      title: "กำหนดการลงทะเบียนเรียน และชำระเงินบำรุงการศึกษา ภาคเรียนที่ 2",
      content: `แจ้งนักศึกษาทุกชั้นปีและผู้ปกครองทุกท่านกำหนดการลงทะเบียนเรียนและชำระเงินบำรุงการศึกษา ประจำภาคเรียนที่ 2 ปีการศึกษา 2569
      
      1. กำหนดการลงทะเบียนออนไลน์: 15 มิถุนายน - 30 มิถุนายน 2569 ผ่านระบบ RMS
      2. ชำระเงินบำรุงการศึกษา: ผ่านระบบธนาคารเคาน์เตอร์และโมบายแบงก์กิ้ง หรือที่ฝ่ายการเงินของวิทยาลัย
      3. การพิมพ์ตารางเรียน: สามารถพิมพ์ตารางเรียนผ่านบัญชีผู้ใช้ระบบ ศธ.02 หลังชำระเงินเรียบร้อยแล้ว 3 วันทำการ
      
      หากพ้นกำหนดเวลาดังกล่าว นักศึกษาจะต้องชำระค่าปรับตามระเบียบของวิทยาลัย หรือยื่นคำร้องขอผ่อนผันค่าเล่าเรียน`,
      category: "ข่าววิชาการ",
      image_url: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600",
      file_url: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
      created_at: "2026-06-15T08:15:00Z"
    }
  };

  let newsItem = null;
  let isFallback = false;

  try {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .eq("id", id)
      .single();

    if (data) {
      newsItem = data;
    } else {
      // Fallback
      if (fallbackNews[id]) {
        newsItem = fallbackNews[id];
        isFallback = true;
      }
    }
  } catch (err) {
    console.error("Database query failed:", err.message);
    if (fallbackNews[id]) {
      newsItem = fallbackNews[id];
      isFallback = true;
    }
  }

  if (!newsItem) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 py-20 flex flex-col items-center justify-center space-y-4">
        <AlertTriangle className="text-amber-500" size={48} />
        <h1 className="text-2xl font-bold">ไม่พบข้อมูลข่าวประชาสัมพันธ์</h1>
        <p className="text-slate-400 text-sm">ลิงก์อาจไม่ถูกต้อง หรือข่าวนี้อาจถูกลบไปแล้ว</p>
        <Link href="/news" className="text-blue-500 hover:underline flex items-center gap-1">
          <ArrowLeft size={16} /> กลับไปหน้ารวมข่าว
        </Link>
      </div>
    );
  }

  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("th-TH", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back button */}
        <Link 
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white mb-8 transition-colors group"
        >
          <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> กลับไปหน้ารวมข่าว
        </Link>

        {/* Categories / Date Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-md shadow-md">
            {newsItem.category}
          </span>
          <span className="text-slate-400 text-sm flex items-center gap-1.5">
            <Calendar size={14} /> {formatDate(newsItem.created_at)}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-8">
          {newsItem.title}
        </h1>

        {/* Banner Image */}
        {newsItem.image_url && (
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800/80 mb-10 h-[350px] md:h-[450px] bg-slate-900">
            <img 
              src={newsItem.image_url} 
              alt={newsItem.title} 
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Content Body */}
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-3xl p-6 md:p-10 mb-10">
          <div className="text-slate-350 leading-relaxed text-base whitespace-pre-line space-y-4">
            {newsItem.content}
          </div>
        </div>

        {/* File Attachments */}
        {newsItem.file_url && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center shrink-0">
                <FileText size={24} />
              </div>
              <div className="space-y-0.5 text-center md:text-left">
                <h4 className="text-sm font-bold text-white">เอกสารแนบข่าวประชาสัมพันธ์</h4>
                <p className="text-xs text-slate-500">รูปแบบไฟล์: PDF Document</p>
              </div>
            </div>
            <a 
              href={newsItem.file_url} 
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-slate-800 hover:bg-slate-750 text-white text-sm font-bold rounded-xl border border-slate-700 hover:border-slate-600 transition-all flex items-center gap-2 shadow-md w-full md:w-auto justify-center"
            >
              <Download size={16} /> ดาวน์โหลดเอกสาร
            </a>
          </div>
        )}

        {isFallback && (
          <div className="mt-8 text-center text-xs text-slate-600 border-t border-slate-900 pt-6">
            หมายเหตุ: กำลังแสดงข้อมูลจำลองเนื่องจากเซิร์ฟเวอร์ฐานข้อมูลออฟไลน์
          </div>
        )}

      </div>
    </div>
  );
}
