"use client";

import { useState } from "react";
import Pagination from "@/components/ui/Pagination";
import SearchInput from "@/components/ui/SearchInput";
import { useDebounce } from "@/hooks/useDebounce";
import { PAGE_SIZE } from "../constants";
import { useProducts } from "../hooks/useProducts";
import CategoryFilter from "./CategoryFilter";
import ProductGrid from "./ProductGrid";
import styles from "./ProductSection.module.css";

export default function ProductSection() {
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const keyword = useDebounce(search.trim());

  const { products, totalCount, isLoading, error, retry } = useProducts({
    page,
    category,
    keyword,
  });

  // 검색어나 분류가 바뀌면 1페이지부터 다시 보여 준다.
  function handleSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function handleCategory(value) {
    setCategory(value);
    setPage(1);
  }

  function handlePage(value) {
    setPage(value);
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="products" className={`container ${styles.section}`}>
      <h2 className="srOnly">교재 목록</h2>
      <div className={styles.toolbar}>
        <SearchInput value={search} onChange={handleSearch} />
        <CategoryFilter value={category} onChange={handleCategory} />
      </div>

      <ProductGrid
        products={products}
        isLoading={isLoading}
        error={error}
        onRetry={retry}
      />

      <Pagination
        page={page}
        totalPages={Math.ceil(totalCount / PAGE_SIZE)}
        onChange={handlePage}
      />
    </section>
  );
}
