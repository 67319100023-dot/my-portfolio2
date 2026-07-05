import Link from "next/link";

export default function Footer() {
  // ปีปัจจุบันสำหรับใส่ใน Copyright 
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* โครงสร้าง Grid 4 คอลัมน์บนจอใหญ่ และ 1 คอลัมน์บนมือถือ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* คอลัมน์ที่ 1: ข้อมูลและตราวิทยาลัย */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-white font-bold text-lg">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-sm">
                พ.ธ.
              </div>
              <span>พณิชยการธนบุรี</span>
            </div>
            <p className="text-sm leading-relaxed">
              วิทยาลัยพณิชยการธนบุรี มุ่งมั่นผลิตกำลังคนอาชีวศึกษาให้มีสมรรถนะสูง มีคุณธรรม จริยธรรม และก้าวทันเทคโนโลยี
            </p>
          </div>

          {/* คอลัมน์ที่ 2: ลิงก์ภายในเว็บ (Quick Links) */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">ลิงก์ภายใน</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">เกี่ยวกับวิทยาลัย</Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-blue-400 transition-colors">ข่าวประชาสัมพันธ์</Link>
              </li>
              <li>
                <Link href="/departments" className="hover:text-blue-400 transition-colors">แผนกวิชาที่เปิดสอน</Link>
              </li>
              <li>
                <Link href="/staff" className="hover:text-blue-400 transition-colors">บุคลากรและคณาจารย์</Link>
              </li>
            </ul>
          </div>

          {/* คอลัมน์ที่ 3: ลิงก์หน่วยงานภายนอกที่สำคัญ */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">หน่วยงานที่เกี่ยวข้อง</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="https://www.vec.go.th" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                  สำนักงานคณะกรรมการการอาชีวศึกษา
                </a>
              </li>
              <li>
                <a href="https://www.moe.go.th" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">
                  กระทรวงศึกษาธิการ
                </a>
              </li>
            </ul>
          </div>

          {/* คอลัมน์ที่ 4: ข้อมูลติดต่อ (Contact Info) */}
          <div className="space-y-3 text-sm">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-1">ติดต่อเรา</h3>
            <p className="flex items-start">
              <span className="mr-2">📍</span>
              <span>วิทยาลัยพณิชยการธนบุรี เลขที่ 28 ซอยพาณิชยการธนบุรี แขวงวัดท่าพระ เขตบางกอกใหญ่ กรุงเทพฯ 10600</span>
            </p>
            <p className="flex items-center">
              <span className="mr-2">📞</span>
              <span>02-XXX-XXXX</span>
            </p>
            <p className="flex items-center">
              <span className="mr-2">✉️</span>
              <span>info@thonburi.ac.th</span>
            </p>
          </div>

        </div>

        {/* เส้นคั่นแถบล่างสุด */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs">
          <p>
            &copy; {currentYear} Thonburi College of Commerce. All rights reserved.
          </p>
          <p className="mt-2 sm:mt-0 text-slate-600">
            Designed & Developed by Sirapop Klysuban
          </p>
        </div>

      </div>
    </footer>
  );
}