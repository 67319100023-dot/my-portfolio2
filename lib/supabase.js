import { createClient } from '@supabase/supabase-js';

// ดึงค่าตัวแปรสิ่งแวดล้อมจาก .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "⚠️ Supabase credentials missing! ตรวจสอบไฟล์ .env.local ว่ามีตัวแปร:\n" +
    "  NEXT_PUBLIC_SUPABASE_URL=...\n" +
    "  NEXT_PUBLIC_SUPABASE_ANON_KEY=..."
  );
}

// สร้าง Supabase Client instance เดียวที่ใช้ร่วมกันทั้งแอป
export const supabase = createClient(
  supabaseUrl || "",
  supabaseAnonKey || ""
);
