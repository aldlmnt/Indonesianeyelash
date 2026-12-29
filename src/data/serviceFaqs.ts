import type { ServiceType } from '../pages/ServiceDetailPage';

export interface ServiceFaq {
  q: string;
  a: string;
}

/** Buyer questions answered on each service page. Keep both languages in step. */
export const SERVICE_FAQS: Record<ServiceType, { ENG: ServiceFaq[]; ID: ServiceFaq[] }> = {
  oem: {
    ENG: [
      {
        q: 'Are the eyelashes made in your own production facility?',
        a: 'Yes. Sentra Digimarket produces its eyelashes in-house in Semarang, Central Java, Indonesia. You discuss your specification with the team that makes the product.',
      },
      {
        q: 'What should I send to get an OEM quotation?',
        a: 'Send the lash type (cluster, magnetic or strip), curl, length range, band type, order quantity, packaging needs and destination country. A reference photo or a physical sample helps us confirm the details faster.',
      },
      {
        q: 'What is the minimum order for OEM eyelashes?',
        a: 'Production starts from 100 units. Tell us your target quantity, because the price per unit depends on the style, the packaging and the volume.',
      },
      {
        q: 'How long does OEM production take?',
        a: 'Standard production time is 2 weeks. Shipping time is separate and depends on your country and the courier you choose.',
      },
      {
        q: 'Who owns the design after production?',
        a: 'You do. Designs and specifications supplied by a client belong to that client.',
      },
    ],
    ID: [
      {
        q: 'Apakah bulu mata dibuat di tempat produksi sendiri?',
        a: 'Ya. Sentra Digimarket memproduksi sendiri bulu matanya di Semarang, Jawa Tengah. Anda membahas spesifikasi langsung dengan tim yang membuat produknya.',
      },
      {
        q: 'Apa yang perlu dikirim untuk meminta penawaran OEM?',
        a: 'Kirim jenis bulu mata (cluster, magnetik, atau strip), kelengkungan, rentang panjang, jenis pita, jumlah pesanan, kebutuhan kemasan, dan kota atau negara tujuan. Foto referensi atau contoh fisik membantu kami memastikan detailnya lebih cepat.',
      },
      {
        q: 'Berapa minimal pesanan maklon bulu mata?',
        a: 'Produksi dimulai dari 100 unit. Sampaikan target jumlah Anda, karena harga per unit bergantung pada model, kemasan, dan volume pesanan.',
      },
      {
        q: 'Berapa lama proses produksinya?',
        a: 'Waktu produksi standar adalah 2 minggu. Waktu pengiriman dihitung terpisah, tergantung tujuan dan kurir yang Anda pilih.',
      },
      {
        q: 'Siapa pemilik desain setelah diproduksi?',
        a: 'Anda. Desain dan spesifikasi yang berasal dari klien tetap menjadi milik klien.',
      },
    ],
  },
  odm: {
    ENG: [
      {
        q: 'What is the difference between ODM and OEM eyelashes?',
        a: 'With ODM you start from a style we already produce and adapt it to your brand. With OEM we make a lash from your own specification. ODM suits brands that do not have a finished design yet.',
      },
      {
        q: 'Which styles can I start from?',
        a: 'Our catalog covers DIY cluster lashes, magnetic lashes and full strip lashes. You can choose existing styles and discuss changes in length, curl, density or set composition.',
      },
      {
        q: 'Can I see the styles before I order?',
        a: 'Yes, samples are available as paid packs. One pack with all cluster styles costs IDR 100,000. One pack with all magnetic styles, including 1 magnetic eyeliner, also costs IDR 100,000. Shipping is paid by the customer and the sample fee is not deducted from your first order.',
      },
      {
        q: 'What is the minimum order and production time?',
        a: 'Orders start from 100 units and standard production takes 2 weeks, not including shipping.',
      },
    ],
    ID: [
      {
        q: 'Apa bedanya bulu mata ODM dan OEM?',
        a: 'Pada ODM, Anda memulai dari model yang sudah kami produksi, lalu disesuaikan dengan brand Anda. Pada OEM, kami membuat bulu mata dari spesifikasi Anda sendiri. ODM cocok untuk brand yang belum punya desain jadi.',
      },
      {
        q: 'Model apa saja yang bisa dipilih?',
        a: 'Katalog kami mencakup bulu mata cluster DIY, bulu mata magnetik, dan bulu mata strip penuh. Anda dapat memilih model yang ada, lalu membahas perubahan panjang, kelengkungan, kerapatan, atau isi set.',
      },
      {
        q: 'Bisakah melihat modelnya sebelum memesan?',
        a: 'Bisa, sampel tersedia dalam paket berbayar. Satu paket berisi semua varian cluster seharga Rp100.000. Satu paket berisi semua varian magnetik, termasuk 1 eyeliner magnetik, juga Rp100.000. Ongkos kirim ditanggung pelanggan dan biaya sampel tidak dipotong dari pesanan pertama.',
      },
      {
        q: 'Berapa minimal pesanan dan lama produksinya?',
        a: 'Pesanan dimulai dari 100 unit dan produksi standar memakan waktu 2 minggu, belum termasuk pengiriman.',
      },
    ],
  },
  'private-label': {
    ENG: [
      {
        q: 'How do I start a private label eyelash brand?',
        a: 'Choose the lash styles, order a sample pack to check them, then send us your logo, packaging idea and quantity. After you approve the quotation and design, we start production.',
      },
      {
        q: 'Do your prices include custom packaging?',
        a: 'Our standard prices use standard packaging. Custom boxes, special finishes and inserts are quoted separately, because the cost depends on the material, printing and quantity.',
      },
      {
        q: 'What is the minimum order for private label lashes?',
        a: 'Lash production starts from 100 units. Ask us about the quantity for your custom packaging, because it depends on the box type and printing.',
      },
      {
        q: 'Who owns my design, logo and artwork?',
        a: 'You do. Designs supplied by a client belong to that client, including the logo, artwork and specifications.',
      },
      {
        q: 'Do you ship private label orders outside Indonesia?',
        a: 'Yes, we accept international orders. Share your destination country so shipping options can be discussed together with the quotation.',
      },
    ],
    ID: [
      {
        q: 'Bagaimana cara memulai brand bulu mata sendiri?',
        a: 'Pilih model bulu mata, pesan paket sampel untuk memeriksanya, lalu kirim logo, ide kemasan, dan jumlah pesanan. Setelah penawaran dan desain Anda setujui, produksi dimulai.',
      },
      {
        q: 'Apakah harga sudah termasuk kemasan custom?',
        a: 'Harga standar kami menggunakan kemasan standar. Kotak custom, finishing khusus, dan kartu sisipan dihitung terpisah, karena biayanya bergantung pada bahan, cetakan, dan jumlah.',
      },
      {
        q: 'Berapa minimal pesanan private label bulu mata?',
        a: 'Produksi bulu mata dimulai dari 100 unit. Tanyakan jumlah untuk kemasan custom Anda, karena bergantung pada jenis kotak dan cetakannya.',
      },
      {
        q: 'Siapa pemilik desain, logo, dan gambar kemasan saya?',
        a: 'Anda. Desain yang berasal dari klien tetap milik klien, termasuk logo, gambar, dan spesifikasinya.',
      },
      {
        q: 'Apakah bisa mengirim pesanan ke luar negeri?',
        a: 'Bisa, kami menerima pesanan internasional. Sampaikan negara tujuan supaya pilihan pengiriman dibahas bersama penawaran harga.',
      },
    ],
  },
  'moq-production': {
    ENG: [
      {
        q: 'What is your MOQ for false eyelashes?',
        a: 'Production starts from 100 units, which lets a new brand test a style before placing a larger order.',
      },
      {
        q: 'Does the price go down with a larger order?',
        a: 'The price per unit depends on volume, style and packaging. Ask for a quotation at two or three quantities so you can compare them.',
      },
      {
        q: 'How long is the production lead time?',
        a: 'Standard production takes 2 weeks. Plan extra time for samples, design approval and shipping.',
      },
      {
        q: 'Should I order samples before the first bulk order?',
        a: 'We recommend it. A pack with all cluster styles costs IDR 100,000, and a pack with all magnetic styles plus 1 magnetic eyeliner costs IDR 100,000. Shipping is extra and the fee is not deducted from your first order.',
      },
    ],
    ID: [
      {
        q: 'Berapa MOQ bulu mata palsu di Sentra Digimarket?',
        a: 'Produksi dimulai dari 100 unit, sehingga brand baru dapat menguji satu model sebelum memesan lebih banyak.',
      },
      {
        q: 'Apakah harga turun jika pesanan lebih banyak?',
        a: 'Harga per unit bergantung pada volume, model, dan kemasan. Mintalah penawaran untuk dua atau tiga jumlah supaya mudah dibandingkan.',
      },
      {
        q: 'Berapa lama waktu produksinya?',
        a: 'Produksi standar memakan waktu 2 minggu. Siapkan waktu tambahan untuk sampel, persetujuan desain, dan pengiriman.',
      },
      {
        q: 'Perlukah memesan sampel sebelum pesanan pertama?',
        a: 'Kami menyarankannya. Paket semua varian cluster seharga Rp100.000, dan paket semua varian magnetik dengan 1 eyeliner magnetik seharga Rp100.000. Ongkos kirim di luar harga itu dan biaya sampel tidak dipotong dari pesanan pertama.',
      },
    ],
  },
  'quality-development': {
    ENG: [
      {
        q: 'How can I check quality before ordering in bulk?',
        a: 'Order a sample pack and check the curl, band, fiber finish and comfort yourself. The approved sample is a useful reference when you discuss your production specification.',
      },
      {
        q: 'What should I check on a sample of cluster lashes?',
        a: 'Check that clusters in one length look alike, the band is thin and flexible, fibers do not shed when brushed lightly, and the curl matches what you asked for.',
      },
      {
        q: 'Can you develop a lash from my reference?',
        a: 'Yes. Send photos, measurements or a physical reference with your target market. We discuss the details with you before production begins.',
      },
      {
        q: 'Where is quality control done?',
        a: 'At our own production site in Semarang, Indonesia, because the lashes are made in-house.',
      },
    ],
    ID: [
      {
        q: 'Bagaimana memeriksa kualitas sebelum memesan banyak?',
        a: 'Pesan paket sampel, lalu periksa sendiri kelengkungan, pita, kerapian serat, dan kenyamanannya. Sampel yang Anda setujui berguna sebagai acuan saat membahas spesifikasi produksi.',
      },
      {
        q: 'Apa yang perlu diperiksa pada sampel bulu mata cluster?',
        a: 'Pastikan cluster dengan panjang yang sama terlihat seragam, pitanya tipis dan lentur, seratnya tidak rontok saat disikat ringan, dan kelengkungannya sesuai permintaan Anda.',
      },
      {
        q: 'Bisakah membuat bulu mata dari contoh yang saya punya?',
        a: 'Bisa. Kirim foto, ukuran, atau contoh fisik beserta target pasar Anda. Kami membahas detailnya bersama Anda sebelum produksi dimulai.',
      },
      {
        q: 'Di mana pemeriksaan kualitas dilakukan?',
        a: 'Di tempat produksi kami sendiri di Semarang, karena bulu mata dibuat sendiri oleh tim kami.',
      },
    ],
  },
};
