"use client";

import { useState } from "react";
import { 
  Coins, 
  Laptop, 
  Share2, 
  FileText, 
  Truck, 
  Languages, 
  Compass, 
  BookOpen, 
  Layers 
} from "lucide-react";

export default function DepartmentsPage() {
  const [levelFilter, setLevelFilter] = useState("all"); // all, vocational, high-vocational

  const departments = [
    {
      id: "acct",
      name: "สาขาวิชาการบัญชี",
      english: "Department of Accounting",
      icon: Coins,
      levels: ["ปวช.", "ปวส."],
      description: "มุ่งเน้นการจัดการเรียนการสอนด้านการบันทึกบัญชี การวิเคราะห์งบการเงิน ระบบภาษีอากร และการใช้โปรแกรมบัญชีสำเร็จรูปเพื่อตอบสนองตลาดงานยุคดิจิทัล",
      color: "from-blue-500 to-indigo-600",
      skills: ["โปรแกรมสำเร็จรูปบัญชี", "วางแผนภาษี", "ตรวจสอบภายใน"]
    },
    {
      id: "mktg",
      name: "สาขาวิชาการตลาดดิจิทัล",
      english: "Department of Digital Marketing",
      icon: Share2,
      levels: ["ปวช.", "ปวส."],
      description: "พัฒนากำลังคนสู่การเป็นนักการตลาดสมัยใหม่ มุ่งเน้น Content Creation, E-commerce, การยิงโฆษณาออนไลน์ และวิเคราะห์พฤติกรรมผู้บริโภค",
      color: "from-cyan-500 to-blue-600",
      skills: ["Social Media Marketing", "SEO/SEM", "Content Creation"]
    },
    {
      id: "comp",
      name: "สาขาวิชาคอมพิวเตอร์ธุรกิจ / เทคโนโลยีสารสนเทศ",
      english: "Department of Business Computer and IT",
      icon: Laptop,
      levels: ["ปวช.", "ปวส."],
      description: "ศึกษาการพัฒนาระบบเทคโนโลยีสารสนเทศ การพัฒนาเว็บแอปพลิเคชัน การประยุกต์ใช้ AI ในธุรกิจ และการบริหารฐานข้อมูลองค์กร",
      color: "from-purple-500 to-pink-600",
      skills: ["Web Development", "AI Prompt Engineering", "Database Management"]
    },
    {
      id: "sec",
      name: "สาขาวิชาการเลขานุการและการจัดการสำนักงาน",
      english: "Department of Office Administration",
      icon: FileText,
      levels: ["ปวช.", "ปวส."],
      description: "พัฒนาทักษะด้านการจัดการเอกสาร งานประชุมประสานงาน การสื่อสารองค์กร และระบบบริหารจัดการสำนักงานอัตโนมัติแบบครบวงจร",
      color: "from-amber-500 to-orange-600",
      skills: ["Office Automation", "Executive Support", "Business Writing"]
    },
    {
      id: "logi",
      name: "สาขาวิชาการจัดการโลจิสติกส์และซัพพลายเชน",
      english: "Department of Logistics and Supply Chain",
      icon: Truck,
      levels: ["ปวส."],
      description: "เรียนรู้ระบบคลังสินค้า การขนส่งต่อเนื่องหลายรูปแบบ การจัดการห่วงโซ่อุปทานระหว่างประเทศ และการประยุกต์ใช้เทคโนโลยีบาร์โค้ดและ RFID",
      color: "from-emerald-500 to-teal-600",
      skills: ["Warehouse Operations", "Supply Chain Analytics", "Distribution Management"]
    },
    {
      id: "lang",
      name: "สาขาวิชาภาษาต่างประเทศธุรกิจ",
      english: "Department of Business Foreign Languages",
      icon: Languages,
      levels: ["ปวช.", "ปวส."],
      description: "เสริมสร้างทักษะภาษาอังกฤษและภาษาจีนเพื่อธุรกิจ การแปลเอกสารสัญญา การบริการลูกค้าข้ามวัฒนธรรม และทักษะการเจรจาต่อรองทางการค้า",
      color: "from-red-500 to-rose-600",
      skills: ["Business English", "Business Chinese", "Cross-cultural Comm."]
    }
  ];

  const filteredDeps = departments.filter((dep) => {
    if (levelFilter === "all") return true;
    if (levelFilter === "vocational") return dep.levels.includes("ปวช.");
    if (levelFilter === "high-vocational") return dep.levels.includes("ปวส.");
    return true;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative">
        <div className="absolute inset-0 bg-blue-600/10 blur-[120px] rounded-full w-96 h-96 mx-auto -top-10" />
        <span className="px-3 py-1 text-xs font-semibold bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20 inline-flex items-center gap-1.5 mb-4">
          <Layers size={14} /> หลักสูตรการสอน
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight relative">
          แผนกวิชาที่เปิดสอน
        </h1>
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
          วิทยาลัยพณิชยการธนบุรีมุ่งส่งเสริมทักษะวิชาชีพ ทั้งในหลักสูตรระดับประกาศนียบัตรวิชาชีพ (ปวช.) และระดับประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)
        </p>

        {/* Filter Controls */}
        <div className="flex justify-center items-center gap-3 mt-10">
          <button 
            onClick={() => setLevelFilter("all")}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
              levelFilter === "all" 
                ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/25" 
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            ทั้งหมด
          </button>
          <button 
            onClick={() => setLevelFilter("vocational")}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
              levelFilter === "vocational" 
                ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/25" 
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            ระดับ ปวช.
          </button>
          <button 
            onClick={() => setLevelFilter("high-vocational")}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
              levelFilter === "high-vocational" 
                ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/25" 
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            ระดับ ปวส.
          </button>
        </div>
      </div>

      {/* Grid List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDeps.map((dep) => {
            const IconComp = dep.icon;
            return (
              <div 
                key={dep.id}
                className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col group hover:border-slate-700/80"
              >
                {/* Visual Header */}
                <div className="p-6 pb-2">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${dep.color} flex items-center justify-center text-white shadow-lg`}>
                      <IconComp size={24} />
                    </div>
                    <div className="flex gap-1.5">
                      {dep.levels.map((lvl, lIdx) => (
                        <span 
                          key={lIdx}
                          className="px-2.5 py-1 text-xs font-bold bg-slate-850 text-blue-400 rounded-md border border-slate-700/40"
                        >
                          {lvl}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {dep.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 tracking-wider uppercase font-medium">{dep.english}</p>
                </div>

                {/* Body Content */}
                <div className="p-6 pt-2 flex-1 flex flex-col justify-between space-y-6">
                  <p className="text-sm text-slate-400 leading-relaxed text-justify">
                    {dep.description}
                  </p>

                  <div className="space-y-2.5">
                    <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">ทักษะที่จะได้รับ</p>
                    <div className="flex flex-wrap gap-2">
                      {dep.skills.map((skill, sIdx) => (
                        <span 
                          key={sIdx} 
                          className="text-xs bg-slate-950 text-slate-400 px-3 py-1.5 rounded-lg border border-slate-850 font-medium"
                        >
                          ✓ {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-6 py-4 bg-slate-900 border-t border-slate-800/60 flex items-center justify-between text-xs">
                  <span className="text-slate-500">หลักสูตรปรับปรุงปีการศึกษา 2568</span>
                  <a href="/contact" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                    สอบถามการเรียนต่อ →
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
