"use client";

import { useState } from "react";
import { Mail, Phone, Award, Users, BookOpen, Layers } from "lucide-react";

export default function StaffPage() {
  const [activeTab, setActiveTab] = useState("exec"); // exec, accounting, marketing, computer, office

  const staffData = {
    exec: [
      {
        name: "ดร.สมชาย รักดี",
        position: "ผู้อำนวยการวิทยาลัยพณิชยการธนบุรี",
        department: "ฝ่ายบริหารวิทยาลัย",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
        email: "somchai.dir@panitthon.ac.th"
      },
      {
        name: "นางสาวศิริพร งามขำ",
        position: "รองผู้อำนวยการฝ่ายวิชาการ",
        department: "ฝ่ายวิชาการ",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400",
        email: "siriporn.ac@panitthon.ac.th"
      },
      {
        name: "นายทวีศักดิ์ ชูใจ",
        position: "รองผู้อำนวยการฝ่ายพัฒนากิจการนักเรียนนักศึกษา",
        department: "ฝ่ายพัฒนากิจการฯ",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400",
        email: "taweesak.sd@panitthon.ac.th"
      },
      {
        name: "นางอรทัย มีสุข",
        position: "รองผู้อำนวยการฝ่ายบริหารทรัพยากร",
        department: "ฝ่ายบริหารทรัพยากร",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400",
        email: "orathai.am@panitthon.ac.th"
      }
    ],
    accounting: [
      {
        name: "นางพิศมัย กุลดี",
        position: "หัวหน้าแผนกวิชาการบัญชี",
        department: "แผนกวิชาการบัญชี",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
        email: "phitsamai.acct@panitthon.ac.th"
      },
      {
        name: "นายณรงค์ศักดิ์ สุขสำราญ",
        position: "ครูประจำแผนกวิชาการบัญชี",
        department: "แผนกวิชาการบัญชี",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
        email: "narongsak.acct@panitthon.ac.th"
      }
    ],
    marketing: [
      {
        name: "นายวรานนท์ รุ่งเรือง",
        position: "หัวหน้าแผนกวิชาการตลาด",
        department: "แผนกวิชาการตลาด",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400",
        email: "waranon.mktg@panitthon.ac.th"
      },
      {
        name: "นางวิภาวรรณ แสงอรุณ",
        position: "ครูประจำแผนกวิชาการตลาด",
        department: "แผนกวิชาการตลาด",
        image: "https://images.unsplash.com/photo-1554784803-337c70c0003e?q=80&w=400",
        email: "wipawan.mktg@panitthon.ac.th"
      }
    ],
    computer: [
      {
        name: "นายสิรภพ ใสขยัน",
        position: "หัวหน้าแผนกวิชาคอมพิวเตอร์ธุรกิจ",
        department: "แผนกวิชาคอมพิวเตอร์ธุรกิจ",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400",
        email: "sirapop.comp@panitthon.ac.th"
      },
      {
        name: "นางสาวศิริลักษณ์ ใจสู้",
        position: "ครูประจำแผนกวิชาคอมพิวเตอร์ธุรกิจ",
        department: "แผนกวิชาคอมพิวเตอร์ธุรกิจ",
        image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=400",
        email: "sirilak.comp@panitthon.ac.th"
      }
    ],
    office: [
      {
        name: "นางมณีรัตน์ วงศ์เทวา",
        position: "หัวหน้าแผนกวิชาการเลขานุการ",
        department: "แผนกวิชาการเลขานุการ",
        image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=400",
        email: "maneerat.sec@panitthon.ac.th"
      }
    ]
  };

  const tabs = [
    { id: "exec", label: "คณะผู้บริหาร" },
    { id: "accounting", label: "แผนกวิชาการบัญชี" },
    { id: "marketing", label: "แผนกวิชาการตลาด" },
    { id: "computer", label: "แผนกคอมพิวเตอร์ธุรกิจ" },
    { id: "office", label: "แผนกวิชาการเลขานุการ" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative">
        <div className="absolute inset-0 bg-blue-600/10 blur-[120px] rounded-full w-96 h-96 mx-auto -top-10" />
        <span className="px-3 py-1 text-xs font-semibold bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20 inline-flex items-center gap-1.5 mb-4">
          <Users size={14} /> ทำเนียบบุคลากร
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight relative">
          คณะผู้บริหารและคณาจารย์
        </h1>
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
          บุคลากรผู้ทรงคุณวุฒิและมีความเชี่ยวชาญวิชาชีพเฉพาะทาง มุ่งมั่นจัดการเรียนรู้และขับเคลื่อนความสำเร็จของวิทยาลัยพณิชยการธนบุรี
        </p>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center items-center gap-2.5 mt-10">
          {tabs.map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
                activeTab === tab.id 
                  ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/25" 
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Staff Members */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {staffData[activeTab]?.map((person, idx) => (
            <div 
              key={idx}
              className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-slate-700/80 transition-all duration-300 flex flex-col group"
            >
              {/* Photo */}
              <div className="relative h-64 overflow-hidden bg-slate-950">
                <img 
                  src={person.image} 
                  alt={person.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <span className="absolute bottom-4 left-4 text-xs font-bold text-blue-400 bg-slate-900/90 px-3 py-1 rounded-full border border-slate-750">
                  {person.department}
                </span>
              </div>

              {/* Info */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {person.name}
                  </h3>
                  <p className="text-sm text-slate-400 min-h-[40px] leading-relaxed">
                    {person.position}
                  </p>
                </div>

                {/* Actions / Mail Button */}
                <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
                  <a 
                    href={`mailto:${person.email}`} 
                    className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                  >
                    <Mail size={14} className="text-blue-500" /> {person.email}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
