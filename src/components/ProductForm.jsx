import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProduct, fetchCategories, updateProduct } from "../api/api";
import { formatToDDMMYYYY, parseDDMMYYYYtoISO } from "../utils/date";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function ProductForm() {
    const { id } = useParams();
    const nav = useNavigate();

    const [categories, setCategories] = useState([]);
    const [form, setForm] = useState({
        id: "",
        name: "",
        importDate: "",
        quantity: "",
        categoryId: ""
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        (async () => {
            const [prod, cats] = await Promise.all([fetchProduct(id), fetchCategories()]);
            setCategories(cats);
            setForm({
                id: prod.id,
                name: prod.name,
                importDate: formatToDDMMYYYY(prod.importDate),
                quantity: String(prod.quantity),
                categoryId: String(prod.categoryId)
            });
        })();
    }, [id]);

    function validate() {
        const e = {};
        if (!form.name.trim()) e.name = "Tên sản phẩm bắt buộc";
        else if (form.name.length > 100) e.name = "Tên không vượt quá 100 ký tự";

        try {
            const iso = parseDDMMYYYYtoISO(form.importDate);
            const d = new Date(iso);
            const now = new Date();
            if (isNaN(d.getTime())) e.importDate = "Ngày không hợp lệ";
            else if (d > now) e.importDate = "Ngày nhập không được lớn hơn ngày hiện tại";
        } catch {
            e.importDate = "Ngày không hợp lệ";
        }

        const qty = Number(form.quantity);
        if (!Number.isInteger(qty) || qty <= 0) e.quantity = "Số lượng phải là số nguyên > 0";

        if (!form.categoryId) e.categoryId = "Vui lòng chọn thể loại";

        setErrors(e);
        return Object.keys(e).length === 0;
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (!validate()) return;

        const payload = {
            id: form.id,
            name: form.name,
            importDate: parseDDMMYYYYtoISO(form.importDate),
            quantity: Number(form.quantity),
            categoryId: Number(form.categoryId)
        };
        await updateProduct(form.id, payload);
        alert("✅ Cập nhật thành công!");
        nav("/");
    }

    return (
        <div className="container mt-4">
            <div className="card shadow-lg border-0">
                <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center">
                    <h4 className="mb-0">
                        <i className="bi bi-pencil-square me-2"></i>
                        Cập nhật sản phẩm: {form.id}
                    </h4>
                    <button
                        type="button"
                        className="btn btn-outline-light btn-sm"
                        onClick={() => nav("/")}
                    >
                        <i className="bi bi-arrow-left"></i> Quay lại
                    </button>
                </div>

                <div className="card-body">
                    <form onSubmit={handleSubmit} className="row g-3">
                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Mã sản phẩm</label>
                            <input
                                type="text"
                                className="form-control"
                                value={form.id}
                                disabled
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Tên sản phẩm</label>
                            <input
                                type="text"
                                className={`form-control ${errors.name ? "is-invalid" : ""}`}
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Thể loại</label>
                            <select
                                className={`form-select ${errors.categoryId ? "is-invalid" : ""}`}
                                value={form.categoryId}
                                onChange={(e) =>
                                    setForm({ ...form, categoryId: e.target.value })
                                }
                            >
                                <option value="">-- Chọn thể loại --</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                            {errors.categoryId && (
                                <div className="invalid-feedback">{errors.categoryId}</div>
                            )}
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Ngày nhập (dd/MM/yyyy)</label>
                            <input
                                type="text"
                                className={`form-control ${errors.importDate ? "is-invalid" : ""}`}
                                value={form.importDate}
                                onChange={(e) =>
                                    setForm({ ...form, importDate: e.target.value })
                                }
                            />
                            {errors.importDate && (
                                <div className="invalid-feedback">{errors.importDate}</div>
                            )}
                        </div>

                        <div className="col-md-6">
                            <label className="form-label fw-semibold">Số lượng</label>
                            <input
                                type="number"
                                className={`form-control ${errors.quantity ? "is-invalid" : ""}`}
                                value={form.quantity}
                                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                            />
                            {errors.quantity && (
                                <div className="invalid-feedback">{errors.quantity}</div>
                            )}
                        </div>

                        <div className="col-12 text-end mt-3">
                            <button type="submit" className="btn btn-success me-2">
                                <i className="bi bi-check-circle me-1"></i> Cập nhật
                            </button>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => nav("/")}
                            >
                                <i className="bi bi-x-circle me-1"></i> Hủy
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
