import React from "react";
import AhsDetail from "./AhsDetail";
import "./AhsList.css"; // Menggunakan CSS-nya sendiri

// --- PERBAIKAN: Hapus 'react-icons' ---
// import { FaEye, FaPencilAlt, FaTrash } from "react-icons/fa";

const AhsList = ({ data, onSelect, selectedId, onEdit, onDelete }) => {
  
  // Fungsi ini sekarang akan dipanggil oleh tombol Mata (View)
  const handleViewClick = (e, id) => {
    e.stopPropagation(); // Selalu gunakan stopPropagation di tombol aksi
    onSelect(id); // Logika toggle (buka/tutup) dihandle di parent
  };

  const handleEditClick = (e, id) => {
    e.stopPropagation();
    onEdit(id);
  };

  const handleDeleteClick = (e, id) => {
    e.stopPropagation();
    onDelete(id);
  };

  // Fungsi untuk menghitung total HPP (seperti di kode Anda)
  const calculateTotal = (items = []) => {
    return items.reduce(
        (sum, item) =>
            sum +
            (Number(item.volume) || 1) *
            (Number(item.hpp) || 0), // Default ke 0 jika hpp tidak valid
        0
    ).toLocaleString('id-ID'); // Format ke Rupiah
  };

  return (
    <div className="ahs-list-container">
      {/* Wrapper untuk scroll & sticky header */}
      <div className="table-responsive">
        <table className="ahs-table">
          <thead>
            <tr>
              <th>AHS</th>
              <th>Deskripsi</th>
              <th>Satuan</th>
              <th>Provinsi</th>
              <th>Kabupaten</th>
              <th>Tahun</th>
              <th>Harga Pokok Total</th>
              <th className="sticky-action">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((ahs) => (
              <React.Fragment key={ahs.id}>
                {/* === BARIS UTAMA === */}
                <tr
                  className={`ahs-row ${ahs.id === selectedId ? "active" : ""}`}
                >
                  <td>{ahs.id}</td>
                  <td className="col-deskripsi">{ahs.deskripsi || "-"}</td>
                  <td>{ahs.unit || ahs.satuan || "-"}</td>
                  <td>{ahs.provinsi || "-"}</td>
                  <td>{ahs.kabupaten || "-"}</td>
                  <td>{ahs.tahun || "-"}</td>
                  <td className="col-hpp">
                    {/* Menggunakan kalkulasi yang lebih aman */}
                    Rp {calculateTotal(ahs.items)}
                  </td>

                  {/* === Kolom Aksi dengan Ikon === */}
                  <td className="ahs-actions">
                    {/* Tombol View/Detail (Kuning) */}
                    <button
                      className="btn-icon btn-view"
                      title="Lihat Detail"
                      onClick={(e) => handleViewClick(e, ahs.id)}
                    >
                      👁️ {/* <-- PERBAIKAN: Menggunakan Emoji */}
                    </button>
                    
                    {/* Tombol Edit (Biru) */}
                    <button
                      className="btn-icon btn-edit"
                      title="Edit AHS"
                      onClick={(e) => handleEditClick(e, ahs.id)}
                    >
                      ✏️ {/* <-- PERBAIKAN: Menggunakan Emoji */}
                    </button>

                    {/* Tombol Hapus (Merah) */}
                    <button
                      className="btn-icon btn-delete"
                      title="Hapus AHS"
                      onClick={(e) => handleDeleteClick(e, ahs.id)}
                    >
                      🗑️ {/* <-- PERBAIKAN: Menggunakan Emoji */}
                    </button>
                  </td>
                </tr>

                {/* === BARIS DETAIL (jika aktif) === */}
                {ahs.id === selectedId && (
                  <tr className="ahs-detail-row">
                    <td colSpan="8">
                      <AhsDetail selectedAhs={ahs} />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {/* Jika tidak ada data */}
            {data.length === 0 && (
              <tr>
                <td colSpan="8" className="no-data-cell">
                  Tidak ada data ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AhsList;