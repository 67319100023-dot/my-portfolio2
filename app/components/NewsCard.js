import Link from "next/link";

// รับ Props ข้อมูลข่าวแต่ละชิ้นมาจาก NewsSection.js
export default function NewsCard({ id, title, description, date, imageUrl, category }) {
  return (
    <div className="flex flex-col bg-slate-800 rounded-xl overflow-hidden border border-slate-700/50 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-slate-600">
      
      {/* 1. ส่วนรูปภาพข่าว + ป้ายหมวดหมู่ */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-700">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {/* แถบหมวดหมู่ข่าวสารลอยอยู่บนรูปมุมซ้าย */}
        <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-2.5 py-1 rounded-md shadow-md">
          {category}
        </span>
      </div>

      {/* 2. ส่วนรายละเอียดเนื้อหาข่าว */}
      <div className="flex flex-col flex-1 p-5 space-y-3">
        {/* วันที่ลงข่าว */}
        <span className="text-xs text-slate-400 font-medium">{date}</span>
        
        {/* หัวข้อข่าว (กดคลิกที่หัวข้อเพื่อลิงก์เข้าไปอ่านได้) */}
        <h3 className="text-lg font-bold text-white line-clamp-2 hover:text-blue-400 transition-colors">
          <Link href={`/news/${id}`}>
            {title}
          </Link>
        </h3>
        
        {/* รายละเอียดข่าวย่อ */}
        <p className="text-sm text-slate-400 line-clamp-3 flex-1">
          {description}
        </p>

        {/* 3. ปุ่มกดอ่านเพิ่มเติมเชื่อมไป Dynamic Route */}
        <div className="pt-2">
          <Link 
            href={`/news/${id}`}
            className="inline-flex items-center text-sm font-semibold text-blue-400 hover:text-blue-300 group"
          >
            อ่านเพิ่มเติม
            <span className="ml-1 transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </div>

    </div>
  );
}