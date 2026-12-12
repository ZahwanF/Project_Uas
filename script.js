
$(document).ready(function () {

  // TOGGLE SIDEBAR
$("#toggleSidebar").on("click", function () {

    if (window.innerWidth <= 768) {
        $("body").toggleClass("sidebar-open");
    } else {
        $("body").toggleClass("sidebar-hidden");

        localStorage.setItem(
            "sidebarHidden",
            $("body").hasClass("sidebar-hidden")
        );
    }

});

// TUTUP SIDEBAR KETIKA OVERLAY DIKLIK
$(document).on("click", ".sidebar-overlay", function () {
    $("body").removeClass("sidebar-open");
});
    $(".sidebar a").on("click", function () {
    if (window.innerWidth <= 768) {
        $("body").removeClass("sidebar-open");
    }
});

    // MEMULIHKAN KONDISI SIDEBAR
    if (localStorage.getItem("sidebarHidden") === "true") {
        $("body").addClass("sidebar-hidden");
    }

    // MODE TERANG DAN GELAP
    function aturTema(tema) {
        $("body").attr("data-theme", tema);

        $("#toggleTheme").html(
            tema === "dark"
                ? '<i class="bi bi-sun-fill"></i>'
                : '<i class="bi bi-moon-stars-fill"></i>'
        );

        localStorage.setItem("temaEMS", tema);
    }

    // MEMUAT TEMA TERSIMPAN
    let temaTersimpan = localStorage.getItem("temaEMS") || "light";
    aturTema(temaTersimpan);

    // GANTI TEMA
    $("#toggleTheme").on("click", function () {
        let temaSekarang = $("body").attr("data-theme");

        aturTema(
            temaSekarang === "dark" ? "light" : "dark"
        );
    });


    // DATA SEMINAR
    const events = [
        {
            id: 1,
            nama: "Membangun Bisnis dari Nol",
            kategori: "Bisnis",
            tanggal: "20 Desember 2026",
            waktu: "09.00 - 12.00 WIB",
            lokasi: "Aula Universitas Pamulang Serang",
            harga: 75000,
            kuota: 100,
            deskripsi: "Seminar mengenai langkah awal membangun bisnis, menyusun strategi usaha, dan mengembangkan peluang kewirausahaan."
        },
        {
            id: 2,
            nama: "Strategi Digital Marketing UMKM",
            kategori: "Digital Marketing",
            tanggal: "10 Januari 2027",
            waktu: "09.00 - 12.00 WIB",
            lokasi: "Gedung A Universitas Pamulang Serang",
            harga: 50000,
            kuota: 100,
            deskripsi: "Mempelajari strategi pemasaran digital melalui media sosial untuk meningkatkan penjualan UMKM."
        },
        {
            id: 3,
            nama: "Inovasi Produk dan Brand",
            kategori: "Inovasi",
            tanggal: "24 Januari 2027",
            waktu: "13.00 - 16.00 WIB",
            lokasi: "Aula Kampus Universitas Pamulang Serang",
            harga: 60000,
            kuota: 80,
            deskripsi: "Mempelajari cara menciptakan produk inovatif, membangun identitas merek, dan menarik pelanggan."
        },
        {
            id: 4,
            nama: "Membangun Bisnis Adaptif di Era Ekonomi Digital",
            kategori: "Digital Marketing",
            tanggal: "30 Januari 2027",
            waktu: "08.00 - 12.00 WIB",
            lokasi: "Aula Kampus Universitas Pamulang Serang",
            harga: 75000,
            kuota: 150,
            deskripsi: "Membangun Bisnis Adaptif di Era Ekonomi Digital: Strategi Bertahan, Berinovasi, dan Bertumbuh di Tengah Perubahan Pasar."
        }
    ];

    let peserta = JSON.parse(localStorage.getItem("pesertaEMS") || "[]");

    function simpan() {
        localStorage.setItem("pesertaEMS", JSON.stringify(peserta));
    }

    function rupiah(angka) {
        return "Rp" + Number(angka).toLocaleString("id-ID");
    }

    function aman(teks) {
        return String(teks ?? "").replace(/[&<>"']/g, function (c) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[c];
        });
    }

    function ambilEvent(id) {
        return events.find(e => e.id === Number(id));
    }

    // DASHBOARD
    if ($("#dashboardEvents").length) {

        $("#totalEvent").text(events.length);
        $("#totalPendaftar").text(peserta.length);

        $("#totalLunas").text(
            peserta.filter(p => p.status === "Lunas").length
        );

        $("#totalSertifikat").text(
            peserta.filter(p => p.status === "Lunas").length
        );

        events.forEach(e => {
            $("#dashboardEvents").append(`
                <div class="col-md-4">
                    <div class="event-card">
                        <div class="event-poster">
                            <span>${aman(e.kategori)}<br>
                            SEMINAR KEWIRAUSAHAAN</span>
                        </div>
                        <div class="event-card-body">
                            <h6>${aman(e.nama)}</h6>
                            <p class="text-muted">${aman(e.tanggal)}</p>
                            <strong>${rupiah(e.harga)}</strong>
                            <a href="event.html" class="btn btn-primary d-block mt-3">
                                Lihat Detail
                            </a>
                        </div>
                    </div>
                </div>
            `);
        });
    }

    // HALAMAN EVENT
    if ($("#eventCards").length) {

        function tampilEvent() {

            let cari = ($("#searchEvent").val() || "").toLowerCase();
            let kategori = $("#filterKategori").val();

            let hasil = events.filter(e =>
                e.nama.toLowerCase().includes(cari) &&
                (!kategori || e.kategori === kategori)
            );

            $("#eventCards").empty();
            $("#eventTable").empty();

            if (hasil.length === 0) {
                $("#eventCards").html(
                    '<div class="col-12 text-center p-5">Seminar tidak ditemukan.</div>'
                );
                return;
            }

            hasil.forEach((e, i) => {

                $("#eventCards").append(`
                    <div class="col-lg-4 col-md-6">
                        <div class="event-card">
                            <div class="event-poster">
                                ${aman(e.kategori)}<br>SEMINAR
                            </div>
                            <div class="event-card-body">
                                <h6>${aman(e.nama)}</h6>
                                <span class="event-date">${aman(e.tanggal)}</span>
                                <p class="mt-2 mb-1">Mulai: ${aman(e.waktu)}</p>
                                <p class="mb-2">Lokasi: ${aman(e.lokasi)}</p>
                                <strong>${rupiah(e.harga)}</strong>

                                <button class="btn btn-primary btn-detail"
                                    data-id="${e.id}">
                                    <i class="bi bi-eye"></i> DETAIL
                                </button>
                            </div>
                        </div>
                    </div>
                `);

                $("#eventTable").append(`
                    <tr>
                        <td>${i + 1}</td>
                        <td>${aman(e.nama)}</td>
                        <td>${aman(e.kategori)}</td>
                        <td>${aman(e.tanggal)}</td>
                        <td>${rupiah(e.harga)}</td>
                        <td>
                            <button class="btn btn-sm btn-primary btn-detail"
                                data-id="${e.id}">Detail</button>
                        </td>
                    </tr>
                `);
            });
        }

        tampilEvent();

        $("#searchEvent, #filterKategori").on("input change", tampilEvent);

        $(".view-btn").on("click", function () {
            $(".view-btn").removeClass("active");
            $(this).addClass("active");

            let view = $(this).data("view");

            $("#cardView").toggleClass("d-none", view !== "card");
            $("#tableView").toggleClass("d-none", view !== "table");
        });

        $(document).on("click", ".btn-detail", function () {
            let e = ambilEvent($(this).data("id"));

            if (!e) return;

            $("#detailContent").html(`
                <div class="event-poster mb-3">
                    SEMINAR KEWIRAUSAHAAN
                </div>

                <h4>${aman(e.nama)}</h4>
                <p>${aman(e.deskripsi)}</p>

                <hr>
                <p><b>Kategori:</b> ${aman(e.kategori)}</p>
                <p><b>Tanggal:</b> ${aman(e.tanggal)}</p>
                <p><b>Waktu:</b> ${aman(e.waktu)}</p>
                <p><b>Lokasi:</b> ${aman(e.lokasi)}</p>
                <p><b>Kuota:</b> ${e.kuota} peserta</p>
                <h5 class="text-primary">${rupiah(e.harga)}</h5>

                <a href="pendaftaran.html?id=${e.id}"
                   class="btn btn-primary w-100">
                    Daftar Sekarang
                </a>
            `);

            new bootstrap.Modal(
                document.getElementById("detailModal")
            ).show();
        });
    }

    // HALAMAN PENDAFTARAN
    if ($("#pilihEvent").length) {

        events.forEach(e => {
            $("#pilihEvent").append(`
                <option value="${e.id}">
                    ${aman(e.nama)} - ${rupiah(e.harga)}
                </option>
            `);
        });

        let parameter = new URLSearchParams(window.location.search);
        let id = parameter.get("id");

        if (id && ambilEvent(id)) {
            $("#pilihEvent").val(id);
        }

        function hitung() {
            let e = ambilEvent($("#pilihEvent").val());
            let jenis = $("#jenisTiket").val();
            let jumlah = Number($("#jumlahTiket").val()) || 1;

            if (!e) {
                $("#totalHarga").text("Rp0");
                return 0;
            }

            let tambahan = jenis === "VIP" ? 50000 : 0;
            let total = (e.harga + tambahan) * jumlah;

            $("#totalHarga").text(rupiah(total));

            return total;
        }

        $("#pilihEvent, #jenisTiket, #jumlahTiket")
            .on("input change", hitung);

        hitung();

        $("#formPendaftaran").on("submit", function (e) {
            e.preventDefault();

            let nama = $("#nama").val().trim();
            let nim = $("#nim").val().trim();
            let email = $("#email").val().trim();
            let telepon = $("#telepon").val().trim();
            let event = ambilEvent($("#pilihEvent").val());
            let jenis = $("#jenisTiket").val();
            let jumlah = Number($("#jumlahTiket").val());

            if (!event) {
                alert("Silakan pilih seminar!");
                return;
            }

            if (jumlah < 1 || jumlah > 5) {
                alert("Jumlah tiket minimal 1 dan maksimal 5.");
                return;
            }

            if (!/^[0-9+]{9,16}$/.test(telepon)) {
                alert("Nomor WhatsApp tidak valid!");
                return;
            }

            if (peserta.some(p => p.email.toLowerCase() === email.toLowerCase()
                && p.eventId === event.id)) {
                alert("Email sudah terdaftar pada seminar ini!");
                return;
            }

            let total = hitung();

            let data = {
                kode: "EMS" + Date.now(),
                nama: nama,
                nim: nim,
                email: email,
                telepon: telepon,
                eventId: event.id,
                seminar: event.nama,
                tanggal: event.tanggal,
                jenis: jenis,
                jumlah: jumlah,
                total: total,
                status: "Menunggu Pembayaran",
                metode: "-"
            };

            peserta.push(data);
            simpan();

            window.location.href = "pembayaran.html?kode=" + data.kode;
        });
    }

    // HALAMAN PEMBAYARAN
    if ($("#tabelPembayaran").length) {

        function tampilPembayaran() {
            $("#tabelPembayaran").empty();

            if (peserta.length === 0) {
                $("#tabelPembayaran").html(`
                    <tr><td colspan="6" class="text-center">
                    Belum ada data pendaftaran.
                    </td></tr>
                `);
                return;
            }

            peserta.forEach(p => {
                $("#tabelPembayaran").append(`
                    <tr>
                        <td>${aman(p.kode)}</td>
                        <td>${aman(p.nama)}</td>
                        <td>${aman(p.seminar)}</td>
                        <td>${rupiah(p.total)}</td>
                        <td>
                            <span class="${p.status === "Lunas"
                                ? "badge-lunas" : "badge-pending"}">
                                ${aman(p.status)}
                            </span>
                        </td>
                        <td>
                            <button class="btn btn-sm btn-primary pilihBayar"
                                data-kode="${aman(p.kode)}">
                                Detail
                            </button>
                        </td>
                    </tr>
                `);
            });
        }

        tampilPembayaran();

        let parameter = new URLSearchParams(window.location.search);
        let kode = parameter.get("kode");
        let pilihan = null;

        function bukaPembayaran(k) {
            pilihan = peserta.find(p => p.kode === k);

            if (!pilihan) return;

            $("#paymentDetail").removeClass("d-none");

            $("#paymentInfo").html(`
                <hr>
                <p>Nama: <b>${aman(pilihan.nama)}</b></p>
                <p>Seminar: ${aman(pilihan.seminar)}</p>
                <p>Kode: ${aman(pilihan.kode)}</p>
                <h4 class="text-primary">${rupiah(pilihan.total)}</h4>
                <p>Status: ${aman(pilihan.status)}</p>
            `);

            $("#metodeBayar").val("QRIS");

            $("#konfirmasiBayar").prop(
                "disabled", pilihan.status === "Lunas"
            );
        }

        $(document).on("click", ".pilihBayar", function () {
            bukaPembayaran($(this).data("kode"));
        });

        if (kode) bukaPembayaran(kode);

        
$("#konfirmasiBayar").on("click", function () {
    if (!pilihan || pilihan.status === "Lunas") return;

    pilihan.status = "Lunas";
    pilihan.metode = $("#metodeBayar").val();

    simpan();

    // Tampilkan popup berhasil
    $("#successPopup").addClass("show");

    // Nonaktifkan tombol pembayaran
    $("#konfirmasiBayar").prop("disabled", true);

    // Perbarui tabel pembayaran
    tampilPembayaran();
});

// Tombol menuju halaman sertifikat
$("#btnSertifikat").on("click", function () {
    window.location.href = "sertifikasi.html";
});

    }

    // HALAMAN SERTIFIKAT
    if ($("#tabelSertifikat").length) {

        let lunas = peserta.filter(p => p.status === "Lunas");

        if (lunas.length === 0) {
            $("#tabelSertifikat").html(`
                <tr><td colspan="5" class="text-center">
                Belum ada peserta yang memenuhi syarat sertifikat.
                </td></tr>
            `);
        }

        lunas.forEach((p, i) => {
            $("#tabelSertifikat").append(`
                <tr>
                    <td>${i + 1}</td>
                    <td>${aman(p.nama)}</td>
                    <td>${aman(p.seminar)}</td>
                    <td>${aman(p.kode)}</td>
                    <td>
                        <button class="btn btn-primary btn-sm cetakSertifikat"
                            data-kode="${aman(p.kode)}">
                            <i class="bi bi-award"></i> Lihat Sertifikat
                        </button>
                    </td>
                </tr>
            `);
        });

        $(document).on("click", ".cetakSertifikat", function () {
            let p = peserta.find(
                x => x.kode === $(this).data("kode")
            );

            if (!p || p.status !== "Lunas") return;

            $("#certificateArea").removeClass("d-none");
            $("#certNama").text(p.nama);
            $("#certEvent").text(p.seminar);
            $("#certTanggal").text(p.tanggal);

            $("html, body").animate({
                scrollTop: $("#certificateArea").offset().top - 20
            }, 500);
        });
    }

});
