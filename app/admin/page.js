"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import {
  Plus, Edit, Trash2, LogOut, Upload, FileText,
  X, Search, Image as ImageIcon,
  AlertCircle, Check, RefreshCw, Eye
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);
  const [news, setNews] = useState([]);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");

  // Modal/Form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("ประชาสัมพันธ์");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [pdfFile, setPdfFile] = useState(null);

  // Status & Alert
  const [actionLoading, setActionLoading] = useState(false);
  const [alertMsg, setAlertMsg] = useState({ text: "", type: "" });

  // ─── Auth Check + Fetch ───────────────────────────────────────────────────
  useEffect(() => {
    async function checkAuthAndFetch() {
      try {
        const { data: { session: activeSession } } = await supabase.auth.getSession();
        if (!activeSession) {
          router.push("/admin/login");
          return;
        }
        setSession(activeSession);
        await refreshNews();
      } catch (err) {
        showAlert("เกิดข้อผิดพลาดในการโหลดข้อมูล: " + err.message, "error");
      } finally {
        setLoading(false);
      }
    }
    checkAuthAndFetch();
  }, [router]);

  const showAlert = (text, type = "success") => {
    setAlertMsg({ text, type });
    setTimeout(() => setAlertMsg({ text: "", type: "" }), 6000);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  const refreshNews = async () => {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error) setNews(data || []);
  };

  // ─── Storage Upload ───────────────────────────────────────────────────────
  const uploadToStorage = async (file, bucketName, folder = "uploads") => {
    if (!file) return null;
    const ext = file.name.split(".").pop();
    const path = `${folder}/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;

    const { error: upErr } = await supabase.storage.from(bucketName).upload(path, file);
    if (upErr) throw new Error(`Upload failed (${bucketName}): ${upErr.message}`);

    const { data: { publicUrl } } = supabase.storage.from(bucketName).getPublicUrl(path);
    return publicUrl;
  };

  // ─── Modal Open/Close ─────────────────────────────────────────────────────
  const openAddModal = () => {
    setCurrentId(null);
    setTitle(""); setContent(""); setCategory("ประชาสัมพันธ์");
    setImageUrl(""); setImageFile(null);
    setFileUrl(""); setPdfFile(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setCurrentId(item.id);
    setTitle(item.title); setContent(item.content); setCategory(item.category);
    setImageUrl(item.image_url || ""); setImageFile(null);
    setFileUrl(item.file_url || ""); setPdfFile(null);
    setIsModalOpen(true);
  };

  // ─── Save (Create / Update) ───────────────────────────────────────────────
  const handleSave = async (e) => {
    e.preventDefault();
    setActionLoading(true);

    try {
      let finalImageUrl = imageUrl;
      let finalFileUrl = fileUrl;

      // อัปโหลดรูปภาพไป Supabase Storage bucket "news-images"
      if (imageFile) {
        try {
          finalImageUrl = await uploadToStorage(imageFile, "news-images", "banners");
        } catch (storErr) {
          showAlert("⚠️ อัปโหลดรูปภาพไม่สำเร็จ — ตรวจสอบว่ามี Bucket 'news-images' ใน Supabase Storage แล้วกด Save อีกครั้ง", "error");
        }
      }

      // อัปโหลด PDF ไป Supabase Storage bucket "news-files"
      if (pdfFile) {
        try {
          finalFileUrl = await uploadToStorage(pdfFile, "news-files", "documents");
        } catch (storErr) {
          showAlert("⚠️ อัปโหลดเอกสาร PDF ไม่สำเร็จ — ตรวจสอบว่ามี Bucket 'news-files' ใน Supabase Storage", "error");
        }
      }

      const payload = {
        title,
        content,
        category,
        image_url: finalImageUrl || null,
        file_url: finalFileUrl || null,
      };

      if (currentId === null) {
        // CREATE
        const { error } = await supabase.from("news").insert([payload]);
        if (error) throw error;
        showAlert("✓ เพิ่มข่าวประชาสัมพันธ์เรียบร้อยแล้ว!");
      } else {
        // UPDATE
        const { error } = await supabase.from("news").update(payload).eq("id", currentId);
        if (error) throw error;
        showAlert("✓ แก้ไขข้อมูลข่าวเรียบร้อยแล้ว!");
      }

      setIsModalOpen(false);
      await refreshNews();
    } catch (err) {
      showAlert("เกิดข้อผิดพลาด: " + err.message, "error");
    } finally {
      setActionLoading(false);
    }
  };

  // ─── Delete ───────────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm("ยืนยันการลบข่าวนี้? ไม่สามารถย้อนกลับได้")) return;
    try {
      const { error } = await supabase.from("news").delete().eq("id", id);
      if (error) throw error;
      showAlert("✓ ลบข่าวเรียบร้อยแล้ว!");
      await refreshNews();
    } catch (err) {
      showAlert("เกิดข้อผิดพลาดในการลบ: " + err.message, "error");
    }
  };

  // ─── Derived State ────────────────────────────────────────────────────────
  const categories = ["ทั้งหมด", "ประชาสัมพันธ์", "ข่าวกิจกรรม", "ข่าววิชาการ", "จัดซื้อจัดจ้าง"];
  const formCategories = ["ประชาสัมพันธ์", "ข่าวกิจกรรม", "ข่าววิชาการ", "จัดซื้อจัดจ้าง"];

  const filteredNews = news.filter((item) => {
    const matchCat = selectedCategory === "ทั้งหมด" || item.category === selectedCategory;
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString("th-TH", {
        day: "numeric", month: "short", year: "numeric",
        hour: "2-digit", minute: "2-digit"
      });
    } catch { return dateStr; }
  };

  // ─── Loading Screen ───────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center gap-3">
        <RefreshCw className="animate-spin text-blue-500" size={32} />
        <p className="text-sm font-medium">กำลังตรวจสอบสิทธิ์และโหลดข้อมูล...</p>
      </div>
    );
  }

  // ─── Main Render ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10 pb-6 border-b border-slate-800">
          <div>
            <h1 className="text-3xl font-extrabold text-white">แผงควบคุมข่าวสาร</h1>
            <p className="text-slate-400 text-sm mt-1">
              ผู้ใช้งาน: <span className="text-blue-400 font-semibold">{session?.user?.email}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={openAddModal}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-blue-500/20 text-sm transition-colors"
            >
              <Plus size={16} /> เขียนข่าวใหม่
            </button>
            <Link
              href="/"
              className="px-5 py-2.5 bg-slate-900 text-slate-300 font-bold rounded-xl border border-slate-800 hover:border-slate-700 flex items-center gap-2 text-sm transition-colors"
            >
              <Eye size={16} /> ดูหน้าเว็บหลัก
            </Link>
            <button
              onClick={handleLogout}
              className="px-5 py-2.5 bg-slate-900 text-red-400 font-bold rounded-xl border border-slate-800 hover:border-slate-700 flex items-center gap-2 text-sm transition-colors"
            >
              <LogOut size={16} /> ออกจากระบบ
            </button>
          </div>
        </div>

        {/* ── Alert ── */}
        {alertMsg.text && (
          <div className={`mb-6 p-4 rounded-xl border flex items-start gap-3 text-sm ${
            alertMsg.type === "error"
              ? "bg-red-500/10 border-red-500/20 text-red-400"
              : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
          }`}>
            {alertMsg.type === "error" ? <AlertCircle size={18} className="shrink-0 mt-0.5" /> : <Check size={18} className="shrink-0 mt-0.5" />}
            <span>{alertMsg.text}</span>
          </div>
        )}

        {/* ── Search + Category Filter ── */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 bg-slate-900/40 p-4 rounded-2xl border border-slate-800/80">
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  selectedCategory === cat
                    ? "bg-blue-600 border-blue-500 text-white shadow-md shadow-blue-500/25"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อข่าว..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:outline-none rounded-xl pl-10 pr-4 py-2.5 text-sm text-white"
            />
          </div>
        </div>

        {/* ── News Table ── */}
        <div className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-950 border-b border-slate-800 text-slate-400 font-semibold text-xs uppercase tracking-wider">
                  <th className="p-4 pl-6">วันที่</th>
                  <th className="p-4">หมวดหมู่</th>
                  <th className="p-4">หัวข้อข่าว</th>
                  <th className="p-4 text-center">เอกสาร</th>
                  <th className="p-4 pr-6 text-center">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredNews.length > 0 ? (
                  filteredNews.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                      <td className="p-4 pl-6 text-slate-400 text-xs whitespace-nowrap">
                        {formatDate(item.created_at)}
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold rounded-md border border-blue-500/20">
                          {item.category}
                        </span>
                      </td>
                      <td className="p-4 font-semibold text-white max-w-xs truncate">
                        {item.title}
                      </td>
                      <td className="p-4 text-center">
                        {item.file_url ? (
                          <a
                            href={item.file_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex p-1.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                            title="ดาวน์โหลด PDF"
                          >
                            <FileText size={15} />
                          </a>
                        ) : (
                          <span className="text-slate-600 text-xs">—</span>
                        )}
                      </td>
                      <td className="p-4 pr-6">
                        <div className="flex justify-center items-center gap-2">
                          <Link
                            href={`/news/${item.id}`}
                            target="_blank"
                            className="p-2 bg-slate-850 border border-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
                            title="ดูโพสต์หน้าเว็บ"
                          >
                            <Eye size={14} />
                          </Link>
                          <button
                            onClick={() => openEditModal(item)}
                            className="p-2 bg-slate-850 border border-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
                            title="แก้ไขข่าว"
                          >
                            <Edit size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(item.id)}
                            className="p-2 bg-red-500/10 border border-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                            title="ลบข่าว"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-16 text-center text-slate-500 text-sm">
                      {news.length === 0
                        ? "ยังไม่มีข่าวสารในระบบ — กดปุ่ม 'เขียนข่าวใหม่' เพื่อเริ่มต้น"
                        : "ไม่พบข่าวที่ตรงกับเงื่อนไขการค้นหา"}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          {filteredNews.length > 0 && (
            <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 text-xs text-slate-500">
              แสดง {filteredNews.length} จาก {news.length} รายการ
            </div>
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          CRUD Modal Form
      ══════════════════════════════════════════ */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 bg-slate-950/85 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl mb-16">

            {/* Modal Header */}
            <div className="flex justify-between items-center pb-5 border-b border-slate-800 mb-6">
              <h2 className="text-xl font-bold text-white">
                {currentId === null ? "✏️ เขียนข่าวประชาสัมพันธ์ใหม่" : "📝 แก้ไขข่าวประชาสัมพันธ์"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 bg-slate-950 border border-slate-800 text-slate-400 hover:text-white rounded-xl transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSave} className="space-y-6">

              {/* Title */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  หัวข้อข่าว (Title) *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="พิมพ์หัวข้อข่าวสาร..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white transition-colors"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  หมวดหมู่ข่าว *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white transition-colors"
                >
                  {formCategories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Content */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  เนื้อหาข่าว (Content) *
                </label>
                <textarea
                  rows={6}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="รายละเอียดของข่าวสาร..."
                  className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white resize-none transition-colors"
                />
              </div>

              {/* Image Section */}
              <div className="border-t border-slate-800 pt-6">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <ImageIcon size={15} className="text-blue-400" /> รูปภาพแบนเนอร์ข่าว
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">กรอก URL รูปภาพโดยตรง</label>
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">หรือ อัปโหลดไฟล์รูปภาพ</label>
                    <label className="flex items-center justify-center gap-2 w-full bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-400 hover:text-white cursor-pointer transition-colors">
                      <Upload size={15} />
                      <span className="truncate max-w-[160px]">
                        {imageFile ? imageFile.name : "เลือกไฟล์รูปภาพ (.jpg, .png)"}
                      </span>
                      <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="hidden" />
                    </label>
                  </div>
                </div>
                {/* Preview */}
                {(imageUrl || imageFile) && (
                  <div className="mt-3 flex items-center gap-3">
                    {imageUrl && (
                      <img src={imageUrl} alt="preview" className="w-20 h-14 object-cover rounded-lg border border-slate-700" />
                    )}
                    <p className="text-xs text-slate-500">
                      {imageFile ? `ไฟล์ที่เลือก: ${imageFile.name}` : "URL รูปภาพที่กรอก"}
                    </p>
                    <button type="button" onClick={() => { setImageUrl(""); setImageFile(null); }} className="ml-auto text-red-400 hover:text-red-300 text-xs">ล้าง</button>
                  </div>
                )}
              </div>

              {/* PDF Section */}
              <div className="border-t border-slate-800 pt-6">
                <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                  <FileText size={15} className="text-red-400" /> เอกสารแนบ PDF (ถ้ามี)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">กรอก URL ไฟล์ PDF โดยตรง</label>
                    <input
                      type="url"
                      value={fileUrl}
                      onChange={(e) => setFileUrl(e.target.value)}
                      placeholder="https://...document.pdf"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-white transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-2">หรือ อัปโหลดไฟล์ PDF</label>
                    <label className="flex items-center justify-center gap-2 w-full bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-400 hover:text-white cursor-pointer transition-colors">
                      <Upload size={15} />
                      <span className="truncate max-w-[160px]">
                        {pdfFile ? pdfFile.name : "เลือกไฟล์ PDF"}
                      </span>
                      <input type="file" accept=".pdf" onChange={(e) => setPdfFile(e.target.files[0])} className="hidden" />
                    </label>
                  </div>
                </div>
                {(fileUrl || pdfFile) && (
                  <div className="mt-3 flex items-center gap-3">
                    <FileText size={16} className="text-red-400" />
                    <p className="text-xs text-slate-500">
                      {pdfFile ? `ไฟล์: ${pdfFile.name}` : "PDF URL ที่กรอก"}
                    </p>
                    <button type="button" onClick={() => { setFileUrl(""); setPdfFile(null); }} className="ml-auto text-red-400 hover:text-red-300 text-xs">ล้าง</button>
                  </div>
                )}
              </div>

              {/* Submit */}
              <div className="border-t border-slate-800 pt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-3 bg-slate-950 border border-slate-800 hover:bg-slate-850 text-slate-400 hover:text-white font-bold rounded-xl text-sm transition-colors"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold rounded-xl text-sm shadow-md shadow-blue-500/10 transition-colors flex items-center gap-2"
                >
                  {actionLoading ? (
                    <><RefreshCw size={15} className="animate-spin" /> กำลังบันทึก...</>
                  ) : (
                    <><Check size={15} /> บันทึกข่าว</>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
