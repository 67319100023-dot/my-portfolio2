export default function Hero() {
  // กำหนดข้อมูลสำหรับวิทยาลัยพณิชยการธนบุรี
  const collegeNameTH = "วิทยาลัยพณิชยการธนบุรี";
  const collegeNameEN = "Thonburi College of Commerce";
  const tagline = "มุ่งมั่นพัฒนาวิชาชีพ เทคโนโลยีล้ำหน้า เชิดชูคุณธรรม";
  
  // สามารถเปลี่ยน URL ภาพพื้นหลังเป็นภาพจริงของวิทยาลัยได้ที่นี่
  const bgImageUrl = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1920";

  return (
    <section 
      className="relative min-h-[70vh] flex items-center justify-center bg-cover bg-center text-white"
      style={{ backgroundImage: `url('${bgImageUrl}')` }}
    >
      {/* Overlay: ฉากดำโปร่งแสงซ้อนทับเพื่อให้ตัวหนังสือสีขาวอ่านง่ายและเด่นขึ้น */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/80 to-slate-900/90" />

      {/* Content Area */}
      <div className="relative z-10 text-center max-w-4xl px-4 space-y-6">
        
        {/* ชื่อวิทยาลัย (ภาษาไทย + อังกฤษ) */}
        <div className="space-y-2">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-md">
            {collegeNameTH}
          </h1>
          <p className="text-xl md:text-2xl font-medium text-blue-400 tracking-wide uppercase">
            {collegeNameEN}
          </p>
        </div>

        {/* สโลแกน / ปรัชญาวิทยาลัย */}
        <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto drop-shadow">
          {tagline}
        </p>

        {/* ปุ่มทางลัดสำคัญ (Call to Action) */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a 
            href="#admission" 
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            สมัครเรียนออนไลน์
          </a>
          <a 
            href="#about" 
            className="px-6 py-3 bg-slate-800/80 hover:bg-slate-700/95 text-slate-200 border border-slate-700 font-medium rounded-lg backdrop-blur-sm transition-all transform hover:-translate-y-0.5"
          >
            เกี่ยวกับวิทยาลัย
          </a>
        </div>

      </div>
    </section>
  );
}