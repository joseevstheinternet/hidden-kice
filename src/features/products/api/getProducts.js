import { supabase } from "@/lib/supabase";
import { PAGE_SIZE } from "../constants";

// 현재 페이지에 필요한 12개만 조회하고, 전체 개수는 count로 함께 받는다.
export async function getProducts({ page, category, keyword }) {
  if (!supabase) throw new Error("Supabase 환경변수가 설정되지 않았습니다.");

  const from = (page - 1) * PAGE_SIZE;

  let query = supabase
    .from("products")
    .select("id, title, category, price, original_price, discount_rate, image_url", {
      count: "exact",
    })
    .order("id")
    .range(from, from + PAGE_SIZE - 1);

  if (category !== "all") query = query.eq("category", category);
  if (keyword) {
    // %, _ 는 LIKE의 와일드카드라서 글자 그대로 검색되도록 이스케이프한다.
    query = query.ilike("title", `%${keyword.replace(/[\\%_]/g, "\\$&")}%`);
  }

  const { data, count, error } = await query;
  if (error) throw error;

  return { products: data, totalCount: count };
}
