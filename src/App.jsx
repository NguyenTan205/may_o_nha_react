import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";

export default function App() {
  return (
    <Router>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: 20 }}>
        <header style={{ display: "flex", justifyContent: "space-between" }}>
          <h1>Clothing - Quản lý sản phẩm</h1>
          <Link to="/">Danh sách</Link>
        </header>

        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/edit/:id" element={<ProductForm />} />
        </Routes>
      </div>
    </Router>
  );
}
