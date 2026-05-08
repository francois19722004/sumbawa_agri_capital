export type Locale = "en" | "id";

export const dictionary = {
  en: {
    brand: {
      name: "Sumbawa Agri Capital",
      mark: "S/AC",
      tagline: "Farmland, reimagined as an asset class.",
    },
    nav: {
      home: "Home",
      strategy: "Strategy",
      opportunity: "Opportunity",
      financials: "Financials",
      contact: "Contact",
      invest: "Request deck",
    },
    splash: {
      line1: "An integrated farmland",
      line2: "and commodity platform.",
      line3: "Sumbawa. Indonesia.",
      enter: "Enter",
    },
    home: {
      eyebrow: "Private placement, 2026",
      headline1: "Harvesting",
      headline2: "tangible",
      headline3: "returns.",
      italic: "from the land",
      intro:
        "Sumbawa Agri Capital is an integrated farmland and commodity investment platform. We acquire, operate and trade Indonesian agricultural land to produce consistent, asset-backed distributions for our investors.",
      ctaPrimary: "Request the investor deck",
      ctaSecondary: "Read our strategy",
      stats: {
        yield: "Target total return",
        yieldValue: "18%+",
        yieldNote: "annualised, case study basis",
        harvests: "Harvests per year",
        harvestsValue: "2 to 3",
        harvestsNote: "rice, corn, kacang hijau",
        distribution: "Distribution cadence",
        distributionValue: "Quarterly",
        distributionNote: "every 3 to 4 months",
        case: "Case study footprint",
        caseValue: "700 HA",
        caseNote: "500 owned, 200 rented",
      },
      pillars: {
        title: "A platform, not a plot.",
        subtitle:
          "Most farmland vehicles stop at land acquisition. We integrate the full value chain, from seed to silo to settled sale.",
        items: [
          {
            n: "01",
            title: "Tangible asset",
            body: "Farmland carries intrinsic value. Investors hold a claim on productive, appreciating soil.",
          },
          {
            n: "02",
            title: "Real diversification",
            body: "Low correlation with equities and fixed income. Historically resilient during economic downturns.",
          },
          {
            n: "03",
            title: "Recurring yield",
            body: "Two to three harvests a year allow distributions every three to four months, not once a year.",
          },
          {
            n: "04",
            title: "Inflation hedge",
            body: "Land values and crop revenues typically rise with inflation. Your purchasing power stays anchored.",
          },
        ],
      },
      marquee: [
        "Rice",
        "Corn",
        "Kacang hijau",
        "Silo",
        "Farmland",
        "Quarterly yield",
        "Indonesia",
      ],
      proof: {
        title: "Not theory. Operations.",
        body: "We have been farming these lands for years. We know the yields, the costs, the logistics and the off-take. Investors fund an engine that is already running, not a thesis that still needs to be proven.",
      },
    },
    strategy: {
      eyebrow: "Strategy",
      title1: "Four levers.",
      title2: "One integrated platform.",
      intro:
        "Value capture across the full agricultural supply chain. Land control creates the asset base. Optimised crops create the yield. Rented land unlocks scale. A silo captures price spread.",
      pillars: [
        {
          n: "01",
          name: "Land acquisition and control",
          body: "Acquire and manage strategic farmland to secure long-term production and asset-backed value. Owned land anchors the portfolio and appreciates with the macro cycle.",
        },
        {
          n: "02",
          name: "Optimised crop production",
          body: "Structured crop rotation across rice, corn and kacang hijau. Rice delivers two harvests a year of stable income. Corn is the rainy season crop. Kacang hijau fills the dry season.",
        },
        {
          n: "03",
          name: "Scalable land model",
          body: "Owned land provides stability. Rented land provides flexibility and a capital-efficient path to expansion. The blend lets us scale hectares without locking up equivalent capital.",
        },
        {
          n: "04",
          name: "Storage and trading",
          body: "A dedicated silo lets us buy corn in low season at roughly 5,000 IDR per kg and sell at high season near 7,000 IDR per kg. Controlled storage converts timing into margin.",
        },
      ],
      crops: {
        title: "Three crops. One calendar.",
        body: "Crop rotation maximises land utilisation across the full year, not just a single window. Every hectare works two to three seasons instead of one.",
        items: [
          {
            name: "Rice",
            role: "Stable income",
            detail: "Two harvests per year. The yield backbone of the portfolio.",
          },
          {
            name: "Corn",
            role: "Rainy season",
            detail: "Captured with silo storage for price arbitrage in the dry months.",
          },
          {
            name: "Kacang hijau",
            role: "Dry season",
            detail: "Short cycle legume that keeps land productive between main crops.",
          },
        ],
      },
      silo: {
        title: "The silo, or, how timing becomes yield.",
        body: "A silo is not a warehouse. It is an option on price. Instead of selling corn the week it is harvested, we store and release it when the market tightens.",
        bullets: [
          { k: "Buy, low season", v: "~ 5,000 IDR / kg" },
          { k: "Sell, high season", v: "~ 7,000 IDR / kg" },
          { k: "Initial investment", v: "~ 1 B IDR" },
          { k: "Annual profit", v: "~ 500 M IDR" },
          { k: "Payback", v: "~ 2 years" },
        ],
      },
    },
    opportunity: {
      eyebrow: "Market",
      title1: "An inefficient market.",
      title2: "An efficient operator.",
      intro:
        "Indonesia is the world’s fourth largest nation by population and one of its largest rice consumers. Its agricultural sector is structurally fragmented, which is exactly why integrated operators can compound.",
      points: [
        {
          n: "01",
          title: "Fragmented market",
          body: "Indonesia’s agricultural sector is dominated by smallholder farmers with limited access to capital, infrastructure and modern practices. Consolidation has barely started.",
        },
        {
          n: "02",
          title: "Robust domestic demand",
          body: "Resilient demand for staple crops, particularly rice and corn, is supported by a large and growing population. The market does not need export tailwinds to absorb our output.",
        },
        {
          n: "03",
          title: "Structural inefficiencies",
          body: "A lack of storage and limited market access forces producers to sell immediately after harvest, often at suboptimal prices. We turn that friction into our margin.",
        },
        {
          n: "04",
          title: "Price volatility",
          body: "Structural price volatility in staple commodities creates recurring arbitrage opportunities. Controlled storage and optimised sale timing is how we capture them.",
        },
      ],
      whyUs: {
        eyebrow: "Why us",
        title: "Local execution. Global discipline.",
        body: "We are not allocating from a desk in Jakarta. We live in Sumbawa, we know the land, the logistics and the workforce, and we have delivered large scale projects on the ground.",
        points: [
          {
            title: "Local operational expertise",
            body: "Deep understanding of land, logistics and workforce in Sumbawa and surrounding regions.",
          },
          {
            title: "Execution capability",
            body: "Proven ability to manage large scale projects, coordinate teams and deliver on the ground.",
          },
          {
            title: "Access to opportunities",
            body: "Direct access to land, local networks and farming resources that external investors cannot reach.",
          },
          {
            title: "Integrated model",
            body: "Few players combine farming, storage and trading. That integration is where superior margins live.",
          },
        ],
      },
    },
    financials: {
      eyebrow: "Financials",
      title1: "18%+ target.",
      title2: "Backed by a real P&L.",
      intro:
        "The numbers below are not projections from a spreadsheet. They come from land we already farm. Investor yield is set conservatively so the project can reinvest into expansion and align on performance upside.",
      case: {
        title: "700 hectare case study",
        subtitle: "500 HA owned. 200 HA rented.",
        lines: [
          { k: "Farming profit", v: "~ 18 B IDR / year" },
          { k: "Silo profit", v: "~ 500 M IDR / year" },
          { k: "Total profit", v: "~ 18 B+ IDR / year" },
          { k: "Total target return", v: "18%+" },
          { k: "Break even", v: "5 to 6 years" },
        ],
      },
      streams: {
        title: "Three revenue streams.",
        subtitle: "Independent, compounding, asset-backed.",
        items: [
          {
            n: "01",
            title: "Farming income",
            body: "Recurring revenue from rice, corn and kacang hijau harvests across owned and rented land.",
          },
          {
            n: "02",
            title: "Commodity trading",
            body: "Silo-enabled price arbitrage between low and high season. Storage converts timing into margin.",
          },
          {
            n: "03",
            title: "Land appreciation",
            body: "Owned farmland compounds quietly in the background. On exit, valuation reflects underlying land value.",
          },
        ],
      },
      distribution: {
        title: "Distributions every 3 to 4 months.",
        body: "Real estate vehicles distribute once or twice a year because rent cycles are slow. Farmland distributes faster because harvests arrive faster. Two to three cycles a year means two to three distribution windows, not one.",
      },
    },
    contact: {
      eyebrow: "Next step",
      title1: "Request the",
      title2: "investor deck.",
      intro:
        "We are opening the fund to a first cohort of institutional and qualified private investors. The deck covers structure, fees, land inventory, financial model and roadmap.",
      name: "Full name",
      email: "Email",
      entity: "Entity or family office",
      ticket: "Indicative ticket",
      message: "A short note, optional",
      send: "Request deck",
      assurance: "No spam. No CRM drip. A founder replies within 48 hours.",
      success: "Thank you. We will be in touch shortly.",
    },
    footer: {
      address: "Sumbawa, Nusa Tenggara Barat, Indonesia",
      legal: "This site is informational. It does not constitute an offer to sell or a solicitation to buy any security.",
      rights: "All rights reserved.",
      built: "Integrated farmland platform since 2019",
    },
    common: {
      scrollHint: "Scroll",
      back: "Back",
      next: "Next",
      readMore: "Read more",
      section: "Section",
    },
    auth: {
      portal: "Investor portal",
      signIn: "Sign in",
      signOut: "Sign out",
      account: "Account",
      dashboard: "Go to dashboard",
      subtitle: "Receive a one-time link by email or continue with Google.",
      email: "Email",
      sendLink: "Send magic link",
      sending: "Sending...",
      or: "or",
      continueGoogle: "Continue with Google",
      checkInbox: "Check your inbox",
      linkSentTo: "We sent a sign-in link to",
      legal: "By signing in you agree to our terms.",
      notConfigured: "Authentication is not configured yet. Set the Supabase keys in app/.env.local",
      signedInAs: "Signed in as",
      verified: "Verified",
    },
  },
  id: {
    brand: {
      name: "Sumbawa Agri Capital",
      mark: "S/AC",
      tagline: "Lahan pertanian, diimajinasikan ulang sebagai kelas aset.",
    },
    nav: {
      home: "Beranda",
      strategy: "Strategi",
      opportunity: "Peluang",
      financials: "Keuangan",
      contact: "Kontak",
      invest: "Minta deck",
    },
    splash: {
      line1: "Platform terintegrasi",
      line2: "lahan dan komoditas.",
      line3: "Sumbawa. Indonesia.",
      enter: "Masuk",
    },
    home: {
      eyebrow: "Penawaran privat, 2026",
      headline1: "Memanen",
      headline2: "imbal hasil",
      headline3: "nyata.",
      italic: "dari tanah",
      intro:
        "Sumbawa Agri Capital adalah platform investasi lahan pertanian dan komoditas terintegrasi. Kami mengakuisisi, mengelola dan memperdagangkan lahan pertanian Indonesia untuk menghasilkan distribusi yang konsisten dan didukung aset nyata.",
      ctaPrimary: "Minta deck investor",
      ctaSecondary: "Baca strategi kami",
      stats: {
        yield: "Target imbal hasil total",
        yieldValue: "18%+",
        yieldNote: "tahunan, basis studi kasus",
        harvests: "Panen per tahun",
        harvestsValue: "2 sampai 3",
        harvestsNote: "padi, jagung, kacang hijau",
        distribution: "Frekuensi distribusi",
        distributionValue: "Kuartalan",
        distributionNote: "setiap 3 sampai 4 bulan",
        case: "Jejak studi kasus",
        caseValue: "700 HA",
        caseNote: "500 milik, 200 sewa",
      },
      pillars: {
        title: "Sebuah platform, bukan sepetak tanah.",
        subtitle:
          "Kebanyakan kendaraan lahan pertanian berhenti di akuisisi. Kami mengintegrasikan seluruh rantai nilai, dari benih ke silo hingga penjualan akhir.",
        items: [
          {
            n: "01",
            title: "Aset berwujud",
            body: "Lahan pertanian memiliki nilai intrinsik. Investor memegang klaim atas tanah produktif yang terus menguat.",
          },
          {
            n: "02",
            title: "Diversifikasi nyata",
            body: "Korelasi rendah dengan saham dan obligasi. Secara historis tahan banting selama penurunan ekonomi.",
          },
          {
            n: "03",
            title: "Pendapatan berulang",
            body: "Dua hingga tiga panen setahun memungkinkan distribusi setiap tiga hingga empat bulan, bukan sekali setahun.",
          },
          {
            n: "04",
            title: "Lindung nilai inflasi",
            body: "Nilai tanah dan pendapatan panen biasanya naik seiring inflasi. Daya beli Anda tetap terjaga.",
          },
        ],
      },
      marquee: [
        "Padi",
        "Jagung",
        "Kacang hijau",
        "Silo",
        "Lahan",
        "Imbal hasil kuartalan",
        "Indonesia",
      ],
      proof: {
        title: "Bukan teori. Operasional.",
        body: "Kami telah mengolah lahan ini selama bertahun-tahun. Kami tahu hasil panen, biaya, logistik dan penyerapan pasar. Investor mendanai mesin yang sudah berjalan, bukan tesis yang masih harus dibuktikan.",
      },
    },
    strategy: {
      eyebrow: "Strategi",
      title1: "Empat tuas.",
      title2: "Satu platform terintegrasi.",
      intro:
        "Penangkapan nilai di sepanjang rantai pasok pertanian. Kontrol lahan membangun basis aset. Rotasi tanaman membangun imbal hasil. Lahan sewa membuka skala. Silo menangkap selisih harga.",
      pillars: [
        {
          n: "01",
          name: "Akuisisi dan kontrol lahan",
          body: "Mengakuisisi dan mengelola lahan pertanian strategis untuk mengamankan produksi jangka panjang dan nilai yang didukung aset. Lahan milik menjadi jangkar portofolio.",
        },
        {
          n: "02",
          name: "Produksi tanaman optimal",
          body: "Rotasi tanaman terstruktur antara padi, jagung dan kacang hijau. Padi memberi dua panen setahun yang stabil. Jagung untuk musim hujan. Kacang hijau untuk musim kering.",
        },
        {
          n: "03",
          name: "Model lahan skalabel",
          body: "Lahan milik memberi stabilitas. Lahan sewa memberi fleksibilitas dan jalur ekspansi yang efisien modal. Kombinasi ini memungkinkan kami menambah hektar tanpa mengunci modal setara.",
        },
        {
          n: "04",
          name: "Penyimpanan dan perdagangan",
          body: "Silo memungkinkan kami membeli jagung di musim rendah sekitar 5.000 IDR per kg dan menjual di musim tinggi sekitar 7.000 IDR per kg. Penyimpanan mengubah waktu menjadi margin.",
        },
      ],
      crops: {
        title: "Tiga tanaman. Satu kalender.",
        body: "Rotasi tanaman memaksimalkan pemanfaatan lahan sepanjang tahun, bukan hanya satu jendela. Setiap hektar bekerja dua hingga tiga musim.",
        items: [
          {
            name: "Padi",
            role: "Pendapatan stabil",
            detail: "Dua panen per tahun. Tulang punggung imbal hasil portofolio.",
          },
          {
            name: "Jagung",
            role: "Musim hujan",
            detail: "Ditangkap dengan silo untuk arbitrase harga di bulan kering.",
          },
          {
            name: "Kacang hijau",
            role: "Musim kering",
            detail: "Siklus pendek yang menjaga lahan tetap produktif antar tanaman utama.",
          },
        ],
      },
      silo: {
        title: "Silo, atau, bagaimana waktu menjadi imbal hasil.",
        body: "Silo bukan gudang. Silo adalah opsi atas harga. Alih-alih menjual jagung di minggu panen, kami menyimpan dan melepaskannya saat pasar menegang.",
        bullets: [
          { k: "Beli, musim rendah", v: "~ 5.000 IDR / kg" },
          { k: "Jual, musim tinggi", v: "~ 7.000 IDR / kg" },
          { k: "Investasi awal", v: "~ 1 M IDR" },
          { k: "Laba tahunan", v: "~ 500 Jt IDR" },
          { k: "Payback", v: "~ 2 tahun" },
        ],
      },
    },
    opportunity: {
      eyebrow: "Pasar",
      title1: "Pasar yang tidak efisien.",
      title2: "Operator yang efisien.",
      intro:
        "Indonesia adalah negara terbesar keempat di dunia berdasarkan populasi dan salah satu konsumen beras terbesar. Sektor pertaniannya sangat terfragmentasi, justru di situlah operator terintegrasi dapat tumbuh berlipat.",
      points: [
        {
          n: "01",
          title: "Pasar terfragmentasi",
          body: "Sektor pertanian Indonesia didominasi petani kecil dengan akses terbatas ke modal, infrastruktur dan praktik modern. Konsolidasi hampir belum dimulai.",
        },
        {
          n: "02",
          title: "Permintaan domestik kuat",
          body: "Permintaan tangguh untuk komoditas pokok, terutama beras dan jagung, didukung populasi besar dan terus tumbuh. Pasar menyerap hasil tanpa perlu bantuan ekspor.",
        },
        {
          n: "03",
          title: "Inefisiensi struktural",
          body: "Kurangnya penyimpanan dan akses pasar memaksa produsen menjual segera setelah panen, sering di harga suboptimal. Kami mengubah friksi itu menjadi margin.",
        },
        {
          n: "04",
          title: "Volatilitas harga",
          body: "Volatilitas harga struktural pada komoditas pokok menciptakan peluang arbitrase berulang. Silo dan waktu penjualan optimal adalah cara kami menangkapnya.",
        },
      ],
      whyUs: {
        eyebrow: "Mengapa kami",
        title: "Eksekusi lokal. Disiplin global.",
        body: "Kami tidak mengalokasi dari meja di Jakarta. Kami tinggal di Sumbawa, memahami lahan, logistik dan tenaga kerja, dan telah menjalankan proyek skala besar di lapangan.",
        points: [
          {
            title: "Keahlian operasional lokal",
            body: "Pemahaman mendalam tentang lahan, logistik dan tenaga kerja di Sumbawa dan sekitarnya.",
          },
          {
            title: "Kapasitas eksekusi",
            body: "Kemampuan terbukti mengelola proyek besar, mengoordinasi tim dan mengeksekusi di lapangan.",
          },
          {
            title: "Akses peluang",
            body: "Akses langsung ke lahan, jaringan lokal dan sumber daya pertanian yang tidak dimiliki investor eksternal.",
          },
          {
            title: "Model terintegrasi",
            body: "Sedikit pemain yang menggabungkan pertanian, penyimpanan dan perdagangan. Integrasi itulah sumber margin superior.",
          },
        ],
      },
    },
    financials: {
      eyebrow: "Keuangan",
      title1: "Target 18%+.",
      title2: "Didukung P&L nyata.",
      intro:
        "Angka di bawah bukan proyeksi dari spreadsheet. Semua berasal dari lahan yang sudah kami kelola. Imbal hasil investor ditetapkan konservatif agar proyek dapat diinvestasikan kembali untuk ekspansi.",
      case: {
        title: "Studi kasus 700 hektar",
        subtitle: "500 HA milik. 200 HA sewa.",
        lines: [
          { k: "Laba pertanian", v: "~ 18 M IDR / tahun" },
          { k: "Laba silo", v: "~ 500 Jt IDR / tahun" },
          { k: "Total laba", v: "~ 18 M+ IDR / tahun" },
          { k: "Target imbal hasil", v: "18%+" },
          { k: "Break even", v: "5 sampai 6 tahun" },
        ],
      },
      streams: {
        title: "Tiga sumber pendapatan.",
        subtitle: "Independen, berlipat, didukung aset.",
        items: [
          {
            n: "01",
            title: "Pendapatan pertanian",
            body: "Pendapatan berulang dari panen padi, jagung dan kacang hijau di lahan milik maupun sewa.",
          },
          {
            n: "02",
            title: "Perdagangan komoditas",
            body: "Arbitrase harga melalui silo antara musim rendah dan tinggi. Penyimpanan mengubah waktu menjadi margin.",
          },
          {
            n: "03",
            title: "Apresiasi lahan",
            body: "Lahan milik bertumbuh secara diam di latar belakang. Saat keluar, valuasi mencerminkan nilai tanah.",
          },
        ],
      },
      distribution: {
        title: "Distribusi setiap 3 sampai 4 bulan.",
        body: "Kendaraan real estat membagikan satu atau dua kali setahun karena siklus sewa lambat. Lahan pertanian lebih cepat karena panen lebih cepat. Dua hingga tiga siklus per tahun berarti dua hingga tiga jendela distribusi.",
      },
    },
    contact: {
      eyebrow: "Langkah berikutnya",
      title1: "Minta",
      title2: "deck investor.",
      intro:
        "Kami membuka fund untuk kohort pertama investor institusi dan privat berkualifikasi. Deck memuat struktur, biaya, inventaris lahan, model keuangan dan peta jalan.",
      name: "Nama lengkap",
      email: "Email",
      entity: "Entitas atau family office",
      ticket: "Tiket indikatif",
      message: "Catatan singkat, opsional",
      send: "Minta deck",
      assurance: "Tidak ada spam. Tidak ada drip CRM. Founder membalas dalam 48 jam.",
      success: "Terima kasih. Kami akan segera menghubungi Anda.",
    },
    footer: {
      address: "Sumbawa, Nusa Tenggara Barat, Indonesia",
      legal: "Situs ini bersifat informatif. Bukan penawaran jual atau ajakan beli efek apa pun.",
      rights: "Hak cipta dilindungi.",
      built: "Platform lahan terintegrasi sejak 2019",
    },
    common: {
      scrollHint: "Gulir",
      back: "Kembali",
      next: "Berikutnya",
      readMore: "Baca lebih",
      section: "Bagian",
    },
    auth: {
      portal: "Portal investor",
      signIn: "Masuk",
      signOut: "Keluar",
      account: "Akun",
      dashboard: "Buka dasbor",
      subtitle: "Terima tautan sekali pakai melalui email atau lanjutkan dengan Google.",
      email: "Email",
      sendLink: "Kirim tautan ajaib",
      sending: "Mengirim...",
      or: "atau",
      continueGoogle: "Lanjutkan dengan Google",
      checkInbox: "Periksa kotak masuk Anda",
      linkSentTo: "Kami mengirim tautan masuk ke",
      legal: "Dengan masuk, Anda menyetujui ketentuan kami.",
      notConfigured: "Otentikasi belum dikonfigurasi. Atur kunci Supabase di app/.env.local",
      signedInAs: "Masuk sebagai",
      verified: "Terverifikasi",
    },
  },
};

export type Dictionary = typeof dictionary.en;
