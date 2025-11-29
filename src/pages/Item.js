import React, { useState, useRef } from "react"; // 1. Tambahkan useRef
import Sidebar from "../components/Sidebar";
import ItemForm from "./ItemForm";
import "./Item.css";

const Item = () => {
  // === 1. DATA DUMMY ===
  const [items, setItems] = useState([
    {
      id: "M_001",
      ahs: "Material",
      deskripsi: "Luminer Tipe Arteri LED 150 W",
      merek: "-",
      satuan: "Bh",
      hpp: "Rp 981.000",
      vendor: "-",
      provinsi: "Jawa Tengah",
      kabupaten: "Semarang",
      tahun: "2024",
      fotoProduk: "https://via.placeholder.com/100?text=Lampu",
      deskripsiProduk: "Lampu LED hemat energi untuk penerangan jalan arteri.",
      fileSpesifikasi: "Lihat Dokumen",
      teksSpesifikasi: "• Daya: 150W\n• Tegangan: 220V",
    },
    {
      id: "M_002",
      ahs: "Jasa",
      deskripsi: "Pekerjaan Pemasangan Lampu Jalan",
      merek: "-",
      satuan: "Paket",
      hpp: "Rp 1.500.000",
      vendor: "PT Cahaya Nusantara",
      provinsi: "Jawa Barat",
      kabupaten: "Bandung",
      tahun: "2023",
      fotoProduk: "https://via.placeholder.com/100?text=Jasa",
      deskripsiProduk: "Jasa pemasangan lampu penerangan jalan.",
      fileSpesifikasi: "Lihat Dokumen",
      teksSpesifikasi: "• Tim ahli\n• Garansi 1 tahun",
    },
    {
      id: "M_003",
      ahs: "Material",
      deskripsi: "Tiang Oktagonal 9 Meter Hot Dip Galvanized",
      merek: "Krakatau Steel",
      satuan: "Btg",
      hpp: "Rp 2.150.000",
      vendor: "PT Baja Utama",
      provinsi: "Jawa Timur",
      kabupaten: "Surabaya",
      tahun: "2024",
      fotoProduk: "https://via.placeholder.com/100?text=Tiang",
      deskripsiProduk: "Tiang PJU tahan karat standar SNI.",
      fileSpesifikasi: "Lihat Dokumen",
      teksSpesifikasi: "• Tinggi: 9M\n• Tebal: 3.2mm",
    },
    {
      id: "M_004",
      ahs: "Material",
      deskripsi: "Kabel NYY 4x16mm",
      merek: "Supreme",
      satuan: "Meter",
      hpp: "Rp 45.000",
      vendor: "-",
      provinsi: "DKI Jakarta",
      kabupaten: "Jakarta Pusat",
      tahun: "2024",
      fotoProduk: "https://via.placeholder.com/100?text=Kabel",
      deskripsiProduk: "Kabel tembaga murni untuk instalasi bawah tanah.",
      fileSpesifikasi: "Lihat Dokumen",
      teksSpesifikasi: "• Tembaga Murni\n• Isolasi PVC",
    },
  ]);

  // === 2. STATE ===
  const [search, setSearch] = useState("");
  const [filterProvinsi, setFilterProvinsi] = useState("");
  const [filterKab, setFilterKab] = useState("");
  const [filterTahun, setFilterTahun] = useState("");

  const [showModal, setShowModal] = useState(false); // Modal Cepat
  const [showForm, setShowForm] = useState(false);   // Form Lengkap (Opsional)
  const [newItem, setNewItem] = useState({});
  const [editingItem, setEditingItem] = useState(null);

  // === STATE BARU UNTUK DROPDOWN ===
  const [showDropdown, setShowDropdown] = useState(false); // 2. State Dropdown
  const fileInputRef = useRef(null); // 3. Ref untuk input file

  // === 3. HANDLERS ===
  const handleSaveModal = () => {
    const itemToAdd = {
      ...newItem,
      id: newItem.id || `M_00${items.length + 1}`,
      provinsi: filterProvinsi || "-",
      fotoProduk: "https://via.placeholder.com/100?text=New"
    };
    setItems([...items, itemToAdd]);
    setShowModal(false);
    setNewItem({});
    alert("Data berhasil ditambahkan!");
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus data ini?")) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  // Filter Logic
  const filteredItems = items.filter((item) => {
    const matchSearch = (item.deskripsi?.toLowerCase().includes(search.toLowerCase()) || item.id?.toLowerCase().includes(search.toLowerCase()));
    const matchProv = filterProvinsi ? item.provinsi.toLowerCase().includes(filterProvinsi.toLowerCase()) : true;
    const matchKab = filterKab ? item.kab?.toLowerCase().includes(filterKab.toLowerCase()) : true; // Added safety check for kab
    const matchTahun = filterTahun ? item.tahun.includes(filterTahun) : true;
    return matchSearch && matchProv && matchKab && matchTahun;
  });

  return (
    <div className="vendor-container">
      <Sidebar />

      <div className="vendor-main">

        {/* === BAGIAN 1: TOPBAR SEJAJAR === */}
        <div className="topbar-container">
          {/* KIRI: Input Search & Filter */}
          <div className="topbar-left">
            <div className="input-wrapper">
              <span className="icon-search">🔍</span>
              <input
                type="text"
                placeholder="Cari"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <input
              type="text"
              placeholder="Provinsi"
              value={filterProvinsi}
              onChange={(e) => setFilterProvinsi(e.target.value)}
            />
            <input
              type="text"
              placeholder="Kab"
              value={filterKab}
              onChange={(e) => setFilterKab(e.target.value)}
            />
            <input
              type="text"
              placeholder="Tahun"
              value={filterTahun}
              onChange={(e) => setFilterTahun(e.target.value)}
              className="input-tahun"
            />
          </div>

          {/* === KANAN: Tombol Aksi (DIPERBARUI) === */}
          <div className="topbar-right">
            <button className="btn-action btn-export">📥 Ekspor</button>
            
            {/* Dropdown Import */}
            <div className="dropdown" style={{ position: 'relative', display: 'inline-block' }}>
              <button className="btn-action btn-import" onClick={() => setShowDropdown(!showDropdown)}>
                📥 Impor ▼
              </button>
              
              {showDropdown && (
                <div className="dropdown-menu">
                  <button onClick={() => alert("Unduh Template Logic")}>📄 Unduh Template</button>
                  <button onClick={() => fileInputRef.current.click()}>📂 Pilih File</button>
                </div>
              )}
            </div>

            {/* Tombol Baru */}
            <button className="btn-action btn-new" onClick={() => setShowModal(true)}>+ Baru</button>

            {/* Input File Hidden */}
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={(e) => {
                 console.log("File Selected:", e.target.files[0]);
                 setShowDropdown(false);
              }}
            />
          </div>
        </div>

        {/* === BAGIAN 2: TABEL ITEM === */}
        <div className="vendor-content">
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>AHS</th>
                  <th>Deskripsi</th>
                  <th>Merek</th>
                  <th>Satuan</th>
                  <th>HPP</th>
                  <th>Vendor</th>
                  <th>Provinsi</th>
                  <th>Kabupaten</th>
                  <th>Tahun</th>
                  <th>Foto</th>
                  <th>Deskripsi Produk</th>
                  <th>Spesifikasi (File & Teks)</th>
                  <th className="sticky-action">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item, index) => (
                  <tr key={index}>
                    <td>{item.id}</td>
                    <td>{item.ahs}</td>
                    <td className="col-deskripsi">{item.deskripsi}</td>
                    <td>{item.merek}</td>
                    <td>{item.satuan}</td>
                    <td>{item.hpp}</td>
                    <td>{item.vendor}</td>
                    <td>{item.provinsi}</td>
                    <td>{item.kabupaten}</td>
                    <td>{item.tahun}</td>
                    <td>
                      <img src={item.fotoProduk} alt="img" className="table-img" />
                    </td>
                    <td className="col-desc-prod">{item.deskripsiProduk}</td>
                    <td className="col-specs">
                      <a href="#" className="link-doc">📄 {item.fileSpesifikasi}</a>
                      <div className="spec-text">{item.teksSpesifikasi}</div>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="btn-view" title="Lihat">👁️</button>
                        <button className="btn-edit" onClick={() => handleEdit(item)} title="Edit">✏️</button>
                        <button className="btn-delete" onClick={() => handleDelete(item.id)} title="Hapus">🗑️</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* === BAGIAN 3: MODAL TAMBAH CEPAT === */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <h3>Tambah Data Item</h3>
              <div className="modal-body">
                <label>ID Item</label>
                <input placeholder="Contoh: M_005" onChange={(e) => setNewItem({ ...newItem, id: e.target.value })} />
                <label>Deskripsi</label>
                <input placeholder="Nama Item" onChange={(e) => setNewItem({ ...newItem, deskripsi: e.target.value })} />
                <label>HPP</label>
                <input placeholder="Harga Satuan" onChange={(e) => setNewItem({ ...newItem, hpp: e.target.value })} />
              </div>
              <div className="modal-buttons">
                <button className="btn-save" onClick={handleSaveModal}>Simpan</button>
                <button className="btn-cancel" onClick={() => setShowModal(false)}>Batal</button>
              </div>
            </div>
          </div>
        )}

        {/* Form Lengkap (Jika ada) */}
        {showForm && (
          <ItemForm show={showForm} onClose={() => setShowForm(false)} onSave={() => setShowForm(false)} initialData={editingItem} />
        )}
      </div>
    </div>
  );
};

export default Item;