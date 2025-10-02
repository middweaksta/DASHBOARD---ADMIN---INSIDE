// ===== Sidebar Open/Close Logic (User Provided) =====
const customSidebar = document.getElementById("customSidebar");
const sidebarOpenBtn = document.getElementById("sidebarOpenBtn");
const sidebarCloseBtn = document.getElementById("sidebarCloseBtn");
const sidebarOverlay = document.getElementById("sidebarOverlay");

function openSidebar() {
  customSidebar.classList.remove("closed");
  sidebarOverlay.classList.add("active");
}
function closeSidebar() {
  customSidebar.classList.add("closed");
  sidebarOverlay.classList.remove("active");
}
if (sidebarOpenBtn && customSidebar && sidebarOverlay && sidebarCloseBtn) {
  sidebarOpenBtn.addEventListener("click", openSidebar);
  sidebarCloseBtn.addEventListener("click", closeSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);
}
// Responsive: close sidebar by default on mobile
function checkSidebarScreen() {
  if (window.innerWidth <= 768) {
    customSidebar.classList.add("closed");
    sidebarOverlay.classList.remove("active");
  } else {
    customSidebar.classList.remove("closed");
    sidebarOverlay.classList.remove("active");
  }
}
window.addEventListener("resize", checkSidebarScreen);
window.addEventListener("DOMContentLoaded", checkSidebarScreen);
// ===== OSIS & Ekstrakurikuler LocalStorage logic =====
const osisDeleteBtn = document.getElementById("osis-delete-btn");
const osisDeletePopup = document.getElementById("osis-delete-popup");
const osisDeleteSelect = document.getElementById("osis-delete-select");
const osisDeleteConfirm = document.getElementById("osis-delete-confirm");
const osisDeleteCancel = document.getElementById("osis-delete-cancel");
const osisList = document.querySelector(".osis-list");
const osisUploadBtn = document.getElementById("osis-upload-btn");
const osisUploadPopup = document.getElementById("osis-upload-popup");
const osisUploadNama = document.getElementById("osis-upload-nama");
const osisUploadPembina = document.getElementById("osis-upload-pembina");
const osisUploadDeskripsi = document.getElementById("osis-upload-deskripsi");
const osisUploadConfirm = document.getElementById("osis-upload-confirm");

function getOsisData() {
  try {
    return JSON.parse(localStorage.getItem("osis-ekskul")) || [];
  } catch { return []; }
}
function setOsisData(data) {
  localStorage.setItem("osis-ekskul", JSON.stringify(data));
}
function renderOsisList() {
  if(!osisList) return;
  osisList.innerHTML = "";
  const data = getOsisData();
  if(data.length === 0) {
    osisList.innerHTML = '<div style="text-align:center;color:#888;">Belum ada data OSIS/Ekskul.</div>';
    return;
  }
  let table = `<table class='info-ujian-table'><thead><tr><th>Nama Kegiatan</th><th>Pembina</th><th>Deskripsi</th></tr></thead><tbody>`;
  data.forEach(item => {
    table += `<tr><td>${item.nama ? item.nama.replace(/</g, "&lt;") : "-"}</td><td>${item.pembina ? item.pembina.replace(/</g, "&lt;") : "-"}</td><td>${item.deskripsi ? item.deskripsi.replace(/</g, "&lt;") : "-"}</td></tr>`;
  });
  table += `</tbody></table>`;
  osisList.innerHTML = table;
}

if(osisDeleteBtn && osisDeletePopup && osisDeleteSelect && osisList) {
  osisDeleteBtn.addEventListener("click", function(e) {
    e.preventDefault();
    osisDeleteSelect.innerHTML = '<option value="">-- Pilih Data --</option>';
    const data = getOsisData();
    data.forEach((item, idx) => {
      const title = item.nama || `Data ${idx+1}`;
      osisDeleteSelect.innerHTML += `<option value="${idx}">${title}</option>`;
    });
    osisDeletePopup.style.display = "flex";
  });
  if(osisDeleteConfirm) {
    osisDeleteConfirm.addEventListener("click", function() {
      const idx = osisDeleteSelect.value;
      if(idx === "") return;
      if(confirm("Yakin ingin menghapus data ini?")) {
        let data = getOsisData();
        data.splice(idx, 1);
        setOsisData(data);
        renderOsisList();
        osisDeletePopup.style.display = "none";
      }
    });
  }
  if(osisDeleteCancel) {
    osisDeleteCancel.addEventListener("click", function() {
      osisDeletePopup.style.display = "none";
    });
  }
  osisDeletePopup.addEventListener("click", function(e) {
    if(e.target === osisDeletePopup) {
      osisDeletePopup.style.display = "none";
    }
  });
}
if(osisUploadBtn && osisUploadPopup) {
  osisUploadBtn.addEventListener("click", function(e) {
    e.preventDefault();
    osisUploadPopup.style.display = "flex";
  });
  osisUploadPopup.addEventListener("click", function(e) {
    if(e.target === osisUploadPopup) {
      osisUploadPopup.style.display = "none";
    }
  });
}
if(osisUploadConfirm && osisUploadNama && osisUploadPembina && osisUploadDeskripsi && osisList) {
  osisUploadConfirm.addEventListener("click", function() {
    const nama = osisUploadNama.value.trim();
    const pembina = osisUploadPembina.value.trim();
    const deskripsi = osisUploadDeskripsi.value.trim();
    if(!nama && !pembina && !deskripsi) return;
    let data = getOsisData();
    data.unshift({ nama, pembina, deskripsi });
    setOsisData(data);
    renderOsisList();
    osisUploadPopup.style.display = "none";
    osisUploadNama.value = "";
    osisUploadPembina.value = "";
    osisUploadDeskripsi.value = "";
  });
}
// Pastikan hanya render OSIS di section OSIS
window.addEventListener("DOMContentLoaded", function() {
  renderOsisList();
});

// ===== Lomba & Prestasi LocalStorage logic =====
const prestasiDeleteBtn = document.getElementById("prestasi-delete-btn");
const prestasiDeletePopup = document.getElementById("prestasi-delete-popup");
const prestasiDeleteSelect = document.getElementById("prestasi-delete-select");
const prestasiDeleteConfirm = document.getElementById("prestasi-delete-confirm");
const prestasiDeleteCancel = document.getElementById("prestasi-delete-cancel");
const prestasiList = document.querySelector(".prestasi-list");
const prestasiUploadBtn = document.getElementById("prestasi-upload-btn");
const prestasiUploadPopup = document.getElementById("prestasi-upload-popup");
const prestasiUploadNama = document.getElementById("prestasi-upload-nama");
const prestasiUploadLomba = document.getElementById("prestasi-upload-lomba");
const prestasiUploadTahun = document.getElementById("prestasi-upload-tahun");
const prestasiUploadConfirm = document.getElementById("prestasi-upload-confirm");

function getPrestasiData() {
  try {
    return JSON.parse(localStorage.getItem("lomba-prestasi")) || [];
  } catch { return []; }
}
function setPrestasiData(data) {
  localStorage.setItem("lomba-prestasi", JSON.stringify(data));
}
function renderPrestasiList() {
  if(!prestasiList) return;
  prestasiList.innerHTML = "";
  const data = getPrestasiData();
  if(data.length === 0) {
    prestasiList.innerHTML = '<div style="text-align:center;color:#888;">Belum ada data prestasi.</div>';
    return;
  }
  let table = `<table class='info-ujian-table'><thead><tr><th>Nama Siswa</th><th>Lomba/Prestasi</th><th>Tahun</th></tr></thead><tbody>`;
  data.forEach(item => {
    table += `<tr><td>${item.nama ? item.nama.replace(/</g, "&lt;") : "-"}</td><td>${item.lomba ? item.lomba.replace(/</g, "&lt;") : "-"}</td><td>${item.tahun ? item.tahun.replace(/</g, "&lt;") : "-"}</td></tr>`;
  });
  table += `</tbody></table>`;
  prestasiList.innerHTML = table;
}

if(prestasiDeleteBtn && prestasiDeletePopup && prestasiDeleteSelect && prestasiList) {
  prestasiDeleteBtn.addEventListener("click", function(e) {
    e.preventDefault();
    prestasiDeleteSelect.innerHTML = '<option value="">-- Pilih Data --</option>';
    const data = getPrestasiData();
    data.forEach((item, idx) => {
      const title = item.lomba || `Data ${idx+1}`;
      prestasiDeleteSelect.innerHTML += `<option value="${idx}">${title}</option>`;
    });
    prestasiDeletePopup.style.display = "flex";
  });
  if(prestasiDeleteConfirm) {
    prestasiDeleteConfirm.addEventListener("click", function() {
      const idx = prestasiDeleteSelect.value;
      if(idx === "") return;
      if(confirm("Yakin ingin menghapus data ini?")) {
        let data = getPrestasiData();
        data.splice(idx, 1);
        setPrestasiData(data);
        renderPrestasiList();
        prestasiDeletePopup.style.display = "none";
      }
    });
  }
  if(prestasiDeleteCancel) {
    prestasiDeleteCancel.addEventListener("click", function() {
      prestasiDeletePopup.style.display = "none";
    });
  }
  prestasiDeletePopup.addEventListener("click", function(e) {
    if(e.target === prestasiDeletePopup) {
      prestasiDeletePopup.style.display = "none";
    }
  });
}
if(prestasiUploadBtn && prestasiUploadPopup) {
  prestasiUploadBtn.addEventListener("click", function(e) {
    e.preventDefault();
    prestasiUploadPopup.style.display = "flex";
  });
  prestasiUploadPopup.addEventListener("click", function(e) {
    if(e.target === prestasiUploadPopup) {
      prestasiUploadPopup.style.display = "none";
    }
  });
}
if(prestasiUploadConfirm && prestasiUploadNama && prestasiUploadLomba && prestasiUploadTahun && prestasiList) {
  prestasiUploadConfirm.addEventListener("click", function() {
    const nama = prestasiUploadNama.value.trim();
    const lomba = prestasiUploadLomba.value.trim();
    const tahun = prestasiUploadTahun.value.trim();
    if(!nama && !lomba && !tahun) return;
    let data = getPrestasiData();
    data.unshift({ nama, lomba, tahun });
    setPrestasiData(data);
    renderPrestasiList();
    prestasiUploadPopup.style.display = "none";
    prestasiUploadNama.value = "";
    prestasiUploadLomba.value = "";
    prestasiUploadTahun.value = "";
  });
}
// Pastikan hanya render Prestasi di section Prestasi
window.addEventListener("DOMContentLoaded", function() {
  renderPrestasiList();
});
// ===== Navigasi OSIS & Prestasi =====
// ===== Navigasi Kontak Sekolah =====
const menuKontakSekolah = document.getElementById("menu-kontak-sekolah");
const sectionKontakSekolah = document.getElementById("section-kontak-sekolah");

function showKontakSekolah() {
  // Hide all main sections first
  if(sectionProfil) sectionProfil.style.display = "none";
  if(sectionJadwal) sectionJadwal.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Show Kontak Sekolah
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "block";
  // Set menu active state
  if(menuBeranda) menuBeranda.classList.remove("active");
  if(menuJadwal) menuJadwal.classList.remove("active");
  if(menuAgenda) menuAgenda.classList.remove("active");
  if(menuInfoUjian) menuInfoUjian.classList.remove("active");
  if(menuOsis) menuOsis.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.remove("active");
  if(menuKontakSekolah) menuKontakSekolah.classList.add("active");
}
if(menuKontakSekolah) {
  menuKontakSekolah.addEventListener("click", function(e) {
    e.preventDefault();
    showKontakSekolah();
  });
}
const menuOsis = document.getElementById("menu-osis");
const menuPrestasi = document.getElementById("menu-prestasi");
const sectionOsis = document.getElementById("section-osis");
const sectionPrestasi = document.getElementById("section-prestasi");

function showOsis() {
  // Hide all main sections first
  if(sectionProfil) sectionProfil.style.display = "none";
  if(sectionJadwal) sectionJadwal.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Show OSIS
  if(sectionOsis) sectionOsis.style.display = "block";
  // Set menu active state
  if(menuBeranda) menuBeranda.classList.remove("active");
  if(menuJadwal) menuJadwal.classList.remove("active");
  if(menuAgenda) menuAgenda.classList.remove("active");
  if(menuInfoUjian) menuInfoUjian.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.remove("active");
  if(menuOsis) menuOsis.classList.add("active");
}
function showPrestasi() {
  // Hide all main sections first
  if(sectionProfil) sectionProfil.style.display = "none";
  if(sectionJadwal) sectionJadwal.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Show Prestasi
  if(sectionPrestasi) sectionPrestasi.style.display = "block";
  // Set menu active state
  if(menuBeranda) menuBeranda.classList.remove("active");
  if(menuJadwal) menuJadwal.classList.remove("active");
  if(menuAgenda) menuAgenda.classList.remove("active");
  if(menuInfoUjian) menuInfoUjian.classList.remove("active");
  if(menuOsis) menuOsis.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.add("active");
}
if(menuOsis) {
  menuOsis.addEventListener("click", function(e) {
    e.preventDefault();
    showOsis();
  });
}
if(menuPrestasi) {
  menuPrestasi.addEventListener("click", function(e) {
    e.preventDefault();
    showPrestasi();
  });
}
// ===== Info Ujian & Kelulusan LocalStorage logic =====
const infoUjianDeleteBtn = document.getElementById("info-ujian-delete-btn");
const infoUjianDeletePopup = document.getElementById("info-ujian-delete-popup");
const infoUjianDeleteSelect = document.getElementById("info-ujian-delete-select");
const infoUjianDeleteConfirm = document.getElementById("info-ujian-delete-confirm");
const infoUjianDeleteCancel = document.getElementById("info-ujian-delete-cancel");
const infoUjianList = document.querySelector(".info-ujian-list");
const infoUjianUploadBtn = document.getElementById("info-ujian-upload-btn");
const infoUjianUploadPopup = document.getElementById("info-ujian-upload-popup");
const infoUjianUploadJenis = document.getElementById("info-ujian-upload-jenis");
const infoUjianUploadJadwal = document.getElementById("info-ujian-upload-jadwal");
const infoUjianUploadStatus = document.getElementById("info-ujian-upload-status");
const infoUjianUploadConfirm = document.getElementById("info-ujian-upload-confirm");

function getInfoUjianData() {
  try {
    return JSON.parse(localStorage.getItem("info-ujian")) || [];
  } catch { return []; }
}
function setInfoUjianData(data) {
  localStorage.setItem("info-ujian", JSON.stringify(data));
}
function renderInfoUjianList() {
  if(!infoUjianList) return;
  infoUjianList.innerHTML = "";
  const data = getInfoUjianData();
  if(data.length === 0) {
    infoUjianList.innerHTML = '<div style="text-align:center;color:#888;">Belum ada info ujian/kelulusan.</div>';
    return;
  }
  let table = `<table class='info-ujian-table'><thead><tr><th>Jenis Ujian</th><th>Jadwal</th><th>Status</th></tr></thead><tbody>`;
  data.forEach(item => {
    table += `<tr><td>${item.jenis ? item.jenis.replace(/</g, "&lt;") : "-"}</td><td>${item.jadwal ? item.jadwal.replace(/</g, "&lt;") : "-"}</td><td>${item.status ? item.status.replace(/</g, "&lt;") : "-"}</td></tr>`;
  });
  table += `</tbody></table>`;
  infoUjianList.innerHTML = table;
}

// Delete logic
if(infoUjianDeleteBtn && infoUjianDeletePopup && infoUjianDeleteSelect && infoUjianList) {
  infoUjianDeleteBtn.addEventListener("click", function(e) {
    e.preventDefault();
    // Populate select dengan info ujian yang ada
    infoUjianDeleteSelect.innerHTML = '<option value="">-- Pilih Info --</option>';
    const data = getInfoUjianData();
    data.forEach((item, idx) => {
      const title = item.jenis || `Info ${idx+1}`;
      infoUjianDeleteSelect.innerHTML += `<option value="${idx}">${title}</option>`;
    });
    infoUjianDeletePopup.style.display = "flex";
  });
  // Konfirmasi hapus
  if(infoUjianDeleteConfirm) {
    infoUjianDeleteConfirm.addEventListener("click", function() {
      const idx = infoUjianDeleteSelect.value;
      if(idx === "") return;
      if(confirm("Yakin ingin menghapus info ini?")) {
        let data = getInfoUjianData();
        data.splice(idx, 1);
        setInfoUjianData(data);
        renderInfoUjianList();
        infoUjianDeletePopup.style.display = "none";
      }
    });
  }
  // Batal
  if(infoUjianDeleteCancel) {
    infoUjianDeleteCancel.addEventListener("click", function() {
      infoUjianDeletePopup.style.display = "none";
    });
  }
  // Tutup popup jika klik di luar konten
  infoUjianDeletePopup.addEventListener("click", function(e) {
    if(e.target === infoUjianDeletePopup) {
      infoUjianDeletePopup.style.display = "none";
    }
  });
}
// Upload logic
if(infoUjianUploadBtn && infoUjianUploadPopup) {
  infoUjianUploadBtn.addEventListener("click", function(e) {
    e.preventDefault();
    infoUjianUploadPopup.style.display = "flex";
  });
  // Tutup popup jika klik di luar konten
  infoUjianUploadPopup.addEventListener("click", function(e) {
    if(e.target === infoUjianUploadPopup) {
      infoUjianUploadPopup.style.display = "none";
    }
  });
}
if(infoUjianUploadConfirm && infoUjianUploadJenis && infoUjianUploadJadwal && infoUjianUploadStatus && infoUjianList) {
  infoUjianUploadConfirm.addEventListener("click", function() {
    const jenis = infoUjianUploadJenis.value.trim();
    const jadwal = infoUjianUploadJadwal.value.trim();
    const status = infoUjianUploadStatus.value.trim();
    if(!jenis && !jadwal && !status) return;
    let data = getInfoUjianData();
    data.unshift({ jenis, jadwal, status });
    setInfoUjianData(data);
    renderInfoUjianList();
    infoUjianUploadPopup.style.display = "none";
    infoUjianUploadJenis.value = "";
    infoUjianUploadJadwal.value = "";
    infoUjianUploadStatus.value = "";
  });
}
// Render info ujian dari localStorage saat halaman dibuka
// Pastikan hanya render Info Ujian di section Info Ujian
window.addEventListener("DOMContentLoaded", function() {
  renderInfoUjianList();
});
// Agenda LocalStorage logic
const agendaDeleteBtn = document.getElementById("agenda-delete-btn");
const agendaDeletePopup = document.getElementById("agenda-delete-popup");
const agendaDeleteSelect = document.getElementById("agenda-delete-select");
const agendaDeleteConfirm = document.getElementById("agenda-delete-confirm");
const agendaDeleteCancel = document.getElementById("agenda-delete-cancel");
const agendaList = document.querySelector(".agenda-list");

function getAgendaData() {
  try {
    return JSON.parse(localStorage.getItem("agenda-sekolah")) || [];
  } catch { return []; }
}
function setAgendaData(data) {
  localStorage.setItem("agenda-sekolah", JSON.stringify(data));
}
function renderAgendaList() {
  if(!agendaList) return;
  agendaList.innerHTML = "";
  const data = getAgendaData();
  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "agenda-item";
    let imgTag = item.img ? `<img src="${item.img}" alt="Agenda">` : "";
    div.innerHTML = `
      ${imgTag}
      <div class="agenda-content">
        <div class="agenda-title">${item.name ? item.name.replace(/</g, "&lt;") : "Agenda Baru"}</div>
        <div class="agenda-desc">${item.desc ? item.desc.replace(/</g, "&lt;") : ""}</div>
        <div class="agenda-date">${item.tgl}</div>
      </div>
    `;
    agendaList.appendChild(div);
  });
}

if(agendaDeleteBtn && agendaDeletePopup && agendaDeleteSelect && agendaList) {
  agendaDeleteBtn.addEventListener("click", function(e) {
    e.preventDefault();
    // Populate select dengan agenda-item yang ada
    agendaDeleteSelect.innerHTML = '<option value="">-- Pilih Agenda --</option>';
    const data = getAgendaData();
    data.forEach((item, idx) => {
      const title = item.name || `Agenda ${idx+1}`;
      agendaDeleteSelect.innerHTML += `<option value="${idx}">${title}</option>`;
    });
    agendaDeletePopup.style.display = "flex";
  });
  // Konfirmasi hapus
  if(agendaDeleteConfirm) {
    agendaDeleteConfirm.addEventListener("click", function() {
      const idx = agendaDeleteSelect.value;
      if(idx === "") return;
      if(confirm("Yakin ingin menghapus agenda ini?")) {
        let data = getAgendaData();
        data.splice(idx, 1);
        setAgendaData(data);
        renderAgendaList();
        agendaDeletePopup.style.display = "none";
      }
    });
  }
  // Batal
  if(agendaDeleteCancel) {
    agendaDeleteCancel.addEventListener("click", function() {
      agendaDeletePopup.style.display = "none";
    });
  }
  // Tutup popup jika klik di luar konten
  agendaDeletePopup.addEventListener("click", function(e) {
    if(e.target === agendaDeletePopup) {
      agendaDeletePopup.style.display = "none";
    }
  });
}
// Popup Upload Agenda & logic tambah agenda
const agendaUploadBtn = document.getElementById("agenda-upload-btn");
const agendaUploadPopup = document.getElementById("agenda-upload-popup");
const agendaUploadName = document.getElementById("agenda-upload-name");
const agendaUploadFile = document.getElementById("agenda-upload-file");
const agendaUploadDesc = document.getElementById("agenda-upload-desc");
const agendaUploadConfirm = document.getElementById("agenda-upload-confirm");
if(agendaUploadBtn && agendaUploadPopup) {
  agendaUploadBtn.addEventListener("click", function(e) {
    e.preventDefault();
    agendaUploadPopup.style.display = "flex";
  });
  // Tutup popup jika klik di luar konten
  agendaUploadPopup.addEventListener("click", function(e) {
    if(e.target === agendaUploadPopup) {
      agendaUploadPopup.style.display = "none";
    }
  });
}

if(agendaUploadConfirm && agendaUploadFile && agendaUploadDesc && agendaUploadName && agendaList) {
  agendaUploadConfirm.addEventListener("click", function() {
    const file = agendaUploadFile.files[0];
    const desc = agendaUploadDesc.value.trim();
    const name = agendaUploadName.value.trim();
    if(!file && !desc && !name) return;
    // Buat tanggal hari ini
    const now = new Date();
    const tgl = now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    function saveAndRender(imgSrc) {
      let data = getAgendaData();
      data.unshift({ img: imgSrc, desc, name, tgl });
      setAgendaData(data);
      renderAgendaList();
    }
    if(file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = function(e) {
        saveAndRender(e.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      saveAndRender(null);
    }
    agendaUploadPopup.style.display = "none";
    agendaUploadFile.value = "";
    agendaUploadDesc.value = "";
    agendaUploadName.value = "";
  });
}

// Render agenda dari localStorage saat halaman dibuka
// Pastikan hanya render Agenda di section Agenda
window.addEventListener("DOMContentLoaded", function() {
  renderAgendaList();
});
// Agenda Sekolah & Info Ujian Navigation
const menuAgenda = document.getElementById("menu-agenda-sekolah");
const sectionAgenda = document.getElementById("section-agenda-sekolah");
const menuInfoUjian = document.getElementById("menu-info-ujian");
const sectionInfoUjian = document.getElementById("section-info-ujian");

function showAgenda() {
  // Hide all main sections first
  if(sectionProfil) sectionProfil.style.display = "none";
  if(sectionJadwal) sectionJadwal.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Show Agenda
  if(sectionAgenda) sectionAgenda.style.display = "block";
  // Set menu active state
  if(menuBeranda) menuBeranda.classList.remove("active");
  if(menuJadwal) menuJadwal.classList.remove("active");
  if(menuAgenda) menuAgenda.classList.add("active");
  if(menuInfoUjian) menuInfoUjian.classList.remove("active");
  if(menuOsis) menuOsis.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.remove("active");
}
function showInfoUjian() {
  // Hide all main sections first
  if(sectionProfil) sectionProfil.style.display = "none";
  if(sectionJadwal) sectionJadwal.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Show Info Ujian
  if(sectionInfoUjian) sectionInfoUjian.style.display = "block";
  // Set menu active state
  if(menuBeranda) menuBeranda.classList.remove("active");
  if(menuJadwal) menuJadwal.classList.remove("active");
  if(menuAgenda) menuAgenda.classList.remove("active");
  if(menuInfoUjian) menuInfoUjian.classList.add("active");
  if(menuOsis) menuOsis.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.remove("active");
}
if(menuAgenda) {
  menuAgenda.addEventListener("click", function(e) {
    e.preventDefault();
    showAgenda();
  });
}
if(menuInfoUjian) {
  menuInfoUjian.addEventListener("click", function(e) {
    e.preventDefault();
    showInfoUjian();
  });
}
// Popup Admin di header
const profileAdmin = document.getElementById("profile-admin");
const adminPopup = document.getElementById("admin-popup");
if(profileAdmin && adminPopup) {
  profileAdmin.addEventListener("click", function(e) {
    e.stopPropagation();
    if(adminPopup.style.display === "none" || adminPopup.style.display === "") {
      adminPopup.style.display = "flex";
    } else {
      adminPopup.style.display = "none";
    }
  });
  // Tutup popup jika klik di luar
  document.addEventListener("click", function(e) {
    if (!adminPopup.contains(e.target) && e.target !== profileAdmin) {
      adminPopup.style.display = "none";
    }
  });
}
// Dropdown interaktif
const submenuParents = document.querySelectorAll(".has-submenu > a");

submenuParents.forEach(parent => {
  parent.addEventListener("click", e => {
    e.preventDefault();

    const li = parent.parentElement;
    li.classList.toggle("active");

    // Tutup submenu lain saat membuka submenu baru
    submenuParents.forEach(other => {
      if (other !== parent) {
        other.parentElement.classList.remove("active");
      }
    });
  });
});

// Navigasi menu utama: Beranda (Profil) & Jadwal Pelajaran
const menuBeranda = document.getElementById("menu-beranda");
const menuJadwal = document.getElementById("menu-jadwal-pelajaran");
const sectionProfil = document.getElementById("section-profil");
const sectionJadwal = document.getElementById("section-jadwal-pelajaran");
const menuProfilSekolah = document.getElementById("menu-profil-sekolah");

function showProfilSekolah() {
  if(sectionProfil) sectionProfil.style.display = "block";
  if(sectionJadwal) sectionJadwal.style.display = "none";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Set tombol header aktif
  if(menuProfilSekolah) menuProfilSekolah.classList.add("active");
  if(menuBeranda) menuBeranda.classList.remove("active");
  if(menuJadwal) menuJadwal.classList.remove("active");
  if(menuAgenda) menuAgenda.classList.remove("active");
  if(menuInfoUjian) menuInfoUjian.classList.remove("active");
  if(menuOsis) menuOsis.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.remove("active");
  if(menuKontakSekolah) menuKontakSekolah.classList.remove("active");
}

function showBeranda() {
  if(sectionProfil) sectionProfil.style.display = "none";
  if(sectionJadwal) sectionJadwal.style.display = "none";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Tampilkan section beranda (profil ringkas)
  if(sectionProfil) sectionProfil.style.display = "block";
  // Set menu aktif
  if(menuProfilSekolah) menuProfilSekolah.classList.remove("active");
  if(menuBeranda) menuBeranda.classList.add("active");
  if(menuJadwal) menuJadwal.classList.remove("active");
  if(menuAgenda) menuAgenda.classList.remove("active");
  if(menuInfoUjian) menuInfoUjian.classList.remove("active");
  if(menuOsis) menuOsis.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.remove("active");
  if(menuKontakSekolah) menuKontakSekolah.classList.remove("active");
}

function showJadwal() {
  if(sectionProfil) sectionProfil.style.display = "none";
  if(sectionJadwal) sectionJadwal.style.display = "block";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Set menu aktif
  if(menuProfilSekolah) menuProfilSekolah.classList.remove("active");
  if(menuBeranda) menuBeranda.classList.remove("active");
  if(menuJadwal) menuJadwal.classList.add("active");
  if(menuAgenda) menuAgenda.classList.remove("active");
  if(menuInfoUjian) menuInfoUjian.classList.remove("active");
  if(menuOsis) menuOsis.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.remove("active");
  if(menuKontakSekolah) menuKontakSekolah.classList.remove("active");
}

if(menuProfilSekolah) {
  menuProfilSekolah.addEventListener("click", function(e) {
    e.preventDefault();
    showProfilSekolah();
  });
}
if(menuBeranda) {
  menuBeranda.addEventListener("click", function(e) {
    e.preventDefault();
    showBeranda();
  });
}
if(menuJadwal) {
  menuJadwal.addEventListener("click", function(e) {
    e.preventDefault();
    showJadwal();
  });
}

function showBeranda() {
  sectionProfil.style.display = "block";
  sectionJadwal.style.display = "none";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Set menu aktif
  if(menuBeranda) menuBeranda.classList.add("active");
  if(menuJadwal) menuJadwal.classList.remove("active");
  if(menuAgenda) menuAgenda.classList.remove("active");
  if(menuInfoUjian) menuInfoUjian.classList.remove("active");
  if(menuOsis) menuOsis.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.remove("active");
  if(menuKontakSekolah) menuKontakSekolah.classList.remove("active");
}

function showJadwal() {
  sectionProfil.style.display = "none";
  sectionJadwal.style.display = "block";
  if(sectionAgenda) sectionAgenda.style.display = "none";
  if(sectionInfoUjian) sectionInfoUjian.style.display = "none";
  if(sectionOsis) sectionOsis.style.display = "none";
  if(sectionPrestasi) sectionPrestasi.style.display = "none";
  if(sectionKontakSekolah) sectionKontakSekolah.style.display = "none";
  // Set menu aktif
  if(menuBeranda) menuBeranda.classList.remove("active");
  if(menuJadwal) menuJadwal.classList.add("active");
  if(menuAgenda) menuAgenda.classList.remove("active");
  if(menuInfoUjian) menuInfoUjian.classList.remove("active");
  if(menuOsis) menuOsis.classList.remove("active");
  if(menuPrestasi) menuPrestasi.classList.remove("active");
  if(menuKontakSekolah) menuKontakSekolah.classList.remove("active");
}

if(menuBeranda) {
  menuBeranda.addEventListener("click", function(e) {
    e.preventDefault();
    showBeranda();
  });
}
if(menuJadwal) {
  menuJadwal.addEventListener("click", function(e) {
    e.preventDefault();
    showJadwal();
  });
}

// Kembali ke profil jika klik logo/header (opsional, jika ada logo/header clickable)
const header = document.querySelector(".header");
if (header) {
  header.addEventListener("click", function() {
    showBeranda();
  });
}

// Tampilkan Beranda (Profil) saat pertama kali halaman dibuka
window.addEventListener("DOMContentLoaded", function() {
  showBeranda();
});
