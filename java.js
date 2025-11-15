// Template data untuk konten section
const sectionContent = {
    welcomeCard: {
      h1: 'Selamat Datang, Nama Mahasiswa',
      h2: 'Kelas SI-3F',
      p: 'Kamu memiliki Statistik, 3 Progres Kelas, 4 Aktifitas Selanjutnya dan 3 Lampiran Dokumen yang ada pada aplikasi ini.',
      avatar: 'profil.jpg'
    },
    progresKelas: [
      { title: 'Matakuliah A', sub: '78 Pendaftar' },
      { title: 'Matakuliah B', sub: '30 Pendaftar' },
      { title: 'Matakuliah C', sub: '40 Pendaftar' },
      { title: 'Matakuliah D', sub: '10 Pendaftar' }
    ],
    aktifitas: [
      { title: 'Perkuliahan Daring 1', date: 'Senin, 15 Januari 2025' },
      { title: 'Perkuliahan Daring 1', date: 'Selasa, 15 Februari 2025' },
      { title: 'Perkuliahan Daring 1', date: 'Rabu, 15 Maret 2025' },
      { title: 'Perkuliahan Daring 1', date: 'Kamis, 15 April 2025' }
    ],
    lampiran: [
      { title: 'Lampiran Dokumen 1', desc: 'Matakuliah A | Tugas Bersama Perkuliahan Daring' },
      { title: 'Lampiran Dokumen 2', desc: 'Matakuliah B | Tugas Bersama Perkuliahan Daring' },
      { title: 'Lampiran Dokumen 3', desc: 'Matakuliah C | Tugas Bersama Perkuliahan Daring' }
    ]
  };
  
  // Generate HTML untuk welcome card
  function createWelcomeCard() {
    const { h1, h2, p, avatar } = sectionContent.welcomeCard;
    return `
      <div class="welcome-card">
        <div>
          <h1>${h1}</h1>
          <h2>${h2}</h2>
          <p>${p}</p>
        </div>
        <div class="avatar-wrap">
          <img src="profil.jpg" alt="avatar" class="profile-img">
        </div>
      </div>
    `;
  }
  
  // Generate HTML untuk dashboard grid
  function createDashboardGrid() {
    const progresHTML = sectionContent.progresKelas.map(item => `
      <li class="list-tile">
        <div class="tile-title">${item.title}</div>
        <div class="tile-sub">${item.sub}</div>
      </li>
    `).join('');
  
    const aktifitasHTML = sectionContent.aktifitas.map(item => `
      <li class="list-tile">
        <div class="tile-title">${item.title}</div>
        <div class="tile-sub link">${item.date}</div>
      </li>
    `).join('');
  
    return `
      <div class="dashboard-grid">
        <div class="card statistik">
          <h3>Statistik Mahasiswa</h3>
          <img src="diagram.jpeg" alt="Statistik Mahasiswa" class="chart-placeholder">
        </div>
        <div class="card progres">
          <h3>Progres Kelas</h3>
          <ul>${progresHTML}</ul>
        </div>
        <div class="card aktivitas">
          <h3>Aktifitas Selanjutnya</h3>
          <ul>${aktifitasHTML}</ul>
        </div>
      </div>
    `;
  }
  
  // Generate HTML untuk lampiran
  function createLampiran() {
    const lampiranHTML = sectionContent.lampiran.map(item => `
      <li class="attachment-row">
        <span class="attach-title">${item.title}</span>
        <span class="attach-desc">${item.desc}</span>
        <span class="divider">|</span>
        <a href="#">Lihat Dokumen</a>
      </li>
    `).join('');
  
    return `
      <div class="card lampiran">
        <h3>Lampiran</h3>
        <ul>${lampiranHTML}</ul>
      </div>
    `;
  }
  
  // Generate section lengkap
  function createSection(id) {
    return `
      <section id="${id}" class="content-section ${id === 'home' ? 'active' : ''}">
        ${createWelcomeCard()}
        ${createDashboardGrid()}
        ${createLampiran()}
      </section>
    `;
  }
  
  // Generate semua sections saat halaman dimuat
  function initializeSections() {
    const sections = ['home', 'mahasiswa', 'kelas', 'aktifitas', 'statistik', 'dokumen', 'settings'];
    const mainContent = document.getElementById('mainContent');
    mainContent.innerHTML = sections.map(id => createSection(id)).join('');
  }
  
  // Fungsi untuk menampilkan section dan mengubah nama/kelas
  function showSection(id) {
    const sections = document.querySelectorAll('.content-section');
    const menuItems = document.querySelectorAll('.sidebar li');
  
    // Toggle active class
    sections.forEach(section => section.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  
    menuItems.forEach(item => item.classList.remove('active'));
    const activeItem = Array.from(menuItems).find(li => 
      li.textContent.trim().toLowerCase() === id || 
      (id === 'home' && li.textContent.trim() === 'Home')
    );
    if (activeItem) activeItem.classList.add('active');
  
    // Update nama mahasiswa dan kelas berdasarkan menu
    const activeSection = document.getElementById(id);
    if (activeSection) {
      const welcomeCard = activeSection.querySelector('.welcome-card');
      if (welcomeCard) {
        const h1 = welcomeCard.querySelector('h1');
        const h2 = welcomeCard.querySelector('h2');
  
        // Reset ke default
        if (h1) h1.textContent = 'Selamat Datang, Nazwa';
        if (h2) h2.textContent = 'Kelas SI-3F';
  
        // Update untuk menu mahasiswa
        if (id === 'mahasiswa' && h1) {
          h1.textContent = 'Selamat Datang, Nazwa';
        }
  
        // Update untuk menu kelas
        if (id === 'kelas') {
          if (h1) h1.textContent = 'Selamat Datang, Nazwa';
          if (h2) h2.textContent = 'Kelas SI-3L';
        }
      }
  
      // Update warna container statistik mahasiswa untuk menu aktifitas
      const statistikCard = activeSection.querySelector('.card.statistik');
      if (statistikCard) {
        statistikCard.style.backgroundColor = 'white';
        if (id === 'aktifitas') {
          statistikCard.style.backgroundColor = 'pink';
        }
      }
  
      // Update warna container progres kelas untuk menu statistik
      const progresCard = activeSection.querySelector('.card.progres');
      if (progresCard) {
        progresCard.style.backgroundColor = 'white';
        if (id === 'statistik') {
          progresCard.style.backgroundColor = 'pink';
        }
      }
  
      // Update warna container aktifitas selanjutnya untuk menu dokumen
      const aktivitasCard = activeSection.querySelector('.card.aktivitas');
      if (aktivitasCard) {
        aktivitasCard.style.backgroundColor = 'white';
        if (id === 'dokumen') {
          aktivitasCard.style.backgroundColor = 'pink';
        }
      }
  
      // Update warna container lampiran untuk menu settings
      const lampiranCard = activeSection.querySelector('.card.lampiran');
      if (lampiranCard) {
        lampiranCard.style.backgroundColor = 'white';
        if (id === 'settings') {
          lampiranCard.style.backgroundColor = 'pink';
        }
      }
    }
  }
  
  // Initialize saat DOM ready
  document.addEventListener('DOMContentLoaded', initializeSections);