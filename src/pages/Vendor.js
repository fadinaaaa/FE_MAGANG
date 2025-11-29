import React, { useState, useRef } from "react"; // 1. Tambahkan useRef
import Sidebar from "../components/Sidebar";
import VendorForm from "./VendorForm";
import "./Vendor.css";

const Vendor = () => {
  // === 1. DATA DUMMY ===
  const [vendors, setVendors] = useState([
    {
      id: "V_001",
      name: "FOKUS INDO LIGHTING, PT",
      contact: "-",
      phone: "-",
      email: "-",
      provinsi: "Jakarta",
      kabupaten: "Jakarta Selatan",
      tahun: "2024",
    },
    {
      id: "V_002",
      name: "PT Cahaya Nusantara",
      contact: "Andi",
      phone: "08123456789",
      email: "info@cahaya.co.id",
      provinsi: "Jawa Barat",
      kabupaten: "Bandung",
      tahun: "2023",
    },
    {
      id: "V_003",
      name: "PT Surya Abadi",
      contact: "Budi",
      phone: "08129876543",
      email: "budi@suryaabadi.com",
      provinsi: "Jawa Barat",
      kabupaten: "Bogor",
      tahun: "2025",
    },
  ]);

  // === 2. STATE ===
  const [showForm, setShowForm] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);

  // Filter States
  const [search, setSearch] = useState("");
  const [filterProvinsi, setFilterProvinsi] = useState("");
  const [filterKab, setFilterKab] = useState("");
  const [filterTahun, setFilterTahun] = useState("");

  // === NEW STATE FOR DROPDOWN ===
  const [showDropdown, setShowDropdown] = useState(false); // 2. State Dropdown
  const fileInputRef = useRef(null); // 3. Ref untuk input file

  // === 3. LOGIC FILTER ===
  const filteredVendors = vendors.filter((v) => {
    const name = v.name?.toLowerCase() || "";
    const id = v.id?.toLowerCase() || "";
    const provinsi = v.provinsi?.toLowerCase() || "";
    const kab = v.kab?.toLowerCase() || "";
    const tahun = v.tahun?.toLowerCase() || "";

    const matchesSearch = name.includes(search.toLowerCase()) || id.includes(search.toLowerCase());
    const matchesProvinsi = filterProvinsi ? provinsi.includes(filterProvinsi.toLowerCase()) : true;
    const matchesKab = filterKab ? kab.includes(filterKab.toLowerCase()) : true;
    const matchesTahun = filterTahun ? tahun.includes(filterTahun.toLowerCase()) : true;

    return matchesSearch && matchesProvinsi && matchesKab && matchesTahun;
  });

  // === 4. CRUD HANDLERS ===
  const handleAddOrEdit = (vendor) => {
    const safeVendor = {
      ...vendor,
      id: vendor.id || `V_00${vendors.length + 1}`,
      name: vendor.name || "",
      provinsi: vendor.provinsi || "",
    };

    if (selectedVendor) {
      setVendors(vendors.map((v) => (v.id === selectedVendor.id ? safeVendor : v)));
      setSelectedVendor(null);
    } else {
      setVendors([...vendors, safeVendor]);
    }
    setShowForm(false);
  };

  const handleEdit = (vendor) => {
    setSelectedVendor(vendor);
    setShowForm(true);
  };

  const handleView = (vendor) => {
    setSelectedVendor(vendor);
    setShowDetail(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Hapus vendor ini?")) {
      setVendors(vendors.filter((v) => v.id !== id));
    }
  };

  return (
    <div className="vendor-container">
      <Sidebar />

      <div className="vendor-main">

        {/* === BAGIAN TOPBAR SEJAJAR (MIRIP ITEM) === */}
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

          {/* === BAGIAN KANAN: UPDATE SESUAI REQUEST === */}
          <div className="topbar-right">
            <button className="btn-action btn-export">📤 Ekspor</button>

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
            <button 
              className="btn-action btn-new" 
              onClick={() => { setSelectedVendor(null); setShowForm(true); }}
            >
              + Baru
            </button>

            {/* Input File Hidden */}
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              onChange={(e) => {
                 // Logic handle file upload disini jika ada
                 console.log(e.target.files[0]);
                 setShowDropdown(false);
              }}
            />
          </div>
        </div>

        {/* === TABEL VENDOR === */}
        <div className="vendor-content">
          <div className="table-responsive">
            <table className="vendor-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Vendor Name</th>
                  <th>Contact</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Provinsi</th>
                  <th>Kabupaten</th>
                  <th>Tahun</th>
                  <th className="sticky-action">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredVendors.length > 0 ? (
                  filteredVendors.map((v) => (
                    <tr key={v.id}>
                      <td>{v.id}</td>
                      <td className="col-name">{v.name}</td>
                      <td>{v.contact}</td>
                      <td>{v.phone}</td>
                      <td>{v.email}</td>
                      <td>{v.provinsi}</td>
                      <td>{v.kabupaten}</td>
                      <td>{v.tahun}</td>
                      <td>
                        <div className="action-buttons">
                          <button className="btn-view" onClick={() => handleView(v)} title="Lihat">👁️</button>
                          <button className="btn-edit" onClick={() => handleEdit(v)} title="Edit">✏️</button>
                          <button className="btn-delete" onClick={() => handleDelete(v.id)} title="Hapus">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" style={{ textAlign: "center", padding: "20px", color: "#888" }}>
                      Tidak ada data ditemukan
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* === MODAL FORM === */}
        {showForm && (
          <VendorForm
            show={showForm}
            onClose={() => { setShowForm(false); setSelectedVendor(null); }}
            onSubmit={handleAddOrEdit}
            initialData={selectedVendor}
          />
        )}

        {/* === MODAL DETAIL === */}
        {showDetail && selectedVendor && (
          <div className="modal-overlay">
            <div className="modal">
              <span className="close-icon" onClick={() => setShowDetail(false)}>❌</span>
              <h3>Detail Vendor</h3>
              <div className="detail-content">
                <p><strong>ID:</strong> {selectedVendor.id}</p>
                <p><strong>Name:</strong> {selectedVendor.name}</p>
                <p><strong>Contact:</strong> {selectedVendor.contact}</p>
                <p><strong>Phone:</strong> {selectedVendor.phone}</p>
                <p><strong>Email:</strong> {selectedVendor.email}</p>
                <p><strong>Provinsi:</strong> {selectedVendor.provinsi}</p>
                <p><strong>Kabupaten:</strong> {selectedVendor.kabupaten}</p>
                <p><strong>Tahun:</strong> {selectedVendor.tahun}</p>
              </div>
              <button className="close-btn" onClick={() => setShowDetail(false)}>Tutup</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Vendor;