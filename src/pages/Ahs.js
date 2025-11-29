import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../styles/Ahs.css";

const Ahs = () => {
  // 1. Buat State untuk filter
  const [search, setSearch] = useState("");
  const [filterProvinsi, setFilterProvinsi] = useState("");
  const [filterKabupaten, setFilterKabupaten] = useState("");
  const [filterTahun, setFilterTahun] = useState("");

  // Dummy data AHS
  const [ahsData, setAhsData] = useState([
    {
      id: "AHS_1001",
      ahs: "Material",
      deskripsi: "Sewa Motor",
      wilayah: "Magetan",
      tahun: 2025,
      hpp: 500000,
    },
    {
      id: "AHS_1002",
      ahs: "Material",
      deskripsi: "Bahan Bangunan",
      wilayah: "Magetan",
      tahun: 2025,
      hpp: 750000,
    },
    {
      id: "AHS_1003",
      ahs: "Upah",
      deskripsi: "Tenaga Kerja",
      wilayah: "Magetan",
      tahun: 2025,
      hpp: 1200000,
    },
  ]);

  const handleAddNew = () => {
    alert("Tombol Tambah Baru Ditekan");
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        {/* 2. Kirim State dan Setter ke Topbar */}
        <Topbar
          search={search}
          setSearch={setSearch}
          filterProvinsi={filterProvinsi}
          setFilterProvinsi={setFilterProvinsi}
          filterKabupaten={filterKabupaten}
          setFilterKabupaten={setFilterKabupaten}
          filterTahun={filterTahun}
          setFilterTahun={setFilterTahun}
          onAddNew={handleAddNew}
        />

        <div className="table-container">
          <table className="ahs-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>AHS</th>
                <th>Deskripsi</th>
                <th>Wilayah</th>
                <th>Tahun</th>
                <th>HPP</th>
              </tr>
            </thead>
            <tbody>
              {/* Note: Nanti kamu perlu memfilter data ini berdasarkan state filter di atas */}
              {ahsData.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.ahs}</td>
                  <td>{item.deskripsi}</td>
                  <td>{item.wilayah}</td>
                  <td>{item.tahun}</td>
                  <td>{Number(item.hpp || 0).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Ahs;