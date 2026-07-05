"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, Globe, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  const contactInfos = [
    {
      icon: MapPin,
      title: "ที่ตั้งและที่อยู่",
      details: ["วิทยาลัยพณิชยการธนบุรี เลขที่ 28 ซอยพาณิชยการธนบุรี", "แขวงวัดท่าพระ เขตบางกอกใหญ่ กรุงเทพฯ 10600"],
      color: "text-blue-500 bg-blue-500/10 border-blue-500/20"
    },
    {
      icon: Phone,
      title: "เบอร์โทรศัพท์ติดต่อ",
      details: ["โทร: 02-467-0504", "แฟกซ์: 02-467-3315"],
      color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20"
    },
    {
      icon: Mail,
      title: "อีเมลประชาสัมพันธ์",
      details: ["info@panitthon.ac.th", "saraban@panitthon.ac.th"],
      color: "text-purple-500 bg-purple-500/10 border-purple-500/20"
    },
    {
      icon: Clock,
      title: "เวลาทำการ",
      details: ["วันจันทร์ - วันศุกร์", "08.00 น. - 16.30 น. (เว้นวันหยุดราชการ)"],
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative">
        <div className="absolute inset-0 bg-blue-600/10 blur-[120px] rounded-full w-96 h-96 mx-auto -top-10" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight relative">
          ติดต่อสอบถาม
        </h1>
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
          หากมีข้อสงสัยเกี่ยวกับการสมัครเรียน การฝึกงาน หรือข้อมูลด้านวิชาการของวิทยาลัยพณิชยการธนบุรี สามารถติดต่อฝ่ายงานที่เกี่ยวข้องได้ทันที
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details Column */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfos.map((info, idx) => {
              const IconComp = info.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-slate-900 border border-slate-800/80 p-6 rounded-2xl flex gap-4 hover:border-slate-700 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${info.color}`}>
                    <IconComp size={22} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-md font-bold text-white">{info.title}</h3>
                    {info.details.map((line, lIdx) => (
                      <p key={lIdx} className="text-sm text-slate-400">{line}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-2">
            <div className="bg-slate-900 border border-slate-800/80 rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 blur-3xl rounded-full" />
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <MessageSquare className="text-blue-500" /> ส่งข้อความถึงเรา
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6 relative">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">ชื่อ-นามสกุล ของท่าน</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                      placeholder="สมชาย ใจดี"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">อีเมลติดต่อกลับ</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                      placeholder="somchai@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">หัวข้อเรื่อง</label>
                  <input 
                    type="text" 
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                    placeholder="สอบถามเรื่องการสมัครเรียน ปวส."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">รายละเอียดข้อความ</label>
                  <textarea 
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors resize-none"
                    placeholder="พิมพ์รายละเอียดของท่านที่ต้องการสอบถาม..."
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={status === "sending"}
                  className="w-full md:w-auto px-8 py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                >
                  {status === "sending" ? "กำลังส่ง..." : "ส่งข้อความ"} <Send size={16} />
                </button>

                {status === "success" && (
                  <p className="text-emerald-400 text-sm font-semibold animate-pulse">
                    ✓ ส่งข้อความของท่านเรียบร้อยแล้ว เจ้าหน้าที่จะติดต่อกลับโดยเร็วที่สุด
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Map Embed Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 border border-slate-800/80 rounded-3xl overflow-hidden p-3 shadow-2xl">
          <div className="rounded-2xl overflow-hidden h-[450px] relative bg-slate-950">
            {/* Google Map Embed for Panitthon College */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m12!1m3!1d3875.9221590459345!2d100.47952861530948!3d13.723194090365774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e29864ad34091b%3A0xc3fa94bb152a5c81!2z4Lin4Li04LiX4Lii4Liy4Lil4Lix4Lii4Lie4LiT4Li04LiK4Lii4Liy4LiB4Liy4Lij4LiY4LiZ4Li44Lij4Li1!5e0!3m2!1sth!2sth!4v1657000000000!5m2!1sth!2sth" 
              className="w-full h-full border-0 absolute inset-0 opacity-85 hover:opacity-100 transition-opacity" 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
