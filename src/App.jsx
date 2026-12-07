import { useState } from 'react';
import './App.css';

const CV_DATA = {
  nama: 'FADHLI AL FAJRI',
  posisi: 'JUNIOR IT PROFESSIONAL',
  lokasi: 'Palmerah, Jakarta',
  telepon: '+62 812 8917 7811',
  whatsapp: '6281289177811',
  email: 'fadhlialf4@gmail.com',
  profil:
    'Profesional muda yang disiplin, terorganisir, dan memiliki minat mendalam pada pengembangan strategi pemasaran. Menguasai konsep dasar marketing serta mahir dalam pengoperasian perangkat komputer. Terbiasa bekerja dengan target waktu yang ketat secara akurat dan siap berkontribusi aktif dalam tim pemasaran.',
  pengalaman: [
    {
      instansi: 'RUMAH IT INDONESIA',
      lokasi: 'Kretek, Yogyakarta',
      peran: 'Web Development',
      periode: 'September 2025 - Agustus 2026',
      poin: [
        'Menguasai dasar-dasar pengembangan web menggunakan HTML, CSS, dan JavaScript.',
        'Membangun proyek website kursus belajar interaktif dengan antarmuka yang responsif serta struktur data yang teratur.'
      ]
    },
    {
      instansi: 'PKL - LOTTE SHOPPING INDONESIA',
      lokasi: 'Meruya, Jakarta Barat',
      peran: 'Staff Administrasi',
      periode: 'Februari - Maret 2024',
      poin: [
        'Mengolah dan merekap data kehadiran harian siswa serta karyawan secara terstruktur menggunakan Microsoft Excel.',
        'Menyusun, memvalidasi, dan merapikan dokumen data identitas siswa secara akurat dengan Microsoft Word dan Microsoft Excel.',
        'Mengoperasikan Microsoft Excel untuk pencatatan transaksi harian serta menyusun laporan operasional dan absensi menggunakan Microsoft Word.'
      ]
    }
  ],
  pendidikan: [
    {
      sekolah: 'SMKS SATRIA',
      jurusan: 'Pemasaran',
      periode: '2022 - 2025',
      poin: [
        'Menguasai operasional dasar ritel, penataan produk (visual merchandising), dan pemeliharaan area kerja.',
        'Berpengalaman dalam perhitungan stok barang (stock opname) serta administrasi operasional ritel.',
        'Menerapkan komunikasi kerja aktif dan standar perilaku profesional di lingkungan kerja.'
      ]
    }
  ],
  keahlian: [
    {
      kategori: 'Web Development & Teknis',
      deskripsi: 'Pengembangan antarmuka web responsif dan pengelolaan struktur data dasar.',
      daftar: ['HTML', 'CSS', 'JavaScript', 'Pengoperasian Komputer']
    },
    {
      kategori: 'Administrasi & Perkantoran',
      deskripsi: 'Pencatatan transaksi, rekapitulasi absensi, dan validasi dokumen operasional.',
      daftar: ['Microsoft Excel', 'Microsoft Word', 'Data Entry', 'Rekapitulasi & Laporan']
    },
    {
      kategori: 'Ritel & Pemasaran',
      deskripsi: 'Strategi dasar pemasaran, tata kelola stok barang, dan komunikasi pelanggan.',
      daftar: ['Strategi Pemasaran', 'Visual Merchandising', 'Stock Opname', 'Komunikasi Kerja']
    }
  ]
};

export default function App() {
  const [activePage, setActivePage] = useState('beranda');
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ nama: '', email: '', pesan: '' });
  const [formSent, setFormSent] = useState(false);

  const navItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'pengalaman', label: 'Pengalaman' },
    { id: 'pendidikan', label: 'Pendidikan & Keahlian' },
    { id: 'kontak', label: 'Kontak' }
  ];

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CV_DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.nama.trim() || !formState.pesan.trim()) return;
    setFormSent(true);
    setFormState({ nama: '', email: '', pesan: '' });
    setTimeout(() => setFormSent(false), 4000);
  };

  return (
    <div className={`app-root ${darkMode ? 'dark' : ''}`}>
      {/* Header / Navigasi */}
      <header className="navbar">
        <div className="container navbar-inner">
          <button className="brand" onClick={() => handleNavigate('beranda')}>
            <span className="brand-badge">FA</span>
            <span>Fadhli Al Fajri</span>
          </button>

          <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
                onClick={() => handleNavigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="btn btn-outline"
              onClick={() => setShowPrintModal(true)}
              title="Pratinjau & Cetak CV"
            >
              Pratinjau CV
            </button>
            <button
              className="icon-btn"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Ubah tema"
              title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button
              className="icon-btn mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* Konten Multi-Page */}
      <main className="main-content">
        <div className="container">
          {/* HALAMAN 1: BERANDA */}
          {activePage === 'beranda' && (
            <section className="page-section">
              <div className="hero-card">
                <div className="status-pill">
                  <span className="status-dot"></span>
                  Siap Berkontribusi & Terbuka untuk Peluang Kerja
                </div>
                <h1 className="hero-title">{CV_DATA.nama}</h1>
                <p className="hero-subtitle">{CV_DATA.posisi}</p>
                <p className="hero-bio">{CV_DATA.profil}</p>

                <div className="hero-meta">
                  <span className="meta-item">📍 {CV_DATA.lokasi}</span>
                  <span className="meta-item">📞 {CV_DATA.telepon}</span>
                  <span className="meta-item">✉️ {CV_DATA.email}</span>
                </div>

                <div className="hero-actions">
                  <button
                    className="btn btn-primary"
                    onClick={() => handleNavigate('pengalaman')}
                  >
                    Lihat Pengalaman Kerja →
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={() => setShowPrintModal(true)}
                  >
                    Cetak / Simpan PDF
                  </button>
                  <button
                    className="btn btn-outline"
                    onClick={() => handleNavigate('kontak')}
                  >
                    Hubungi Saya
                  </button>
                </div>
              </div>

              <div className="section-header">
                <h2 className="section-title">Ringkasan Kompetensi Utama</h2>
                <p className="section-desc">
                  Kombinasi latar belakang pemasaran, administrasi perkantoran, dan pengembangan web.
                </p>
              </div>

              <div className="grid-3">
                {CV_DATA.keahlian.map((item) => (
                  <div className="card" key={item.kategori}>
                    <h3 className="card-title">{item.kategori}</h3>
                    <p className="section-desc">{item.deskripsi}</p>
                    <div className="tag-group">
                      {item.daftar.map((skill) => (
                        <span className="tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* HALAMAN 2: PENGALAMAN */}
          {activePage === 'pengalaman' && (
            <section className="page-section">
              <div className="section-header">
                <h2 className="section-title">Pengalaman Kerja & Pelatihan</h2>
                <p className="section-desc">
                  Riwayat pengalaman di bidang pengembangan web dan administrasi operasional.
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {CV_DATA.pengalaman.map((exp) => (
                  <article className="card" key={exp.instansi}>
                    <span className="card-period">{exp.periode}</span>
                    <h3 className="card-title">{exp.peran}</h3>
                    <p className="card-subtitle">
                      {exp.instansi} — {exp.lokasi}
                    </p>
                    <ul className="bullet-list" style={{ marginTop: '14px' }}>
                      {exp.poin.map((tugas, idx) => (
                        <li key={idx}>{tugas}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* HALAMAN 3: PENDIDIKAN & KEAHLIAN */}
          {activePage === 'pendidikan' && (
            <section className="page-section">
              <div className="section-header">
                <h2 className="section-title">Pendidikan</h2>
                <p className="section-desc">
                  Latar belakang pendidikan kejuruan di bidang pemasaran dan operasional ritel.
                </p>
              </div>

              {CV_DATA.pendidikan.map((edu) => (
                <article className="card" key={edu.sekolah} style={{ marginBottom: '32px' }}>
                  <span className="card-period">{edu.periode}</span>
                  <h3 className="card-title">
                    {edu.sekolah} — Jurusan {edu.jurusan}
                  </h3>
                  <ul className="bullet-list" style={{ marginTop: '14px' }}>
                    {edu.poin.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}

              <div className="section-header">
                <h2 className="section-title">Keahlian & Kemampuan</h2>
                <p className="section-desc">
                  Keterampilan teknis dan operasional yang dikuasai.
                </p>
              </div>

              <div className="grid-3">
                {CV_DATA.keahlian.map((item) => (
                  <div className="card" key={item.kategori}>
                    <h3 className="card-title">{item.kategori}</h3>
                    <p className="section-desc">{item.deskripsi}</p>
                    <div className="tag-group">
                      {item.daftar.map((skill) => (
                        <span className="tag" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* HALAMAN 4: KONTAK */}
          {activePage === 'kontak' && (
            <section className="page-section">
              <div className="section-header">
                <h2 className="section-title">Hubungi Saya</h2>
                <p className="section-desc">
                  Silakan hubungi melalui informasi kontak di bawah ini atau kirim pesan langsung.
                </p>
              </div>

              <div className="grid-2">
                <div className="card">
                  <h3 className="card-title">Informasi Kontak</h3>
                  <p className="section-desc" style={{ marginBottom: '18px' }}>
                    Tersedia untuk diskusi peluang kerja di bidang IT, administrasi, maupun pemasaran.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div>
                      <strong>Domisili:</strong>
                      <p className="section-desc">{CV_DATA.lokasi}</p>
                    </div>
                    <div>
                      <strong>Telepon / WhatsApp:</strong>
                      <p className="section-desc">{CV_DATA.telepon}</p>
                    </div>
                    <div>
                      <strong>Email:</strong>
                      <p className="section-desc">{CV_DATA.email}</p>
                    </div>
                  </div>

                  <div className="hero-actions" style={{ marginTop: '22px' }}>
                    <a
                      className="btn btn-primary"
                      href={`https://wa.me/${CV_DATA.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Chat WhatsApp
                    </a>
                    <button className="btn btn-outline" onClick={handleCopyEmail}>
                      {copied ? 'Email Tersalin ✓' : 'Salin Email'}
                    </button>
                  </div>
                </div>

                <div className="card">
                  <h3 className="card-title">Kirim Pesan Cepat</h3>
                  <form onSubmit={handleFormSubmit} style={{ marginTop: '14px' }}>
                    <div className="form-group">
                      <label className="form-label">Nama Lengkap</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Masukkan nama Anda"
                        value={formState.nama}
                        onChange={(e) => setFormState({ ...formState, nama: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-input"
                        placeholder="nama@perusahaan.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Pesan</label>
                      <textarea
                        rows="4"
                        className="form-textarea"
                        placeholder="Tuliskan pesan atau informasi lowongan..."
                        value={formState.pesan}
                        onChange={(e) => setFormState({ ...formState, pesan: e.target.value })}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                      Kirim Pesan
                    </button>
                    {formSent && (
                      <div className="alert-success">
                        Terima kasih! Pesan Anda telah tercatat.
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {CV_DATA.nama}</span>
          <span>{CV_DATA.lokasi} • {CV_DATA.email}</span>
        </div>
      </footer>

      {/* Modal Pratinjau & Cetak CV */}
      {showPrintModal && (
        <div className="modal-backdrop" onClick={() => setShowPrintModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-toolbar">
              <strong>Pratinjau Dokumen CV</strong>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-primary" onClick={() => window.print()}>
                  Cetak / Simpan PDF
                </button>
                <button className="btn btn-outline" onClick={() => setShowPrintModal(false)}>
                  Tutup
                </button>
              </div>
            </div>

            <div className="cv-sheet">
              <h1>{CV_DATA.nama}</h1>
              <div className="role">{CV_DATA.posisi}</div>
              <div className="contact-line">
                {CV_DATA.lokasi} | Telepon: {CV_DATA.telepon} | Email: {CV_DATA.email}
              </div>

              <h3>PROFILE</h3>
              <p>{CV_DATA.profil}</p>

              <h3>PENGALAMAN</h3>
              {CV_DATA.pengalaman.map((exp) => (
                <div key={exp.instansi} style={{ marginBottom: '12px' }}>
                  <strong>
                    {exp.instansi} - {exp.lokasi.toUpperCase()}
                  </strong>
                  <div>
                    <em>
                      {exp.peran} ({exp.periode})
                    </em>
                  </div>
                  <ul>
                    {exp.poin.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <h3>PENDIDIKAN</h3>
              {CV_DATA.pendidikan.map((edu) => (
                <div key={edu.sekolah}>
                  <strong>
                    {edu.sekolah} ({edu.periode}) - {edu.jurusan.toUpperCase()}
                  </strong>
                  <ul>
                    {edu.poin.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}