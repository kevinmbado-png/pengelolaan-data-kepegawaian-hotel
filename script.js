let kasusAktif = "hotel";
let dataDefaultHotel = [
    {id:"HT-001",nama:"Maya Putri",jabatan:"Resepsionis",bagian:"Front Office",kehadiran:99,status:"Aktif"},
    {id:"HT-002",nama:"Rizky Hidayat",jabatan:"Bellboy",bagian:"Lobby Utama",kehadiran:95,status:"Aktif"},
    {id:"HT-003",nama:"Nur Aini",jabatan:"Housekeeping",bagian:"Lantai 2-5",kehadiran:92,status:"Izin / Cuti"},
    {id:"HT-004",nama:"Agus Wijaya",jabatan:"Koki",bagian:"Restaurant",kehadiran:97,status:"Aktif"},
    {id:"HT-005",nama:"Stefania Christin Dae Pany",jabatan:"Resepsionis",bagian:"Presensi Harian",kehadiran:100,status:"Aktif"},
    {id:"HT-006",nama:"Andika Pratama",jabatan:"Manajer Front Office",bagian:"Kantor Front Office",kehadiran:98,status:"Aktif"},
    {id:"HT-007",nama:"Sari Lestari",jabatan:"Admin Reservasi",bagian:"Reservasi & Pemesanan",kehadiran:96,status:"Aktif"},
    {id:"HT-008",nama:"Joko Susilo",jabatan:"Satpam",bagian:"Keamanan Pintu Masuk",kehadiran:94,status:"Aktif"},
    {id:"HT-009",nama:"Rina Marlina",jabatan:"Housekeeping Supervisor",bagian:"Koordinator Pembersihan Kamar",kehadiran:97,status:"Aktif"},
    {id:"HT-010",nama:"Budi Santoso",jabatan:"Pelayan Restoran",bagian:"Restaurant",kehadiran:93,status:"Izin / Cuti"},
    {id:"HT-011",nama:"Dewi Sartika",jabatan:"Koki Pastry",bagian:"Bakery & Dessert",kehadiran:98,status:"Aktif"},
    {id:"HT-012",nama:"Eko Purnomo",jabatan:"Teknisi AC & Listrik",bagian:"Maintenance",kehadiran:95,status:"Aktif"},
    {id:"HT-013",nama:"Fitriani",jabatan:"Barista",bagian:"Cafe Hotel",kehadiran:99,status:"Aktif"},
    {id:"HT-014",nama:"Galang Permana",jabatan:"Supir Antar Jemput Tamu",bagian:"Transportasi Tamu",kehadiran:91,status:"Aktif"},
    {id:"HT-015",nama:"Hana Octavia",jabatan:"Akuntan Hotel",bagian:"Keuangan",kehadiran:100,status:"Aktif"},
    {id:"HT-016",nama:"Ilham Ramadhan",jabatan:"Staff IT",bagian:"Teknologi Informasi",kehadiran:96,status:"Aktif"},
    {id:"HT-017",nama:"Indah Permatasari",jabatan:"Marketing Staff",bagian:"Pemasaran & Promosi Hotel",kehadiran:94,status:"Aktif"},
    {id:"HT-018",nama:"Jefri Saputra",jabatan:"Pelayan Bar",bagian:"Bar Lounge",kehadiran:97,status:"Aktif"},
    {id:"HT-019",nama:"Kartika Sari",jabatan:"Housekeeping",bagian:"Lantai 6-9",kehadiran:92,status:"Aktif"},
    {id:"HT-020",nama:"Krisna Wijaya",jabatan:"Manajer Restoran",bagian:"Restaurant Manager",kehadiran:98,status:"Aktif"},
    {id:"HT-021",nama:"Lina Susanti",jabatan:"Resepsionis Malam",bagian:"Front Office Shift Malam",kehadiran:93,status:"Izin / Cuti"},
    {id:"HT-022",nama:"Mahendra Putra",jabatan:"Laundry Staff",bagian:"Laundry & Cuci Pakaian Tamu",kehadiran:95,status:"Aktif"},
    {id:"HT-023",nama:"Melani Anggraini",jabatan:"Purchasing Staff",bagian:"Pembelian Barang Inventaris",kehadiran:96,status:"Aktif"},
    {id:"HT-024",nama:"Nanang Hadi",jabatan:"Gardener",bagian:"Taman & Lanskap Hotel",kehadiran:90,status:"Aktif"},
    {id:"HT-025",nama:"Novia Andriani",jabatan:"Event Coordinator",bagian:"Penyelenggaraan Acara & Wedding",kehadiran:99,status:"Aktif"},
    {id:"HT-026",nama:"Oki Firmansyah",jabatan:"Bellboy Senior",bagian:"Lobby Utama",kehadiran:94,status:"Aktif"},
    {id:"HT-027",nama:"Putri Ayu",jabatan:"Housekeeping",bagian:"Lantai 10-13",kehadiran:97,status:"Aktif"},
    {id:"HT-028",nama:"Raden Arya",jabatan:"Chef de Partie",bagian:"Dapur Utama",kehadiran:98,status:"Aktif"},
    {id:"HT-029",nama:"Ratna Dewi",jabatan:"Admin HRD",bagian:"Kepegawaian Hotel",kehadiran:100,status:"Aktif"},
    {id:"HT-030",nama:"Reza Maulana",jabatan:"Teknisi Pipa & Sanitasi",bagian:"Maintenance",kehadiran:92,status:"Aktif"},
    {id:"HT-031",nama:"Rina Octaviani",jabatan:"Spa Therapist",bagian:"Spa & Wellness",kehadiran:95,status:"Aktif"},
    {id:"HT-032",nama:"Rizal Fahmi",jabatan:"Manajer Keamanan",bagian:"Kepala Satpam",kehadiran:96,status:"Aktif"},
    {id:"HT-033",nama:"Siti Rohmah",jabatan:"Resepsionis Pagi",bagian:"Front Office Shift Pagi",kehadiran:98,status:"Aktif"},
    {id:"HT-034",nama:"Sonia Permata",jabatan:"Pelayan Restoran VIP",bagian:"Restaurant",kehadiran:93,status:"Aktif"},
    {id:"HT-035",nama:"Sukma Jaya",jabatan:"Staff Gudang",bagian:"Gudang Persediaan Barang",kehadiran:91,status:"Izin / Cuti"},
    {id:"HT-036",nama:"Tania Salsabila",jabatan:"Public Relation",bagian:"Hubungan Masyarakat Hotel",kehadiran:97,status:"Aktif"},
    {id:"HT-037",nama:"Teguh Arifin",jabatan:"Pool Attendant",bagian:"Kolam Renang Hotel",kehadiran:94,status:"Aktif"},
    {id:"HT-038",nama:"Tiara Kusuma",jabatan:"Housekeeping",bagian:"Lantai 14-17",kehadiran:96,status:"Aktif"},
    {id:"HT-039",nama:"Tomy Saputra",jabatan:"Bartender Senior",bagian:"Bar Lounge",kehadiran:99,status:"Aktif"},
    {id:"HT-040",nama:"Umi Kalsum",jabatan:"Koki Helper",bagian:"Dapur Utama",kehadiran:95,status:"Aktif"},
    {id:"HT-041",nama:"Vicky Pratama",jabatan:"Driver Logistik",bagian:"Pengiriman Barang Hotel",kehadiran:92,status:"Aktif"},
    {id:"HT-042",nama:"Winda Lestari",jabatan:"Reservasi Supervisor",bagian:"Kepala Reservasi",kehadiran:98,status:"Aktif"},
    {id:"HT-043",nama:"Wisnu Adi",jabatan:"Maintenance Supervisor",bagian:"Kepala Teknisi",kehadiran:93,status:"Aktif"},
    {id:"HT-044",nama:"Yani Purwati",jabatan:"Staff Kebersihan Area Umum",bagian:"Kebersihan Lobby & Koridor",kehadiran:94,status:"Aktif"},
    {id:"HT-045",nama:"Yuda Pratama",jabatan:"Security Shift Malam",bagian:"Keamanan Area Parkir",kehadiran:96,status:"Aktif"},
    {id:"HT-046",nama:"Zara Aulia",jabatan:"Admin Pembayaran Tamu",bagian:"Front Office Cashier",kehadiran:100,status:"Aktif"},
    {id:"HT-047",nama:"Zulham Efendi",jabatan:"Pastry Helper",bagian:"Bakery & Dessert",kehadiran:95,status:"Aktif"},
    {id:"HT-048",nama:"Aisyah Nurul",jabatan:"Spa Receptionist",bagian:"Spa & Wellness",kehadiran:97,status:"Aktif"},
    {id:"HT-049",nama:"Aris Setiawan",jabatan:"Executive Chef",bagian:"Kepala Koki Utama",kehadiran:99,status:"Aktif"},
    {id:"HT-050",nama:"Asri Rahmawati",jabatan:"Sekretaris Direksi Hotel",bagian:"General Manager Sekretaris",kehadiran:98,status:"Aktif"}
];

function ambilData(){
    return JSON.parse(localStorage.getItem("data_"+kasusAktif)) || dataDefaultHotel;
}
function simpanKeLocal(data){
    localStorage.setItem("data_"+kasusAktif, JSON.stringify(data));
}
function pilihKasus(kasus){
    kasusAktif = kasus;
    document.querySelectorAll(".btn-kasus").forEach(btn=>btn.classList.remove("aktif"));
    document.getElementById("btn-"+kasus).classList.add("aktif");
    if(kasus=="rental") document.getElementById("judulKasus").innerText="Rental Kendaraan";
    if(kasus=="hotel") document.getElementById("judulKasus").innerText="Hotel";
    if(kasus=="retail") document.getElementById("judulKasus").innerText="Retail / Toko";
    tampilData();
}
function tampilData(){
    let data = ambilData();
    let tbody = document.getElementById("tabelData");
    tbody.innerHTML = "";
    let totalAktif = data.filter(p=>p.status=="Aktif").length;
    let totalCuti = data.filter(p=>p.status=="Izin / Cuti").length;
    let jumlahKehadiran = data.reduce((sum,item)=>sum + Number(item.kehadiran),0);
    let rata = Math.round(jumlahKehadiran / data.length);
    document.getElementById("totalPegawai").innerText = data.length;
    document.getElementById("totalAktif").innerText = totalAktif;
    document.getElementById("totalCuti").innerText = totalCuti;
    document.getElementById("rataKehadiran").innerText = rata+"%";

    data.forEach((pegawai, index)=>{
        tbody.innerHTML += `
        <tr>
            <td>${pegawai.id}</td>
            <td>${pegawai.nama}</td>
            <td>${pegawai.jabatan}</td>
            <td>${pegawai.bagian}</td>
            <td>${pegawai.kehadiran}%</td>
            <td>${pegawai.status}</td>
            <td>
                <button onclick="editData(${index})">Edit</button>
                <button onclick="hapusData(${index})">Hapus</button>
            </td>
        </tr>
        `;
    })
}
function tambahData(){
    document.getElementById("modalForm").style.display="block";
    document.getElementById("judulModal").innerText="Tambah Data Pegawai";
    document.getElementById("idEdit").value = "";
    document.getElementById("inputId").value = "";
    document.getElementById("inputNama").value = "";
    document.getElementById("inputJabatan").value = "";
    document.getElementById("inputBagian").value = "";
    document.getElementById("inputKehadiran").value = "";
}
function tutupModal(){
    document.getElementById("modalForm").style.display="none";
}
function simpanData(){
    let data = ambilData();
    let idxEdit = document.getElementById("idEdit").value;
    let objBaru = {
