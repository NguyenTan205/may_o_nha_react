import React, { useEffect, useState } from "react";
import { fetchProducts, fetchCategories } from "../api/api";
import SearchBar from "./SearchBar";
import ProductTable from "./ProductTable";

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [qName, setQName] = useState("");
    const [qCat, setQCat] = useState("");

    useEffect(() => {
        load();
    }, []);

    async function load() {
        const [p, c] = await Promise.all([fetchProducts(), fetchCategories()]);
        setProducts(p);
        setCategories(c);
    }

    const filtered = products
        .filter((p) => {
            const matchName = qName.trim() === "" || p.name.toLowerCase().includes(qName.toLowerCase());
            const matchCat = qCat === "" || String(p.categoryId) === String(qCat);
            return matchName && matchCat;
        })
        .sort((a, b) => b.quantity - a.quantity); // giảm dần

    return (
        <div>
            <h2>Danh sách sản phẩm</h2>
            <SearchBar qName={qName} setQName={setQName} qCat={qCat} setQCat={setQCat} categories={categories} />
            <ProductTable products={filtered} categories={categories} />
        </div>
    );
}
