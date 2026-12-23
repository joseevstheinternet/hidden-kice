import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// 환경변수가 없어도 빌드는 되고, 화면에서 에러 안내가 보이도록 null로 둔다.
export const supabase = url && key ? createClient(url, key) : null;
