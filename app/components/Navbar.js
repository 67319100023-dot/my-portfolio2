"use client"; // จำเป็นต้องใส่เพราะมีการใช้ useState สำหรับควบคุมเปิด/ปิดเมนูบนมือถือ

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  // State สำหรับควบคุมการเปิด-ปิดเมนูบนหน้าจอมือถือ
  const [isOpen, setIsOpen] = useState(false);

  // ข้อมูลเมนูนำทาง เพื่อนำไป .map() ใช้งานซ้ำได้ง่าย
  const menuItems = [
    { name: "หน้าแรก", href: "/" },
    { name: "เกี่ยวกับวิทยาลัย", href: "/about" },
    { name: "ข่าวประชาสัมพันธ์", href: "/news" },
    { name: "บุคลากร", href: "/staff" },
    { name: "แผนกวิชา", href: "/departments" },
    { name: "ติดต่อเรา", href: "/contact" },
  ];

  return (
    <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 backdrop-blur-md bg-slate-900/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* 1. ส่วนโลโก้และชื่อวิทยาลัย */}
          <div className="flex-shrink-0 flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-3 group">
              {/* ตราสัญลักษณ์จำลอง (สามารถเปลี่ยนเป็นแท็ก <img /> ใส่โลโก้จริงได้) */}
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold text-white group-hover:bg-blue-500 transition-colors">
                พ.ธ.
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-tight tracking-wide">
                  พณิชยการธนบุรี
                </span>
                <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">
                  TCC Official
                </span>
              </div>
            </Link>
          </div>

          {/* 2. เมนูสำหรับหน้าจอคอมพิวเตอร์ (Desktop Menu) */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-1">
              {menuItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all duration-200"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* 3. ปุ่ม Hamburger สำหรับมือถือ (Mobile Menu Button) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">เปิดเมนูหลัก</span>
              {/* เปลี่ยนไอคอนตาม State ถ้าเปิดอยู่เป็นกากบาท (X) ถ้าปิดอยู่เป็นสามขีด (☰) */}
              {isOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* 4. เมนูกางลงมาสำหรับหน้าจอมือถือ (Mobile Menu) */}
      <div className={`${isOpen ? "block" : "hidden"} md:hidden bg-slate-900 border-b border-slate-800`} id="mobile-menu">
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              onClick={() => setIsOpen(false)} // เมื่อกดคลิกเลือกลิงก์ ให้ปิดแถบเมนูทันที
              className="block px-4 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}