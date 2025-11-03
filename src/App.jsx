import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  return (
    <Router>
      <div className="container my-4">
        <header className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="text-primary">Quản lý sản phẩm</h1>
        </header>

        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/edit/:id" element={<ProductForm />} />
        </Routes>
      </div>
    </Router>
  );
}
