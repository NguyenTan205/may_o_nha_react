import React from "react";

export default function SearchBar({ qName, setQName, qCat, setQCat, categories }) {
    return (
        <div style={{ marginBottom: 16 }}>
            <input
                placeholder="Tìm theo tên (gần đúng)"
                value={qName}
                onChange={(e) => setQName(e.target.value)}
            />
            <select value={qCat} onChange={(e) => setQCat(e.target.value)} style={{ marginLeft: 8 }}>
                <option value="">-- Tất cả thể loại --</option>
                {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                        {c.name}
                    </option>
                ))}
            </select>
        </div>
    );
}
