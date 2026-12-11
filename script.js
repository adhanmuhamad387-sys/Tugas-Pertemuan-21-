
$(document).ready(function () {

    // SOAL 1: IF ELSE - CEK KELULUSAN
    $("#cekNilai").click(function () {

        let inputNilai = $("#nilai").val();
        let nilai = Number(inputNilai);

        if (
            inputNilai === "" ||
            isNaN(nilai) ||
            nilai < 0 ||
            nilai > 100
        ) {

            $("#hasilNilai")
                .text("Input nilai tidak valid!")
                .css("color", "red");

        } else if (nilai >= 60) {

            $("#hasilNilai")
                .text("Selamat, Anda LULUS!")
                .css("color", "green");

        } else {

            $("#hasilNilai")
                .text("Maaf, Anda TIDAK LULUS!")
                .css("color", "red");

        }

    });


    // SOAL 2: EACH - MENGUBAH WARNA KOTAK
    $("#ubahWarna").click(function () {

        $(".kotak").each(function () {

            $(this).css("background-color", "yellow");

        });

    });


    // SOAL 3: EACH DAN IF ELSE - CEK STOK BARANG
    $("#cekStok").click(function () {

        $(".barang").each(function () {

            let stok = Number($(this).data("stok"));

            // Menghapus status sebelumnya
            $(this).find(".status-stok").remove();

            if (stok === 0) {

                $(this)
                    .css("background-color", "pink")
                    .append('<span class="status-stok"> - Habis</span>');

            } else if (stok < 5) {

                $(this)
                    .css("background-color", "yellow")
                    .append('<span class="status-stok"> - Stok Menipis</span>');

            } else {

                $(this)
                    .css("background-color", "lightgreen")
                    .append('<span class="status-stok"> - Tersedia</span>');

            }

        });

        $("#hasilStok").text("Pemeriksaan stok selesai!");

    });

});
