"use client";

import { BookOpen, Award, Shield, Target, Compass, Sparkles } from "lucide-react";

export default function AboutPage() {
  const vision = "มุ่งมั่นพัฒนาวิชาชีพ เทคโนโลยีล้ำหน้า เชิดชูคุณธรรม";
  
  const missions = [
    "จัดการศึกษาด้านวิชาชีพให้มีคุณภาพสูงและได้มาตรฐานระดับสากล",
    "พัฒนาผู้เรียนให้มีสมรรถนะตรงตามความต้องการของตลาดงานและยุคเทคโนโลยีเปลี่ยนผ่าน",
    "ส่งเสริมคุณธรรม จริยธรรม วินัย และจรรยาบรรณวิชาชีพให้กับผู้เรียน",
    "สร้างเครือข่ายความร่วมมือกับภาครัฐและภาคเอกชนเพื่อเสริมสร้างการเรียนรู้จากประสบการณ์จริง"
  ];

  const values = [
    {
      title: "วิสัยทัศน์ (Vision)",
      desc: "เป็นผู้นำด้านการศึกษาวิชาชีพพณิชยการและการจัดการธุรกิจดิจิทัลที่ได้มาตรฐาน",
      icon: Target,
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "อัตลักษณ์ (Identity)",
      desc: "ทักษะเยี่ยม เปี่ยมคุณธรรม เลิศล้ำบริการ ประสานชุมชน",
      icon: Award,
      color: "from-cyan-500 to-blue-600"
    },
    {
      title: "เอกลักษณ์ (Uniqueness)",
      desc: "สถาบันการศึกษาพณิชยการที่มีระบบบริการดิจิทัลและการจัดการธุรกิจที่โดดเด่น",
      icon: Shield,
      color: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12">
      {/* Hero section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative">
        <div className="absolute inset-0 bg-blue-600/10 blur-[120px] rounded-full w-96 h-96 mx-auto -top-10" />
        <div className="relative">
          <span className="px-3 py-1 text-xs font-semibold bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20 inline-flex items-center gap-1.5 mb-4">
            <Sparkles size={14} /> เกี่ยวกับวิทยาลัย
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            วิทยาลัยพณิชยการธนบุรี
          </h1>
          <p className="mt-4 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            "{vision}"
          </p>
        </div>
      </div>

      {/* History and details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-3">
              <BookOpen className="text-blue-500" /> ประวัติความเป็นมา
            </h2>
            <p className="text-slate-300 leading-relaxed text-justify">
              วิทยาลัยพณิชยการธนบุรี สังกัดสำนักงานคณะกรรมการการอาชีวศึกษา กระทรวงศึกษาธิการ ได้รับการจัดตั้งขึ้นเพื่อผลิตกำลังคนในสาขาวิชาพณิชยการ การบัญชี การตลาด เลขานุการ คอมพิวเตอร์ธุรกิจ และการจัดการธุรกิจท่องเที่ยว เพื่อป้อนสู่ระบบเศรษฐกิจของประเทศ
            </p>
            <p className="text-slate-300 leading-relaxed text-justify">
              ตลอดระยะเวลาหลายทศวรรษที่ผ่านมา วิทยาลัยได้มุ่งเน้นการปฏิรูปนวัตกรรมการเรียนรู้ เพื่อให้นักศึกษาได้รับความรู้เชิงลึก ประสบการณ์จริง มีคุณธรรมจริยธรรม และทักษะวิชาชีพที่ก้าวทันต่อโลกในยุคปัจจุบัน
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800/80 group">
            <img 
              src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000" 
              alt="Building Image" 
              className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-sm font-semibold text-blue-400">ก่อตั้งเพื่อสังคมอาชีวศึกษา</p>
              <p className="text-lg font-bold text-white">พัฒนาทักษะวิชาชีพเชิงพาณิชย์และเทคโนโลยี</p>
            </div>
          </div>
        </div>
      </div>

      {/* Vision, Identity, Uniqueness Grid */}
      <div className="bg-slate-900/50 border-y border-slate-900 py-20 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-slate-900/80 border border-slate-800/60 p-8 rounded-2xl shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${val.color} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity`} />
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${val.color} flex items-center justify-center text-white mb-6 shadow-md`}>
                    <IconComp size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{val.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-sm">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Missions Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-800/80 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-600" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-3xl font-bold text-white flex items-center gap-2">
                <Compass className="text-blue-500 animate-spin-slow" /> พันธกิจหลัก
              </h2>
              <p className="text-slate-400">
                แนวทางในการดำเนินงานและขับเคลื่อนคุณภาพการศึกษาของวิทยาลัย เพื่อบรรลุเป้าหมายการพัฒนาสูงสุด
              </p>
            </div>
            <div className="lg:col-span-2 space-y-4">
              {missions.map((mission, idx) => (
                <div key={idx} className="flex items-start gap-4 p-3 hover:bg-slate-800/40 rounded-xl transition-colors duration-200">
                  <div className="w-6 h-6 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-slate-300 leading-relaxed">{mission}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
