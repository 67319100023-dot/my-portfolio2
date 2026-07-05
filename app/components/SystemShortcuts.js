export default function SystemShortcuts() {
  // 1. ข้อมูลระบบพร้อมช่องใส่ URL จริง
  const shortcuts = [
    {
      id: 1,
      title: "ระบบ ศธ.02",
      description: "ระบบบริหารจัดการสถานศึกษา ศูนย์รวมข้อมูลนักเรียนนักศึกษา",
      icon: "🏢",
      // 🔗 วางลิงก์ระบบ ศธ.02 จริงของวิทยาลัยที่นี่ เช่น "https://std.std02.go.th/..."
      link: "https://std2018.vec.go.th/web/", 
      color: "bg-blue-600 group-hover:bg-blue-500"
    },
    {
      id: 2,
      title: "ระบบ RMS",
      description: "ระบบบริหารสถานศึกษาและประเมินผลการเรียนออนไลน์",
      icon: "📊",
      // 🔗 วางลิงก์ระบบ RMS จริงของวิทยาลัยที่นี่
      link: "https://rms.panitthon.ac.th/?p=login", 
      color: "bg-emerald-600 group-hover:bg-emerald-500"
    },
    {
      id: 3,
      title: "ระบบลงทะเบียนเรียน",
      description: "ตรวจสอบรายวิชา ผลการเรียน และลงทะเบียนออนไลน์",
      icon: "📝",
      link: "https://student.vec.go.th/web/Login.htm?mode=student&id=1310226201", 
      color: "bg-purple-600 group-hover:bg-purple-500"
    },
    {
      id: 4,
      title: "ห้องสมุดดิจิทัล",
      description: "สืบค้นหนังสือและวารสารวิชาการออนไลน์ของวิทยาลัย",
      icon: "📚",
      link: "https://auth.bookdosepath.com/PNT/login", 
      color: "bg-amber-600 group-hover:bg-amber-500"
    },
    {
      id: 5,
      title: "ติดต่อสอบถาม",
      description: "ข้อมูลการติดต่อ เบอร์โทรศัพท์ภายใน และแผนกงานต่างๆ",
      icon: "📞",
      link: "https://www.google.com", 
      color: "bg-cyan-600 group-hover:bg-cyan-500"
    }
  ];

  return (
    <section className="py-16 bg-slate-800 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-white">ระบบทางลัดสำคัญ</h2>
          <p className="mt-2 text-slate-400">เข้าสู่ระบบบริการออนไลน์ต่างๆ ของวิทยาลัยพณิชยการธนบุรีได้ทันที</p>
        </div>

        {/* 2. โครงสร้าง Grid ที่ดึงค่า item.link ไปใช้งานจริง */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shortcuts.map((item) => (
            <a
              key={item.id}
              href={item.link} // <-- ลิงก์จะถูกผูกตรงนี้ เมื่อกดจะเปิดไปตามเว็บที่ตั้งไว้
              target="_blank"  // <-- เพิ่มเพื่อบังคับให้เปิดแท็บใหม่ (New Tab) คนใช้งานจะได้ไม่หลุดออกจากเว็บหลักของเรา
              rel="noopener noreferrer" // <-- ใส่เพื่อความปลอดภัย (Security) เมื่อใช้ target="_blank"
              className="group flex items-start p-5 bg-slate-900/60 rounded-xl border border-slate-700/40 hover:border-slate-600/80 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className={`flex items-center justify-center w-12 h-12 rounded-lg text-2xl text-white font-bold shrink-0 transition-colors duration-300 ${item.color}`}>
                {item.icon}
              </div>

              <div className="ml-4">
                <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}