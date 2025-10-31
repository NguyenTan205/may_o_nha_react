import React from "react";
import { Link } from "react-router-dom";
import { formatToDDMMYYYY } from "../utils/date";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ProductTable({ products, categories }) {
    if (products.length === 0)
        return <div className="alert alert-warning text-center mt-4">Không tìm thấy sản phẩm</div>;

    return (
        <div className="table-responsive mt-3">
            <table className="table table-striped table-hover align-middle shadow-sm border">
                <thead className="table-dark text-center">
                    <tr>
                        <th scope="col">Mã</th>
                        <th scope="col">Tên</th>
                        <th scope="col">Ngày nhập</th>
                        <th scope="col">Số lượng</th>
                        <th scope="col">Thể loại</th>
                        <th scope="col">Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((p) => {
                        const category = categories.find((c) => c.id === p.categoryId);
                        return (
                            <tr key={p.id}>
                                <td className="text-center fw-semibold">{p.id}</td>
                                <td>{p.name}</td>
                                <td className="text-center">{formatToDDMMYYYY(p.importDate)}</td>
                                <td className="text-center">{p.quantity}</td>
                                <td className="text-center">{category ? category.name : "—"}</td>
                                <td className="text-center">
                                    <Link
                                        to={`/edit/${p.id}`}
                                        className="btn btn-sm btn-outline-success me-2"
                                    >
                                        <i className="bi bi-pencil-square me-1"></i>Sửa
                                    </Link>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
