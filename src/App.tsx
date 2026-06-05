import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  Landmark,
  Smartphone,
  Monitor,
  CheckCircle,
  Percent,
  TrendingUp,
  Info,
  HelpCircle,
  ArrowRight,
  ChevronDown,
  Award,
  UserCheck,
  Check,
  Clock,
  Sparkles,
  Play,
  Pause,
  MapPin,
  Video,
  Globe,
  ExternalLink,
  FileText,
  Volume2,
  Search
} from "lucide-react";

// Types for Stock Data
interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  isUp: boolean;
}

interface VideoItem {
  title: string;
  duration: string;
  description: string;
  narrative: { time: number; text: string }[];
  views: string;
  tags: string[];
}

const VIDEO_PLAYLIST: VideoItem[] = [
  {
    title: "Cara Registrasi & Verifikasi Akun Saham AS",
    duration: "04:20",
    description: "Panduan langkah demi langkah untuk mengisi formulir pendaftaran digital, mengunggah kartu identitas KTP/Passport, dan menyelesaikan pengenalan wajah wajah dalam waktu kurang dari 5 menit.",
    narrative: [
      { time: 0, text: "Selamat datang di XTB Indonesia. Mari kita mulai proses pembukaan akun Anda." },
      { time: 10, text: "Langkah 1: Siapkan kartu identitas KTP resmi Anda untuk validasi data otomatis." },
      { time: 25, text: "Langkah 2: Isilah detail formulir pendaftaran digital online secara saksama." },
      { time: 45, text: "Langkah 3: Unggah foto KTP Anda dengan resolusi tinggi, jelas tanpa silau cahaya." },
      { time: 65, text: "Langkah 4: Selesaikan deteksi biometrik wajah/liveness test demi keamanan perlindungan." },
      { time: 85, text: "Selesai! Akun Anda kini masuk sistem peninjauan persetujuan instan bursa Bappebti." }
    ],
    views: "12,430 penonton",
    tags: ["Onboarding", "Pemula", "Verifikasi"]
  },
  {
    title: "Tutorial Deposit Rupiah Bank Lokal Bebas Biaya",
    duration: "03:15",
    description: "Simak mekanisme transfer aman dari rekening bank pribadi Anda (BCA, Mandiri, BNI, BRI) langsung ke akun segregasi kustodian XTB tanpa potongan administrasi.",
    narrative: [
      { time: 0, text: "Mari pelajari instruksi pengisian dana deposit Rupiah aman ke Rekening Segregasi XTB." },
      { time: 15, text: "Buka menu keuangan di aplikasi xStation Anda lalu dapatkan nomor rekening tujuan lokal." },
      { time: 35, text: "Lakukan transfer via Mobile banking lokal Anda - aman tanpa potongan biaya administrasi." },
      { time: 55, text: "Unggah konfirmasi deposit bila diperlukan. Dana terakumulasi cepat dalam 5-10 menit." },
      { time: 75, text: "Modal Anda kini masuk dalam saldo portofolio investasi dan tersimpan rapi resmi." }
    ],
    views: "8,950 penonton",
    tags: ["Keuangan", "Deposit", "Instan"]
  },
  {
    title: "Membeli Saham Apple & NVIDIA Pertama Anda",
    duration: "05:45",
    description: "Pelajari cara menyaring emiten saham, menganalisis grafik harga komprehensif, menentukan volume lembar yang ingin dibeli, dan menempatkan pesanan pasar tanpa komisi.",
    narrative: [
      { time: 0, text: "Mari memulai transaksi pembelian saham riil pertama Anda lewat terminal dagang xStation." },
      { time: 15, text: "Cari simbol emiten saham pilihan Anda di kolom pencarian instan utama, misalnya AAPL." },
      { time: 30, text: "Gunakan indikator grafik lilin (candlestick chart) untuk memantau tren harga internasional." },
      { time: 45, text: "Tentukan nominal jumlah lot atau gunakan opsi kepemilikan pecahan saham (fractional)." },
      { time: 65, text: "Ketuk tombol 'Buy' hijau untuk konfirmasi transaksi super cepat berkecepatan 0.1ms!" }
    ],
    views: "15,800 penonton",
    tags: ["Transaksi", "Saham Global", "Platform"]
  }
];

interface OfficeItem {
  title: string;
  address: string;
  phone: string;
  gps: string;
  legal: string;
  howToReach: string;
}

const OFFICIAL_OFFICES: Record<string, OfficeItem> = {
  jakarta: {
    title: "XTB Indonesia Support & Representative Office",
    address: "Sudirman Grand Tower Lt. 22 Kav. 21, Blok H, Sudirman, Jakarta Selatan, 12190, Indonesia",
    phone: "0811-721-812",
    gps: "-6.2241, 106.8093",
    legal: "Diawasi Bappebti & Satgas Pengawas Keuangan OJK Indonesia",
    howToReach: "Akses mudah dari Stasiun MRT Istora Mandiri (jalan kaki 3 menit ke arah timur)."
  },
  global: {
    title: "XTB IFSC Operations Center & Client Relations HQ",
    address: "Unit 104, 35 Barrack Road, Belize City, Belize, Central America",
    phone: "+44 203 695 30 85 (UK Helpline Desk)",
    gps: "17.4984, -88.1876",
    legal: "Licensed and regulated by Financial Services Commission (FSC) Belize",
    howToReach: "Berdekatan dengan kompleks bisnis utama Barrack District."
  },
  europe: {
    title: "XTB Corporate Europe HQ & Polish Broker Operations",
    address: "Prosta Street 67, 00-838 Warsaw, Poland",
    phone: "+48 22 201 95 70",
    gps: "52.2289, 20.9856",
    legal: "Regulated by Polish Financial Supervision Authority (KNF) and compliant with MiFID II (CySEC)",
    howToReach: "Terletak tepat di jantung kawasan pusat bisnis modern Distrik Wola Warsawa."
  }
};

// Initial stock data
const INITIAL_STOCKS: Stock[] = [
  { symbol: "AAPL.US", name: "Apple Inc.", price: 189.43, change: 1.24, isUp: true },
  { symbol: "TSLA.US", name: "Tesla Inc.", price: 175.22, change: -0.85, isUp: false },
  { symbol: "NVDA.US", name: "NVIDIA Corp.", price: 822.10, change: 3.41, isUp: true },
  { symbol: "MSFT.US", name: "Microsoft Corp.", price: 415.50, change: 0.12, isUp: true },
  { symbol: "AMZN.US", name: "Amazon.com Inc.", price: 179.35, change: -0.45, isUp: false },
];

export default function App() {
  const [stocks, setStocks] = useState<Stock[]>(INITIAL_STOCKS);
  const [activeTab, setActiveTab] = useState<string>("mobile");
  
  // Commission Savings Calculator State
  const [monthlyVolume, setMonthlyVolume] = useState<number>(15000); // in USD
  const [otherBrokerCommission, setOtherBrokerCommission] = useState<number>(0.25); // in %

  // Interaction States
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [faqSearchQuery, setFaqSearchQuery] = useState<string>("");
  const [selectedGuideStep, setSelectedGuideStep] = useState<number>(0);
  
  // Custom WhatsApp Message Generator State
  const [visitorName, setVisitorName] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<string>("Buka Akun");
  const [customMessage, setCustomMessage] = useState<string>("");

  // Support Directory Switcher States
  const [selectedSupportRegion, setSelectedSupportRegion] = useState<string>("indonesia");
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>("all");

  // Video & Maps Interactive States
  const [activeVideoIndex, setActiveVideoIndex] = useState<number>(0);
  const [isPlayerPlaying, setIsPlayerPlaying] = useState<boolean>(false);
  const [playerProgress, setPlayerProgress] = useState<number>(18);
  const [activeMapOffice, setActiveMapOffice] = useState<string>("jakarta");
  const [simulatedRouteDistance, setSimulatedRouteDistance] = useState<string>("");
  const [isSimulatingRoute, setIsSimulatingRoute] = useState<boolean>(false);

  // Simulated Video Progress Timer
  useEffect(() => {
    let videoTimer: any;
    if (isPlayerPlaying) {
      videoTimer = setInterval(() => {
        setPlayerProgress((prev) => {
          if (prev >= 100) {
            setIsPlayerPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 300);
    }
    return () => clearInterval(videoTimer);
  }, [isPlayerPlaying]);

  // Handle office route calculations simulation
  const handleSimulateRoute = () => {
    if (isSimulatingRoute) return;
    setIsSimulatingRoute(true);
    setSimulatedRouteDistance("Menghubungkan satelit GPS...");
    
    setTimeout(() => {
      setSimulatedRouteDistance("Mendapatkan jarak terbaik dari lokasi Anda...");
    }, 850);

    setTimeout(() => {
      const distance = (3.2 + Math.random() * 8.5).toFixed(1);
      const estTime = Math.ceil(parseFloat(distance) * 2.8);
      setSimulatedRouteDistance(`Rute Ditemukan: Jarak ${distance} km • Estimasi ${estTime} menit berkendara via Jalan Protokol.`);
      setIsSimulatingRoute(false);
    }, 2000);
  };

  // Contacts
  const PHONE_NUMBER = "0811-721-812";
  const WA_CLEAN_NUMBER = "62811721812";

  // Simulate real-time stock updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks((prevStocks) =>
        prevStocks.map((stock) => {
          const changePercent = (Math.random() * 0.4 - 0.2); // fluctuation between -0.2% and 0.2%
          const priceDiff = stock.price * changePercent;
          const newPrice = parseFloat((stock.price + priceDiff).toFixed(2));
          const newChange = parseFloat((stock.change + changePercent * 10).toFixed(2));
          return {
            ...stock,
            price: newPrice,
            change: newChange,
            isUp: changePercent >= 0,
          };
        })
      );
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // Update dynamically pre-filled WhatsApp message
  useEffect(() => {
    let msg = `Halo Tim XTB Indonesia, saya *${visitorName || "Investor"}* ingin bertanya mengenai *${selectedTopic}* di XTB. `;
    if (selectedTopic === "Buka Akun") {
      msg += "Apakah bisa dibantu panduan lengkap pembukaan akun pasar saham Amerika Serikat secara online?";
    } else if (selectedTopic === "Deposit & Penarikan") {
      msg += "Berapa minimal deposit awal untuk pasar saham Amerika dan bagaimanakah cara deposit bank lokal?";
    } else if (selectedTopic === "Regulasi & Keamanan") {
      msg += "Saya ingin mengonfirmasi detail ijin regulasi Bappebti dan pengawasan OJK untuk portofolio saham saya.";
    } else {
      msg += "Saya butuh informasi umum lainnya mengenai investasi saham tanpa komisi.";
    }
    setCustomMessage(msg);
  }, [visitorName, selectedTopic]);

  const getWaLink = () => {
    return `https://wa.me/${WA_CLEAN_NUMBER}?text=${encodeURIComponent(customMessage)}`;
  };

  const getDirectCallLink = () => {
    return `tel:+62811721812`;
  };

  const calculatedSavings = parseFloat(
    ((monthlyVolume * (otherBrokerCommission / 100)) * 12).toFixed(2)
  );

  const guideSteps = [
    {
      title: "Registrasi Mudah",
      desc: "Isi data diri Anda secara online melalui aplikasi mobile xStation atau platform desktop dalam waktu kurang dari 5 menit.",
      badge: "Langkah 1",
      icon: <UserCheck className="w-5 h-5 text-blue-600" />
    },
    {
      title: "Verifikasi Cepat",
      desc: "Unggah dokumen pendukung (KTP/Passport atau SIM aktif). Verifikasi diproses secara instan oleh sistem keamanan cerdas XTB.",
      badge: "Langkah 2",
      icon: <ShieldCheck className="w-5 h-5 text-blue-600" />
    },
    {
      title: "Deposit Instan",
      desc: "Lakukan pengisian dana aman instan melalui bank-bank lokal terkemuka di Indonesia tanpa potongan biaya tersembunyi.",
      badge: "Langkah 3",
      icon: <Landmark className="w-5 h-5 text-blue-600" />
    },
    {
      title: "Mulai Investasi",
      desc: "Nikmati perdagangan ribuan saham Amerika Serikat riil seperti AAPL, TSLA, NVDA dengan nol komisi transaksi langsung.",
      badge: "Langkah 4",
      icon: <TrendingUp className="w-5 h-5 text-blue-600" />
    },
  ];

  const faqs = [
    {
      q: "Bagaimana legalitas XTB di Indonesia?",
      a: "XTB Indonesia beroperasi dengan komitmen keamanan penuh bagi nasabah tanah air. Layanan investasi kami telah tersertifikasi resmi oleh Bappebti (Badan Pengawas Perdagangan Berjangka Komoditi) serta mematuhi koridor kepatuhan regulasi perlindungan konsumen dan dipantau kinerjanya di bawah koordinasi pengawasan OJK (Otoritas Jasa Keuangan). Dana Anda disimpan aman di Bank Kustodian terpisah (Segregated Account)."
    },
    {
      q: "Apakah benar-benar 0% Komisi Saham?",
      a: "Benar sekali! XTB menawarkan investasi saham Amerika Serikat fisik (bukan CFD) secara gratis komisi untuk akumulasi nilai transaksi bulanan hingga EUR 100,000. Untuk transaksi di atas kuota bulanan tersebut, biaya minimal yang sangat kompetitif akan dikenakan."
    },
    {
      q: "Berapa deposit minimum untuk membuka akun XTB?",
      a: "Membuka akun di XTB tidak dibatasi oleh minimum deposit awal wajib tertentu (Rp 0). Anda bebas mengalirkan modal awal sesuai dengan anggaran pribadi dan rencana investasi yang ingin Anda kembangkan di bursa saham US."
    },
    {
      q: "Dukungan apa saja yang didapatkan oleh investor Indonesia?",
      a: "Nasabah XTB mendapatkan asisten support berbahasa Indonesia yang siap membantu melalui WhatsApp dan panggilan langsung 24 jam sehari, 5 hari seminggu. Selain itu, Anda mendapatkan edukasi gratis harian, riset pasar eksklusif, dan analisis teknikal mingguan secara berkala."
    },
    {
      q: "Jenis perangkat apa saja yang didukung oleh XTB?",
      a: "Mendukung ekosistem digital penuh. Anda bisa berinvestasi dengan fleksibel menggunakan Aplikasi Mobile xStation (bisa didownload di Play Store & App Store) serta xStation Web & Desktop App yang cepat, modern, dan dilengkapi indikator analisis super advance."
    }
  ];

  return (
    <div id="xtb-landing" className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900 pb-28 md:pb-24">
      
      {/* Top Regulation Alerts Bar */}
      <div id="top-banner" className="bg-slate-900 text-slate-300 py-2.5 px-4 text-center text-xs font-semibold tracking-wide shadow-sm flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>XTB Indonesia resmi berizin oleh <strong className="text-white hover:underline">Bappebti</strong> dan kinerjanya dipantau langsung dalam koridor pengawasan <strong className="text-white hover:underline">OJK</strong></span>
      </div>

      {/* Main Premium Navbar */}
      <nav id="main-nav" className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Regulatory Combo */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-black tracking-tighter text-blue-700 font-plus">XTB<span className="text-slate-400">.id</span></div>
            </div>
            
            <div className="hidden md:flex items-center gap-4 ml-4 pl-4 border-l border-slate-200 text-[11px] text-slate-500 font-mono">
              <span className="bg-slate-100 px-2 py-0.5 rounded font-bold text-slate-700">BAPPEBTI APPROVED</span>
              <span className="bg-blue-50 px-2 py-0.5 rounded font-bold text-blue-700">OJK MONITORING</span>
            </div>
          </div>

          {/* Quick Support Phone / WA in Navbar */}
          <div className="flex items-center gap-4">
            <a
              href={getDirectCallLink()}
              id="nav-call-btn"
              className="flex items-center gap-2 px-3.5 py-1.5 hover:bg-slate-50 transition text-slate-700 hover:text-slate-900 rounded-lg text-xs font-semibold border border-slate-200"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span className="hidden sm:inline">Hubungi Call Center:</span>
              <span className="font-mono text-slate-900">{PHONE_NUMBER}</span>
            </a>
            
            <a
              href={getWaLink()}
              target="_blank"
              rel="referrer noopener"
              id="nav-wa-btn"
              className="hidden lg:flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:brightness-95 text-white rounded font-bold text-xs shadow-md shadow-emerald-200/50 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Admin</span>
            </a>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <header id="hero-sec" className="relative overflow-hidden bg-white py-12 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Primary Catchy Hero Slogan and Details */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-widest">
                <Sparkles className="w-3 h-3 text-blue-600" />
                <span>Market Leader Platform 2026</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-[1.1] font-plus">
                Buka Akun di XTB<br />
                <span className="text-blue-600">Tanpa Komisi</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Investasikan masa depan Anda di pasar saham Amerika Serikat melalui platform desktop dan mobile tercanggih. <strong className="text-slate-900 font-semibold">XTB Indonesia berizin resmi oleh Bappebti dan diawasi kinerjanya oleh OJK</strong>, menghadirkan eksekusi super kilat dan spread terbaik tanpa biaya komisi tersembunyi.
              </p>

              {/* Core quick checkmarks */}
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 pt-2 text-left">
                <div className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">Tanpa Komisi</div>
                    <div className="text-[10px] text-slate-500">Maksimalisasi laba bersih saham &amp; ETF</div>
                  </div>
                </div>
                
                <div className="flex items-start gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">Akses Global Real-time</div>
                    <div className="text-[10px] text-slate-500">2000+ emiten AS populer beroperasi</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
                <a
                  href={getWaLink()}
                  target="_blank"
                  rel="referrer noopener"
                  id="hero-wa-cta"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-bold rounded shadow-lg shadow-emerald-200/50 hover:brightness-95 transition-all text-sm"
                >
                  <MessageSquare className="w-4.5 h-4.5" />
                  <span>Daftar Lewat WhatsApp</span>
                </a>
                
                <a
                  href={getDirectCallLink()}
                  id="hero-call-cta"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white font-bold rounded shadow-lg hover:bg-slate-800 transition-all text-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {PHONE_NUMBER}</span>
                </a>
              </div>

              <div id="disclaimer-mini" className="text-slate-400 text-[10px]">
                *Investasi mengandung risiko. Syarat &amp; ketentuan komisi 0% berlaku untuk volume bulanan hingga €100.000.
              </div>

            </div>

            {/* Right side: Live Market Data Grid (Technical High Density Theme) */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
                
                {/* Header of Table */}
                <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
                  <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE MARKET DATA SAHAM AS
                  </h3>
                  <span className="bg-blue-100 text-blue-700 text-[9px] px-2 py-0.5 rounded font-mono font-bold">0% COMMISSION ENABLED</span>
                </div>

                {/* Table list */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-[#F8FAFC] text-[10px] uppercase text-slate-400 font-bold tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="px-4 py-3">Simbol</th>
                        <th className="px-4 py-3">Harga Saat Ini</th>
                        <th className="px-4 py-3 text-right">Perubahan</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs divide-y divide-slate-100">
                      {stocks.map((stock) => (
                        <tr key={stock.symbol} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="font-extrabold text-slate-900">{stock.symbol}</div>
                            <div className="text-[10px] text-slate-500">{stock.name}</div>
                          </td>
                          <td className="px-4 py-3 font-mono font-bold text-slate-700">
                            ${stock.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                          </td>
                          <td className={`px-4 py-3 text-right font-bold ${stock.isUp ? "text-emerald-600" : "text-rose-600"}`}>
                            {stock.isUp ? "+" : ""}{stock.change}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Transaction Status Footer */}
                <div className="p-4 bg-slate-900 text-white">
                  <div className="flex items-center justify-between">
                    <div className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Kecepatan Eksekusi Transaksi</div>
                    <div className="text-[10px] text-emerald-400 font-mono font-bold">INSTANT / ~0.1ms</div>
                  </div>
                  <div className="mt-2 h-1 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[92%] transition-all duration-1000"></div>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Visual Trust Badges Bar */}
          <div id="hero-trust-badges" className="mt-12 pt-10 border-t border-slate-200/60 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 bg-slate-50/50 p-4 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all duration-200 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100/60 shadow-sm">
                <ShieldCheck className="w-5.5 h-5.5 text-blue-600" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-extrabold text-slate-900 tracking-wider uppercase">Keamanan 256-bit</h4>
                  <span className="bg-emerald-150 text-emerald-850 px-1.5 py-0.2 rounded text-[8px] font-bold tracking-normal">SECURE</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Setiap rincian pertukaran data personal Anda terenkripsi penuh menggunakan protokol standar bank militer AES-256.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-slate-50/50 p-4 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all duration-200 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100/60 shadow-sm">
                <CheckCircle className="w-5.5 h-5.5 text-blue-600" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-extrabold text-slate-900 tracking-wider uppercase">Verifikasi Instan</h4>
                  <span className="bg-blue-150 text-blue-800 px-1.5 py-0.2 rounded text-[8px] font-bold tracking-normal">AUTOMATED</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Proses pengenalan identitas digital (KTP/Passport) dibaca dan disetujui instan demi mempercepat pembukaan akun Anda.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 bg-slate-50/50 p-4 rounded-xl border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-all duration-200 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100/60 shadow-sm">
                <Clock className="w-5.5 h-5.5 text-blue-600" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs font-extrabold text-slate-900 tracking-wider uppercase">Dukungan 24/7</h4>
                  <span className="bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded text-[8px] font-bold tracking-normal">ONLINE</span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Asisten tanggap representatif selalu bersiaga melayani Anda kapan pun via interaksi WhatsApp maupun saluran telepon.
                </p>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* Trust & Regulations Section */}
      <section id="trust-sec" className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Regulasi Bappebti Resmi</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Menjamin legalitas entitas resmi beroperasi dengan landasan hukum yang kuat dan asuransi dana nasabah tersimpan aman.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                <Landmark className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Di Bawah Kepatuhan OJK</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Semua aktivitas transaksi memajukan transparansi perlindungan konsumen berlandaskan pengawasan regulator keuangan Republik Indonesia.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Support Handal 24/5</h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Dapatkan layanan konsultasi berbahasa Indonesia yang tanggap membantu Anda memecahkan kendala kapan saja via telepon atau WA.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Dynamic Savings Calculator */}
      <section id="savings-calculator" className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-blue-600 text-xs font-extrabold uppercase tracking-widest">KALKULATOR PRESTASI INVESTOR</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-plus">Berapa Banyak yang Dapat Anda Hemat?</h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-3">
              Bandingkan modal yang biasa diserap biaya komisi broker ritel konvensional dengan sistem transfer 0% Komisi bawaan gratis dari XTB.
            </p>
          </div>

          <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              
              {/* Sliders Input Side */}
              <div className="space-y-5">
                
                {/* Monthly Volume */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <label className="text-slate-700 font-bold">Volume Transaksi Bulanan Anda:</label>
                    <span className="text-blue-700 font-mono font-bold">${monthlyVolume.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="100000"
                    step="500"
                    value={monthlyVolume}
                    onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                    <span>$500</span>
                    <span>$50,000</span>
                    <span>$100,000</span>
                  </div>
                </div>

                {/* Other Broker Commission Rate */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <label className="text-slate-700 font-bold">Rata-rata Komisi Broker Kompetitor:</label>
                    <span className="text-amber-600 font-mono font-bold">{otherBrokerCommission}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="1.0"
                    step="0.05"
                    value={otherBrokerCommission}
                    onChange={(e) => setOtherBrokerCommission(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg appearance-none"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                    <span>0.05%</span>
                    <span>0.5%</span>
                    <span>1.0%</span>
                  </div>
                </div>

              </div>

              {/* Savings Output Card */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 text-center space-y-3">
                <p className="text-slate-400 text-xs uppercase tracking-widest font-black">ESTIMASI DANA TERHEMAT PER TAHUN</p>
                <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 font-mono tracking-tight">
                  ${calculatedSavings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Modal bersih sebesar ini otomatis kembali ke kantong Anda tanpa terpangkas untuk menambah kepemilikan aset riil Anda.
                </p>
                
                <div className="pt-1">
                  <a
                    href={getWaLink()}
                    target="_blank"
                    rel="referrer noopener"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#25D366] hover:brightness-95 text-white font-bold text-xs rounded transition-all w-full justify-center shadow-sm"
                  >
                    <span>Mulai Amankan Dana Anda</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* App Devices Showcase */}
      <section id="devices-sec" className="py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Screen Mockup Simulation */}
            <div className="lg:col-span-6 space-y-5">
              <span className="text-blue-600 text-xs font-extrabold uppercase tracking-widest">MULTI DEVICE PLATFORM</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-905 font-plus">Investasikan Aset di Mobile dan Desktop</h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Kelola portofolio Anda menggunakan ekosistem xStation yang berkinerja tinggi. Dirancang demi menyajikan visual grafik instan, eksekusi super kilat, dan integrasi multi-pasar secara fleksibel di browser desktop maupun genggaman tangan.
              </p>

              {/* Device Selector Tabs */}
              <div className="flex gap-4 border-b border-slate-200 pb-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("mobile")}
                  className={`pb-2.5 text-xs font-bold transition relative outline-none ${activeTab === "mobile" ? "text-blue-600" : "text-slate-400 hover:text-slate-600"}`}
                >
                  <span className="flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5" />
                    Mobile App (iOS & Android)
                  </span>
                  {activeTab === "mobile" && (
                    <motion.div layoutId="deviceLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("desktop")}
                  className={`pb-2.5 text-xs font-bold transition relative outline-none ${activeTab === "desktop" ? "text-blue-600" : "text-slate-400 hover:text-slate-600"}`}
                >
                  <span className="flex items-center gap-1.5">
                    <Monitor className="w-3.5 h-3.5" />
                    xStation Web & Desktop
                  </span>
                  {activeTab === "desktop" && (
                    <motion.div layoutId="deviceLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                  )}
                </button>
              </div>

              {/* Mock Screen Content container */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 min-h-48 flex flex-col justify-between">
                <div>
                  <h4 className="text-slate-800 font-bold text-xs flex items-center gap-2 mb-3">
                    <span className="inline-block w-2- h-2 text-blue-600">●</span>
                    {activeTab === "mobile" ? "xStation App Store & Android Version" : "xStation Professional Web Trade Dashboard v5"}
                  </h4>
                  {activeTab === "mobile" ? (
                    <ul className="text-xs text-slate-500 space-y-2.5">
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                        <span>Sinyal dan notifikasi perubahan tren pasar real-time langsung di smartphone Anda.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                        <span>Keamanan pemindaian sidik jari / Face ID berstandard tinggi.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                        <span>Beli dan jual satu ketukan jemari teroptimasi dengan perlindungan margin instan.</span>
                      </li>
                    </ul>
                  ) : (
                    <ul className="text-xs text-slate-500 space-y-2.5">
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                        <span>Pemindai saham US advance: saring emiten potensial berdasarkan PE Ratio dan Dividend Yield.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                        <span>Integrasi multi-monitor untuk melacak chart fluktuasi tanpa lag.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                        <span>Berita analisis terikhtisar harian yang disiarkan instan dari analis top Wall Street.</span>
                      </li>
                    </ul>
                  )}
                </div>
                
                <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-[11px] text-slate-400">
                  <span>Responsif di semua perangkat</span>
                  <a href={getWaLink()} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-600 hover:underline">
                    Dapatkan Link download
                  </a>
                </div>
              </div>

            </div>

            {/* Quick Specs Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-900 block mb-1">Hemat Bandwidth</span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Aplikasi didesain ramping agar tetap mulus beroperasi meskipun koneksi internet Anda sedang tidak stabil.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200">
                <span className="text-xs font-bold text-slate-900 block mb-1">AES-256 Encryption</span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Keamanan lapis ganda mengamankan transmisi data personal serta dana transaksi portofolio saldo Anda.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 sm:col-span-2">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5 mb-1.5">
                  <Award className="w-4 h-4 text-blue-600" />
                  Teknologi Terpilih Global
                </span>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Berpengalaman membimbing jutaan investor di seluruh penjuru dunia dengan penyediaan server andal serta transparansi yang tak tertandingi tanpa ada biaya tak terduga.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Account Opening Steps */}
      <section id="guide-sec" className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-blue-600 text-xs font-extrabold uppercase tracking-widest">PANDUAN PEMULA</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-plus">Langkah Mudah Memasuki Pasar Saham Amerika</h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-3">
              Proses pendaftaran akun XTB sepenuhnya aman, digital, dan dapat dituntaskan kapan saja langsung dari kediaman Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Steps list */}
            <div className="lg:col-span-4 flex flex-col gap-2.5 justify-center">
              {guideSteps.map((step, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedGuideStep(idx)}
                  className={`p-3.5 rounded-xl text-left border transition-all flex items-center gap-3.5 ${selectedGuideStep === idx ? "bg-blue-50/50 border-blue-500/50 shadow-sm" : "bg-[#F8FAFC] border-slate-200 hover:bg-slate-50 text-slate-400"}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${selectedGuideStep === idx ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-600"}`}>
                    {idx + 1}
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase">{step.badge}</span>
                    <p className="text-slate-900 font-bold text-xs sm:text-sm tracking-tight">{step.title}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Steps Info Screen block */}
            <div className="lg:col-span-8 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    {guideSteps[selectedGuideStep].icon}
                  </div>
                  <div>
                    <span className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">DETAIL PROSES PENDAFTARAN</span>
                    <h3 className="text-slate-900 font-bold text-lg mt-0.5">{guideSteps[selectedGuideStep].title}</h3>
                  </div>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light">
                  {guideSteps[selectedGuideStep].desc}
                </p>

                <div className="p-3.5 bg-white rounded-lg border border-slate-200 space-y-2">
                  <span className="text-xs text-slate-800 font-bold block">📄 Dokumen Yang Biasa Diperlukan:</span>
                  <ul className="text-xs text-slate-500 space-y-1 pl-4 list-disc">
                    <li>Kartu Identitas Penduduk (KTP) / Passport aktif</li>
                    <li>Swa-foto (selfie) pencocok wajah dengan pencahayaan terang</li>
                    <li>Bukti tempat tinggal opsional (Tagihan air/listrik, atau mutasi mutakhir)</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs text-slate-500">
                <div>
                  <p className="font-bold text-slate-700">Mengalami kendala dokumen?</p>
                  <p>Dampingi proses pendaftaran Anda bersama support kami.</p>
                </div>
                <a
                  href={getWaLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white px-4 py-2.5 rounded font-bold text-xs text-center shadow-md shadow-emerald-100 transition whitespace-nowrap w-full sm:w-auto"
                >
                  Ajukan Pendampingan WA
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* NEW Call Center & Regional Support Directory Section */}
      <section id="call-center-directory" className="py-16 bg-[#F8FAFC] border-b border-slate-205">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-blue-600 text-xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-blue-600" />
              DIREKTORI RESMI &amp; DUKUNGAN MULTI-WILAYAH HUKUM
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-plus font-bold">Jalur Resmi Dukungan Broker XTB Global &amp; Regional</h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-3">
              Layanan call center dan dukungan pelanggan XTB dapat dihubungi melalui beberapa saluran resmi tergantung pada wilayah hukum dan jenis kebutuhan Anda. Gunakan navigasi interaktif di bawah ini untuk melihat nomor kontak, jam kerja aktif, dan detail lisensi kepatuhan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar Filter Selector */}
            <div className="lg:col-span-4 space-y-4">
              
              {/* Region Selector */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2.5 shadow-sm">
                <span className="text-slate-500 font-bold text-[10px] tracking-wider uppercase block">1. Pilih Wilayah Hukum (Jurisdiction)</span>
                <div className="flex flex-col gap-1.5">
                  {[
                    { id: "indonesia", name: "XTB Indonesia (Bappebti & OJK)", flag: "🇮🇩", desc: "Berizin Resmi Dalam Negeri" },
                    { id: "global", name: "XTB Global Operations (FSC)", flag: "🌐", desc: "Akses Internasional & UK Helpline" },
                    { id: "europe", name: "XTB Europe HQ (KNF & CySEC)", flag: "🇪🇺", desc: "Regulasi Uni Eropa ESMA" }
                  ].map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => {
                        setSelectedSupportRegion(r.id);
                        setSelectedDeptFilter("all");
                      }}
                      className={`p-3 rounded-lg text-left border transition-all flex items-center gap-3 ${selectedSupportRegion === r.id ? "bg-blue-600 text-white border-blue-600 shadow-sm" : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"}`}
                    >
                      <span className="text-xl">{r.flag}</span>
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold leading-tight truncate">{r.name}</p>
                        <p className={`text-[10px] sm:text-[9px] mt-0.5 leading-none ${selectedSupportRegion === r.id ? "text-blue-100" : "text-slate-400"}`}>{r.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Department Filter */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2.5 shadow-sm">
                <span className="text-slate-500 font-bold text-[10px] tracking-wider uppercase block">2. Saring Berdasarkan Kebutuhan</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "all", name: "Semua Jalur" },
                    { id: "sales", name: "Aktivasi & Registrasi" },
                    { id: "technical", name: "Dukungan IT Terminal" },
                    { id: "finance", name: "Urusan Finance / Depo" },
                    { id: "compliance", name: "Kepatuhan & Pengaduan" }
                  ].map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDeptFilter(d.id)}
                      className={`px-3 py-1.5 rounded text-[10px] font-bold transition-all border ${selectedDeptFilter === d.id ? "bg-slate-900 border-slate-900 text-white" : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"}`}
                    >
                      {d.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Regulatory Protection Widget */}
              <div className="bg-slate-900 text-white p-4 rounded-xl space-y-3">
                <p className="text-[10px] text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  Jaminan Dana Nasabah Segregasi
                </p>
                <p className="text-[10px] text-slate-300 leading-relaxed font-light">
                  Semua dana milik nasabah Indonesia disimpan terpisah secara mutlak di rekening kustodian bank tertunjuk yang disetujui Bappebti. XTB patuh penuh pada integritas regulasi operasional finansial berlisensi.
                </p>
              </div>

            </div>

            {/* Displaying Rendered Directory Cards (High Density Theme Layout) */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* Dynamic Header Info for selected Region */}
              <div className="bg-white p-5 rounded-xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                <div>
                  <span className="text-[9px] font-extrabold text-blue-600 uppercase tracking-widest">Wilayah Yurisdiksi Terpilih:</span>
                  <h3 className="text-slate-800 font-bold text-sm sm:text-base flex items-center gap-1.5 mt-0.5">
                    {selectedSupportRegion === "indonesia" && "🇮🇩 Bappebti & OJK Monitored - XTB Indonesia"}
                    {selectedSupportRegion === "global" && "🌐 FSC Belize Operations - XTB Global"}
                    {selectedSupportRegion === "europe" && "🇪🇺 ESMA & KNF European Union - XTB Poland & Spain"}
                  </h3>
                  <p className="text-slate-500 text-[11px] mt-1 text-xs leading-relaxed">
                    {selectedSupportRegion === "indonesia" && "Dilindungi badan pengawas perdagangan komoditi Indonesia dengan asuransi modal penjamin resmi."}
                    {selectedSupportRegion === "global" && "Menyediakan rute perdagangan bursa global terintegrasi dengan ketaatan global tingkat tinggi."}
                    {selectedSupportRegion === "europe" && "Memenuhi standar otorisasi komisi investasi sipil Polandia KNF dan regulasi pasar modal ESMA Eropa."}
                  </p>
                </div>
                <div className="shrink-0 flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] px-2.5 py-1 rounded font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  STAF OPERASIONAL SIAGA
                </div>
              </div>

              {/* List of Contact Rows */}
              <div className="space-y-3">
                {[
                  {
                    region: "indonesia",
                    dept: "sales",
                    title: "Dukungan Registrasi Akun Indonesia",
                    desc: "Bimbingan lengkap pengisian formulir data pribadi online, pengunggahan identitas, serta bantuan kendala unggahan foto selfie.",
                    channelType: "Mobile Call & WhatsApp Chat",
                    contactVal: PHONE_NUMBER,
                    isWa: true,
                    contactLink: getWaLink(),
                    hours: "Senin - Jumat | 24 Jam Non-Stop",
                    officerBadge: "Account Officer Regional ID"
                  },
                  {
                    region: "indonesia",
                    dept: "finance",
                    title: "Layanan Keuangan & Deposit Rupiah",
                    desc: "Pertanyaan seputar instruksi transfer bank lokal terkemuka di Indonesia (BNI, BCA, Mandiri), verifikasi mutasi dana masuk, dan regulasi penarikan modal investasi.",
                    channelType: "Call Center Hubungan Keuangan",
                    contactVal: "0811-721-812",
                    isWa: false,
                    contactLink: "tel:0811721812",
                    hours: "Senin - Jumat | 08:30 - 17:30 WIB",
                    officerBadge: "Finance Desk Indonesia"
                  },
                  {
                    region: "indonesia",
                    dept: "technical",
                    title: "Dukungan Teknis Terminal xStation ID",
                    desc: "Instalasi software di client Windows / Mac, debugging login error pada aplikasi seluler Android/iOS, dan panduan penggunaan filter indikator teknis.",
                    channelType: "Email Support Teknis Prioritas",
                    contactVal: "support@xtb.id",
                    isWa: false,
                    isEmail: true,
                    contactLink: "mailto:support@xtb.id",
                    hours: "24/5 Service Desk",
                    officerBadge: "Technical Ops Support"
                  },
                  {
                    region: "indonesia",
                    dept: "compliance",
                    title: "Kepatuhan Regulasi & Pengaduan Bappebti",
                    desc: "Jalur resmi pelaporan sengketa transaksi, transparansi spread harga, audit investigatif bersama bursa komoditi nasional, dan jaminan penanganan keluhan nasabah sesuai dengan rujukan OJK.",
                    channelType: "Jalur Audit Kepatuhan",
                    contactVal: "compliance@xtb.id",
                    isWa: false,
                    isEmail: true,
                    contactLink: "mailto:compliance@xtb.id",
                    hours: "Hari Kerja Nasional | 09:00 - 17:00 WIB",
                    officerBadge: "Compliance Officer Indonesia"
                  },
                  
                  // GLOBAL REGION
                  {
                    region: "global",
                    dept: "sales",
                    title: "International Sales Helpline (London Desk)",
                    desc: "Opening global currency accounts, institutional trading requirements, and non-Indonesian resident onboarding procedures.",
                    channelType: "UK Support Call Center",
                    contactVal: "+44 203 695 30 85",
                    isWa: false,
                    contactLink: "tel:+442036953085",
                    hours: "Monday - Friday | 24 Hours",
                    officerBadge: "International Broker Team"
                  },
                  {
                    region: "global",
                    dept: "finance",
                    title: "Global Finance & International Wire Desk",
                    desc: "SWIFT routing confirmations, multi-currency wallets setups, USD/EUR conversion rates settlement queries.",
                    channelType: "International Finance Link",
                    contactVal: "cs_global@xtb.com",
                    isWa: false,
                    isEmail: true,
                    contactLink: "mailto:cs_global@xtb.com",
                    hours: "24/5 Operations Hours",
                    officerBadge: "Settlement Desk"
                  },
                  {
                    region: "global",
                    dept: "technical",
                    title: "xStation Global API & Web Terminal IT Desk",
                    desc: "Support for automated API connections, algorithm trading setups, and VPS services integrations.",
                    channelType: "Global Tech Services Desk",
                    contactVal: "tech-support@xtb.com",
                    isWa: false,
                    isEmail: true,
                    contactLink: "mailto:tech-support@xtb.com",
                    hours: "24/5 Priority Line",
                    officerBadge: "IT Engineers Team"
                  },
                  {
                    region: "global",
                    dept: "compliance",
                    title: "FSC Belize & UK FCA Registry Enquiries",
                    desc: "International licensing verifications, general AML policies inquiries, and dispute escalations for international clients.",
                    channelType: "Official Registry Audit Office",
                    contactVal: "disputes@xtb.com",
                    isWa: false,
                    isEmail: true,
                    contactLink: "mailto:disputes@xtb.com",
                    hours: "UK Business Hours Office",
                    officerBadge: "Global Legal Registry"
                  },

                  // EUROPE REGION
                  {
                    region: "europe",
                    dept: "sales",
                    title: "Polskie Centrum Registracji (Warszawa HQ)",
                    desc: "Bantuan onboarding nasabah berkebangsaan Polandia, Spanyol, serta seluruh negara Uni Eropa yang patuh pada arahan ESMA.",
                    channelType: "Warsaw Trade Desk",
                    contactVal: "+48 22 201 95 70",
                    isWa: false,
                    contactLink: "tel:+48222019570",
                    hours: "CET Central European Time Office Hours",
                    officerBadge: "Broker Poland"
                  },
                  {
                    region: "europe",
                    dept: "finance",
                    title: "SEPA Transfer & EUR Margin Advisory",
                    desc: "Konfirmasi transfer SEPA antar bank Uni Eropa, margin call advisory, dan laporan keuangan kuartalan bebas pajak Uni Eropa.",
                    channelType: "European Treasury",
                    contactVal: "support@xtb.pl",
                    isWa: false,
                    isEmail: true,
                    contactLink: "mailto:support@xtb.pl",
                    hours: "08:00 - 18:00 CET",
                    officerBadge: "Europe Treasury Desk"
                  },
                  {
                    region: "europe",
                    dept: "compliance",
                    title: "KNF Warsaw & CySEC Cyprus Ombudsman Escalation",
                    desc: "European compliance audits, MiFID II compliance statements, and official customer protection registry verification.",
                    channelType: "KNF Legal Desk",
                    contactVal: "compliance@xtb.pl",
                    isWa: false,
                    isEmail: true,
                    contactLink: "mailto:compliance@xtb.pl",
                    hours: "CET Business Days",
                    officerBadge: "Ombudsman Legal Desk"
                  }
                ].filter(item => {
                  return item.region === selectedSupportRegion && (selectedDeptFilter === "all" || item.dept === selectedDeptFilter);
                }).map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-5 rounded-xl border border-slate-200 space-y-3 shadow-xs hover:border-blue-400/50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-extrabold uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                          {item.officerBadge}
                        </span>
                        <h4 className="text-slate-900 font-bold text-xs sm:text-sm tracking-tight">{item.title}</h4>
                      </div>
                      <div className="text-right flex items-center gap-1 text-[11px] text-slate-500 font-mono">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{item.hours}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed font-light">
                      {item.desc}
                    </p>

                    <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 pt-1 bg-[#F8FAFC] p-2.5 rounded border border-slate-150">
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block">{item.channelType}</span>
                        <span className="text-slate-800 block text-xs sm:text-sm font-mono font-bold mt-0.5">{item.contactVal}</span>
                      </div>
                      
                      <a
                        href={item.contactLink}
                        target={item.isWa ? "_blank" : undefined}
                        rel={item.isWa ? "noreferrer noopener" : undefined}
                        className={`flex items-center gap-1 px-4 py-2 text-xs font-bold rounded transition-all ${item.isWa ? "bg-[#25D366] text-white hover:brightness-95 shadow-sm" : item.isEmail ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : "bg-slate-900 text-white hover:bg-slate-800"}`}
                      >
                        {item.isWa && <MessageSquare className="w-3.5 h-3.5" />}
                        {item.isEmail ? "Kirim Email" : item.isWa ? "Chat WhatsApp" : "Hubungi Sekarang"}
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}

                {/* Empty State warning */}
                {[
                  {
                    region: "indonesia",
                    dept: "sales",
                  } // dummy filter representation count check
                ].filter(() => {
                  const filteredList = [
                    { region: "indonesia", dept: "sales" },
                    { region: "indonesia", dept: "finance" },
                    { region: "indonesia", dept: "technical" },
                    { region: "indonesia", dept: "compliance" },
                    { region: "global", dept: "sales" },
                    { region: "global", dept: "finance" },
                    { region: "global", dept: "technical" },
                    { region: "global", dept: "compliance" },
                    { region: "europe", dept: "sales" },
                    { region: "europe", dept: "finance" },
                    { region: "europe", dept: "compliance" }
                  ].filter(item => item.region === selectedSupportRegion && (selectedDeptFilter === "all" || item.dept === selectedDeptFilter));
                  return filteredList.length === 0;
                }).map((_, keyIdx) => (
                  <div key={keyIdx} className="bg-white p-8 rounded-xl border border-slate-200 text-center space-y-2">
                    <HelpCircle className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="text-xs font-bold text-slate-800">Tidak ada rute khusus yang cocok dengan penyaringan Anda.</p>
                    <p className="text-[11px] text-slate-500">Silakan pilih tombol "Semua Jalur" di bagian atas untuk melihat jalur regional yang tersedia di yurisdiksi ini.</p>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Advanced Custom WhatsApp message compiler Form */}
      <section id="support-assistant" className="py-16 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-blue-600 text-xs font-extrabold uppercase tracking-widest">KONSULTASI PRIORITAS</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-plus">Pendampingan Akun &amp; Konsultasi Profesional</h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-3">
              Kirimkan format pertanyaan kustom Anda di bawah ini, admin representatif XTB Indonesia kami akan menyambut pertanyaan Anda secara instan.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              
              {/* Inputs */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <label htmlFor="vis-name" className="text-slate-700 text-xs font-bold uppercase tracking-wider block">
                    Silakan isi Nama Anda:
                  </label>
                  <input
                    id="vis-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Contoh: Andi Wijaya"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 rounded px-3.5 py-2.5 text-xs text-slate-800 outline-none transition"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-slate-700 text-xs font-bold uppercase tracking-wider block">
                    Pilih Topik Utama:
                  </span>
                  <div className="grid grid-cols-1 gap-1.5">
                    {[
                      { id: "Buka Akun", desc: "Panduan aktivasi portofolio saham baru" },
                      { id: "Deposit & Penarikan", desc: "Ketentuan minimal deposit & transfer" },
                      { id: "Regulasi & Keamanan", desc: "Mekanisme pengawasan Bappebti & OJK" },
                      { id: "Informasi Umum", desc: "Pertanyaan umum mengenai bursa pasar AS" }
                    ].map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopic(topic.id)}
                        className={`p-2.5 rounded border text-left transition-all text-xs ${selectedTopic === topic.id ? "bg-blue-50 border-blue-500/50 text-blue-800 font-semibold" : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"}`}
                      >
                        <div className="font-bold">{topic.id}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{topic.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Message Generator Output Box */}
              <div className="bg-[#F8FAFC] p-5 rounded-xl border border-slate-200 flex flex-col justify-between h-full space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold border-b border-slate-200 pb-2">
                    <span>DRAFT PESAN KUSTOM WHATSAPP</span>
                    <span className="text-emerald-600 font-mono">READY TO SEND</span>
                  </div>
                  
                  <div className="p-3.5 bg-white rounded border border-slate-100 font-mono text-[11px] text-slate-600 leading-relaxed max-h-36 overflow-y-auto whitespace-pre-wrap">
                    {customMessage}
                  </div>

                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    *Pesan di atas akan otomatis terisi saat tautan diklik. Anda dapat langsung mengirimkannya ke asisten dukungan agen XTB Indonesia.
                  </p>
                </div>

                <div className="space-y-1.5 pt-2">
                  <a
                    href={getWaLink()}
                    target="_blank"
                    rel="referrer noopener"
                    className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:brightness-95 text-white font-bold py-3 rounded text-xs transition shadow-md shadow-emerald-100"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Kirim Lewat WhatsApp</span>
                  </a>

                  <a
                    href={getDirectCallLink()}
                    className="flex items-center justify-center gap-2 w-full bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold py-2.5 rounded text-xs transition"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-500" />
                    <span>Atau Telepon {PHONE_NUMBER}</span>
                  </a>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq-sec" className="py-16 bg-white border-b border-slate-250">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-blue-600 text-xs font-extrabold uppercase tracking-widest">FAQ / INFORMASI LENGKAP</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-plus">Pertanyaan Seputar Akun XTB Saham</h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-3">
              Perluas edukasi Anda bersama rangkuman pertanyaan terpopuler mengenai XTB Indonesia.
            </p>
          </div>

          {/* Interactive Search Bar for FAQs */}
          <div className="max-w-xl mx-auto mb-8 relative">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Search className="w-4.5 h-4.5 text-slate-400" />
              </span>
              <input
                type="text"
                placeholder="Cari pertanyaan, izin Bappebti, biaya komisi, deposit..."
                value={faqSearchQuery}
                onChange={(e) => setFaqSearchQuery(e.target.value)}
                className="w-full bg-slate-50/70 border border-slate-200 focus:border-blue-500 focus:bg-white text-slate-800 placeholder-slate-400 text-xs sm:text-sm rounded-xl pl-10 pr-12 py-3 outline-none transition-all duration-200 shadow-2xs"
              />
              {faqSearchQuery && (
                <button
                  type="button"
                  onClick={() => setFaqSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 font-bold text-xs"
                >
                  Batal
                </button>
              )}
            </div>

            {/* Helper Tag Badges for Fast Filtering */}
            <div className="flex flex-wrap items-center gap-2 mt-3 justify-center">
              <span className="text-[10px] text-slate-400 uppercase font-bold mr-1">Rekomendasi kata kunci:</span>
              {[
                { label: "Bappebti", query: "Bappebti" },
                { label: "Bebas Komisi", query: "Komisi" },
                { label: "Minimal Deposit", query: "depo" },
                { label: "WhatsApp", query: "WhatsApp" },
                { label: "Mobile App", query: "Aplikasi" }
              ].map((rec, rIdx) => (
                <button
                  key={rIdx}
                  type="button"
                  onClick={() => setFaqSearchQuery(rec.query)}
                  className={`text-[10px] px-2.5 py-0.5 rounded-full font-medium transition-all ${faqSearchQuery.toLowerCase() === rec.query.toLowerCase() ? "bg-blue-600 text-white shadow-xs" : "bg-slate-100 hover:bg-slate-200 text-slate-600"}`}
                >
                  {rec.label}
                </button>
              ))}
            </div>

            {/* Quick Summary Counts */}
            {faqSearchQuery && (
              <div className="text-center mt-3">
                <span className="inline-block bg-blue-50 text-blue-700 text-[10px] font-bold px-3 py-1 rounded-full border border-blue-100">
                  Ditemukan {faqs.filter(f => f.q.toLowerCase().includes(faqSearchQuery.toLowerCase()) || f.a.toLowerCase().includes(faqSearchQuery.toLowerCase())).length} hasil untuk "{faqSearchQuery}"
                </span>
              </div>
            )}
          </div>

          <div>
            {(() => {
              const filtered = faqs.filter(faq => 
                faq.q.toLowerCase().includes(faqSearchQuery.toLowerCase()) || 
                faq.a.toLowerCase().includes(faqSearchQuery.toLowerCase())
              );
              
              if (filtered.length === 0) {
                return (
                  <div className="text-center py-10 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200 max-w-xl mx-auto animate-fade-in">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <HelpCircle className="w-6 h-6 text-slate-400" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-800">Pertanyaan Tidak Ditemukan</h4>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      Kami tidak menemukan dokumen seputar katakunci <code className="bg-slate-150 px-1.5 py-0.5 rounded font-mono font-semibold text-rose-600">"{faqSearchQuery}"</code>. Gunakan tombol di bawah untuk meminta bantuan langsung ke admin kami.
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setFaqSearchQuery("")}
                        className="text-xs font-bold text-slate-600 hover:text-slate-800 underline px-3 py-1.5"
                      >
                        Reset Pencarian
                      </button>
                      <a
                        href={getWaLink()}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm transition animate-bounce_slow"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-white" />
                        Tanya via WhatsApp
                      </a>
                    </div>
                  </div>
                );
              }

              return (
                <div className="space-y-3">
                  {filtered.map((faq, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs hover:border-slate-300 transition-all duration-200"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveFaq(activeFaq === faq.q ? null : faq.q)}
                        className="w-full flex justify-between items-center p-4 text-left hover:bg-slate-50/50 transition outline-none"
                      >
                        <span className="text-slate-800 font-bold text-xs sm:text-sm pr-4 flex items-start gap-2.5">
                          <HelpCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{faq.q}</span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${activeFaq === faq.q ? "transform rotate-180 text-blue-600" : ""}`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {activeFaq === faq.q && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <div className="px-10 pb-4 pt-1 text-xs sm:text-sm text-slate-500 leading-relaxed border-t border-slate-100">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>

        </div>
      </section>

      {/* Complete Video Showcase Section */}
      <section id="video-showcase-section" className="py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-blue-600 text-xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-1.5">
              <Video className="w-3.5 h-3.5 text-blue-600" />
              PUSAT MEDIA &amp; PANDUAN VIDEO INTERAKTIF
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 font-plus">Pelajari Platform Trading xStation 5 Lewat Video</h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-3">
              Kuasai cara membuka akun, menyetor dana lokal, serta melakukan transaksi saham pertama Anda secara mandiri melalui visualisasi simulasi pemutar audio-video interaktif kami di bawah ini.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Playlist Sidebar Selection */}
            <div className="lg:col-span-4 flex flex-col gap-3 justify-start">
              <span className="text-slate-400 font-bold text-[10px] tracking-wider uppercase px-1">Daftar Putar Tutorial (Playlists)</span>
              
              {VIDEO_PLAYLIST.map((vid, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setActiveVideoIndex(index);
                    setPlayerProgress(12);
                    setIsPlayerPlaying(false);
                  }}
                  className={`p-4 rounded-xl text-left border transition-all flex flex-col gap-2 relative overflow-hidden ${activeVideoIndex === index ? "bg-slate-900 border-slate-950 text-white shadow-lg" : "bg-white border-slate-200 hover:bg-slate-50 text-slate-800"}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded font-mono ${activeVideoIndex === index ? "bg-blue-600 text-white" : "bg-slate-150 text-slate-600"}`}>
                      MODUL {index + 1}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {vid.duration}
                    </span>
                  </div>

                  <h4 className="text-xs font-black tracking-tight leading-tight mt-1">{vid.title}</h4>
                  <p className={`text-[11px] line-clamp-2 leading-relaxed ${activeVideoIndex === index ? "text-slate-300 font-light" : "text-slate-500"}`}>
                    {vid.description}
                  </p>

                  <div className="flex items-center justify-between text-[10px] pt-1 mt-1 border-t border-slate-100/10 text-slate-400">
                    <span className="font-semibold">{vid.views}</span>
                    <span className="bg-slate-100/10 text-[9px] px-1.5 py-0.2 rounded text-blue-400 font-bold italic">
                      #{vid.tags[0]}
                    </span>
                  </div>

                  {activeVideoIndex === index && (
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-blue-600"></div>
                  )}
                </button>
              ))}

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mt-2">
                <span className="text-xs font-bold text-blue-900 block mb-1 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  Butuh Akun Demo Gratis?
                </span>
                <p className="text-[11px] text-blue-700 leading-relaxed font-light">
                  Semua transaksi dalam video ini dapat Anda praktikkan langsung menggunakan akun demo XTB bersaldo virtual $100,000 bebas risiko akun asli.
                </p>
                <a
                  href={getWaLink()}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-block text-[11px] font-bold text-blue-700 mt-2 underline hover:text-blue-900"
                >
                  Minta Akses Demo via WhatsApp &rarr;
                </a>
              </div>
            </div>

            {/* Video Player & Subtitles Console */}
            <div className="lg:col-span-8 flex flex-col justify-between">
              
              {/* Grand Video Canvas Simulation Container */}
              <div className="bg-slate-950 rounded-2xl border border-slate-800 p-4 sm:p-6 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[380px]">
                
                {/* Grid Overlay Backplate decoration */}
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />
                
                {/* Video Header Stats */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                      {isPlayerPlaying ? "SIMULASI PLAYBACK AKTIF" : "PAUSED / SIAP DIUTAMAKAN"}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono">
                    <span className="bg-white/10 px-2 py-0.5 rounded text-white font-bold">1080p UltraHD</span>
                    <span className="hidden sm:inline">Volume: 100%</span>
                  </div>
                </div>

                {/* Video Central Screen (Interactive Button, Narrative Play HUD) */}
                <div className="relative z-10 py-8 flex flex-col items-center justify-center text-center space-y-4">
                  
                  {/* Central Play/Pause Big Wheel Trigger */}
                  <button
                    type="button"
                    onClick={() => setIsPlayerPlaying(!isPlayerPlaying)}
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all bg-blue-600 hover:bg-blue-500 text-white shadow-xl hover:scale-105 active:scale-95 ${isPlayerPlaying ? "ring-4 ring-blue-500/30" : ""}`}
                  >
                    {isPlayerPlaying ? (
                      <Pause className="w-7 h-7 text-white fill-white" />
                    ) : (
                      <Play className="w-7 h-7 text-white fill-white ml-1" />
                    )}
                  </button>

                  <div className="max-w-md">
                    <p className="text-white font-bold text-xs sm:text-sm line-clamp-1">
                      {VIDEO_PLAYLIST[activeVideoIndex].title}
                    </p>
                    <span className="text-slate-400 text-[10px] font-mono mt-1 block">
                      Durasi Total: {VIDEO_PLAYLIST[activeVideoIndex].duration} • Diputar otomatis untuk interaksi
                    </span>
                  </div>

                  {/* Subtitle / Teleprompter Display Box */}
                  <div className="w-full max-w-lg bg-black/60 backdrop-blur-md border border-white/5 rounded-xl p-3.5 min-h-[64px] flex items-center justify-center text-center">
                    <p className="text-rose-200 font-medium text-xs sm:text-xs leading-relaxed tracking-wide italic">
                      " {[
                        { text: "Memuat narasi transkrip video... Jalankan pemotong simulasi di atas untuk mendengar audio verbal pengarah." }
                      ].map(() => {
                        const currentSecs = playerProgress * 4; // Map 0-100 to seconds
                        // Find narrative item matching current times
                        const narratives = VIDEO_PLAYLIST[activeVideoIndex].narrative;
                        let activeText = narratives[0].text;
                        for (let i = 0; i < narratives.length; i++) {
                          if (currentSecs >= narratives[i].time) {
                            activeText = narratives[i].text;
                          }
                        }
                        return activeText;
                      })} "
                    </p>
                  </div>

                </div>

                {/* Bottom Custom Playbar HUD controls */}
                <div className="relative z-10 pt-3 border-t border-white/10 mt-4 space-y-2.5">
                  
                  {/* Progress Slider Track Bar */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                      <span>
                        {Math.floor((playerProgress * 4) / 60)}:
                        {String(Math.floor((playerProgress * 4) % 60)).padStart(2, "0")}
                      </span>
                      <span>{VIDEO_PLAYLIST[activeVideoIndex].duration}</span>
                    </div>
                    
                    <div className="relative h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer">
                      <div
                        className="absolute top-0 bottom-0 left-0 bg-blue-500 rounded-full transition-all duration-300"
                        style={{ width: `${playerProgress}%` }}
                      />
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={playerProgress}
                        onChange={(e) => {
                          setPlayerProgress(Number(e.target.value));
                          setIsPlayerPlaying(false);
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Playback Buttons Strip */}
                  <div className="flex items-center justify-between text-xs text-slate-350">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setIsPlayerPlaying(!isPlayerPlaying)}
                        className="hover:text-white transition font-mono font-bold text-xs"
                      >
                        {isPlayerPlaying ? "Pause (||)" : "Play (>)"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlayerProgress(0)}
                        className="hover:text-white transition text-[10px]"
                      >
                        Ulangi Transkrip
                      </button>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] font-mono text-slate-400">
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Sound On • Stereo Audio</span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Sub-Player Learning takeaway cards */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center sm:text-left space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">SASARAN EDUKASI</span>
                  <p className="text-xs font-extrabold text-slate-800 leading-tight">Prosedur Regulasi Sah</p>
                  <p className="text-[10px] text-slate-500">Mencegah penyalahgunaan akun &amp; kepatuhan penuh Bappebti.</p>
                </div>
                
                <div className="text-center sm:text-left space-y-1 sm:border-l sm:border-slate-100 sm:pl-4">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">AUDIENS TARGET</span>
                  <p className="text-xs font-extrabold text-slate-800 leading-tight">Investor Pemula Indonesia</p>
                  <p className="text-[10px] text-slate-500">Kumpulan instruksi paling dasar bahasa Indonesia harian.</p>
                </div>

                <div className="text-center sm:text-left space-y-1 sm:border-l sm:border-slate-100 sm:pl-4">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase">AKSI SELANJUTNYA</span>
                  <p className="text-xs font-extrabold text-slate-800 leading-tight">Aktivitas Mandiri Bebas</p>
                  <p className="text-[10px] text-slate-500">Dapatkan tautan tutorial lengkap komprehensif.</p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Office Locations & GPS Directions Simulation Section */}
      <section id="office-map-section" className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Address Info Card */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="space-y-2">
                <span className="text-blue-600 text-xs font-extrabold uppercase tracking-widest flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                  KANTOR PERWAKILAN LOKAL &amp; GLOBAL RESMI
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-plus">Alamat Fisik Kantor Hub XTB Indonesia</h2>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  Sebagai entitas yang menjunjung tinggi kepuasan nasabah tanah air, XTB Indonesia beroperasi transparan dengan alamat fisik yang sah. Pilih kantor perwakilan di bawah ini untuk melihat navigasi rute lengkap.
                </p>
              </div>

              {/* Office selector buttons lists */}
              <div className="flex flex-col gap-2">
                {[
                  { id: "jakarta", name: "Kantor Hub Indonesia (Sudirman, Jakarta)", badge: "LOKAL DESK" },
                  { id: "global", name: "XTB IFSC Operations HQ (Belize City)", badge: "GLOBAL HQ" },
                  { id: "europe", name: "Europe Corporate Warsaw (Polandia)", badge: "EU HEAVYWEIGHT" }
                ].map((office) => (
                  <button
                    key={office.id}
                    type="button"
                    onClick={() => {
                      setActiveMapOffice(office.id);
                      setSimulatedRouteDistance("");
                    }}
                    className={`p-3 rounded-lg text-left border transition-all flex items-center justify-between ${activeMapOffice === office.id ? "bg-blue-50 border-blue-500 text-blue-900 font-bold" : "bg-[#F8FAFC] border-slate-200 text-slate-600 hover:bg-slate-100"}`}
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className={`w-4 h-4 ${activeMapOffice === office.id ? "text-blue-600 animate-bounce" : "text-slate-400"}`} />
                      <span className="text-xs">{office.name}</span>
                    </div>
                    <span className={`text-[8px] px-1.5 py-0.5 rounded font-mono font-bold ${activeMapOffice === office.id ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500"}`}>
                      {office.badge}
                    </span>
                  </button>
                ))}
              </div>

              {/* Selected Office Details Details Box */}
              <div className="p-5 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-3 shadow-xs">
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black block">Nama Gedung &amp; Alamat Lengkap:</span>
                  <h4 className="text-slate-900 font-bold text-xs sm:text-sm mt-0.5">{OFFICIAL_OFFICES[activeMapOffice].title}</h4>
                  <p className="text-slate-600 text-xs mt-1 leading-relaxed font-light">{OFFICIAL_OFFICES[activeMapOffice].address}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-slate-200/60 pt-3">
                  <div>
                    <span className="text-[9px] text-slate-400 block font-bold">Kordinat GPS:</span>
                    <span className="text-[11px] font-mono text-slate-800 font-semibold">{OFFICIAL_OFFICES[activeMapOffice].gps}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-400 block font-bold">Nomor Kontak:</span>
                    <span className="text-[11px] font-mono text-slate-800 font-semibold">{OFFICIAL_OFFICES[activeMapOffice].phone}</span>
                  </div>
                </div>

                <div className="bg-white border border-slate-150 p-2.5 rounded text-[10px] text-slate-500 leading-relaxed italic">
                  <strong>Panduan Arah Jalan:</strong> {OFFICIAL_OFFICES[activeMapOffice].howToReach}
                </div>

                <span className="text-[9px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded font-bold uppercase tracking-wider block text-center border border-amber-100">
                  {OFFICIAL_OFFICES[activeMapOffice].legal}
                </span>
              </div>

            </div>

            {/* Right Column Interactive Map Radar Mockup Visualization */}
            <div className="lg:col-span-7">
              <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 text-white space-y-5 relative overflow-hidden shadow-2xl">
                
                {/* Visual compass/grid mesh backing */}
                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 relative z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-slate-300 font-bold uppercase tracking-wider">
                      VISUAL SATELIT DIGI-MAP &amp; GPS KOORDINAT
                    </span>
                  </div>
                  <span className="bg-blue-600 text-[9px] font-bold px-2 py-0.5 rounded text-white font-mono uppercase">
                    ACTIVE MONITORING
                  </span>
                </div>

                {/* Map Grid Simulator Canvas box */}
                <div className="h-64 sm:h-72 bg-slate-950/90 rounded-xl relative overflow-hidden border border-slate-800 flex items-center justify-center">
                  
                  {/* Outer coordinate dials */}
                  <div className="absolute inset-1 border border-slate-800/40 border-dashed pointer-events-none" />
                  <span className="absolute left-3 top-3 text-[9px] font-mono text-slate-600 tracking-wide">Y: {OFFICIAL_OFFICES[activeMapOffice].gps.split(",")[0]}</span>
                  <span className="absolute right-3 bottom-3 text-[9px] font-mono text-slate-600 tracking-wide">X: {OFFICIAL_OFFICES[activeMapOffice].gps.split(",")[1]}</span>

                  {/* Concentric absolute circles (Radar Simulation) */}
                  <div className="absolute w-48 h-48 rounded-full border border-blue-500/10 flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full border border-blue-500/20 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border border-blue-500/30 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping" />
                      </div>
                    </div>
                  </div>

                  {/* Laser Radial Scanner Line Animation simulation */}
                  <div className="absolute origin-center w-36 h-0.5 bg-blue-500/30 animate-[spin_10s_linear_infinite]" style={{ transformOrigin: "center center" }} />

                  {/* Visual Map Pin marker */}
                  <div className="absolute flex flex-col items-center justify-center space-y-1 z-10 transition-transform duration-500">
                    <div className="bg-blue-600 text-white rounded-full p-2 bg-gradient-to-br from-blue-500 to-indigo-700 shadow-xl border border-blue-400 animate-bounce relative">
                      <MapPin className="w-6 h-6 text-white" />
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-slate-950" />
                    </div>
                    <div className="bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded border border-slate-800 text-[10px] text-center text-slate-300 max-w-[180px] truncate shadow-lg">
                      {OFFICIAL_OFFICES[activeMapOffice].title.split(" & ")[0]}
                    </div>
                  </div>

                  {/* Dynamic Simulation Route output line decoration */}
                  {isSimulatingRoute && (
                    <div className="absolute inset-0 bg-blue-900/20 backdrop-blur-xs flex items-center justify-center text-center z-20">
                      <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-2">
                        <span className="inline-block w-4 h-4 rounded-full border-2 border-blue-600 border-t-transparent animate-spin"></span>
                        <p className="text-[10.5px] font-mono text-blue-400">{simulatedRouteDistance}</p>
                      </div>
                    </div>
                  )}

                </div>

                {/* Simulated direction calculator Controls */}
                <div className="space-y-3 relative z-10">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-950/80 p-3.5 rounded-xl border border-slate-850">
                    <div className="space-y-0.5">
                      <span className="text-[9px] text-slate-400 block uppercase font-bold">Simulator Navigasi Satelit</span>
                      <p className="text-[10px] text-slate-350 leading-relaxed font-light">
                        {simulatedRouteDistance || "Masukkan titik kordinat Anda dan hitung durasi rute berkendara langsung."}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={isSimulatingRoute}
                      onClick={handleSimulateRoute}
                      className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded text-[10.5px] shrink-0 transition-all text-center disabled:opacity-50"
                    >
                      {isSimulatingRoute ? "Menghitung..." : "Simulasikan Rute"}
                    </button>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-400">
                    <span>Akurasi GPS ± 3 Meter</span>
                    <a
                      href={`https://maps.google.com/?q=${OFFICIAL_OFFICES[activeMapOffice].gps}`}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-blue-400 hover:underline flex items-center gap-1 font-bold"
                    >
                      Buka Rute Google Maps Asli <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Structured SEO Sitemap & App Directory Map Section */}
      <section id="seo-sitemap-section" className="py-16 bg-slate-900 text-slate-350 border-b border-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Map Section */}
          <div className="border-b border-slate-800 pb-10 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="space-y-2">
              <span className="text-blue-500 text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                PETA SITUS INTERAKTIF / HTML SITEMAP DIRECTORY
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-plus">Direktori Navigasi Lengkap XTB Indonesia</h3>
              <p className="text-slate-450 text-xs max-w-2xl leading-relaxed">
                Peta navigasi struktur situs menyeluruh di bawah ini dirancang guna memfasilitasi aksesibilitas pencarian informasi, regulasi, jalur kontak bantuan, dan panduan edukasi platform demi transparansi optimal bagi seluruh investor kami.
              </p>
            </div>
            
            <a
              href="#xtb-landing"
              className="bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 font-bold px-4 py-2.5 rounded text-xs transition duration-200 shadow-sm whitespace-nowrap"
            >
              Kembali Ke Atas &uarr;
            </a>
          </div>

          {/* 4-Columns Directory Tree mapping layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            
            {/* Column 1 */}
            <div className="space-y-4">
              <span className="text-white text-xs font-black tracking-widest uppercase block border-l-2 border-blue-500 pl-2">
                PRODUK &amp; TERMINAL
              </span>
              <ul className="text-xs space-y-2 text-slate-400">
                <li>
                  <a href="#hero-sec" className="hover:text-white transition-colors block py-0.5">
                    &bull; Transaksi 0% Komisi Saham
                  </a>
                </li>
                <li>
                  <a href="#hero-sec" className="hover:text-white transition-colors block py-0.5">
                    &bull; Data Pasar Saham AS Real-time
                  </a>
                </li>
                <li>
                  <a href="#devices-sec" className="hover:text-white transition-colors block py-0.5">
                    &bull; xStation Mobile App (iOS)
                  </a>
                </li>
                <li>
                  <a href="#devices-sec" className="hover:text-white transition-colors block py-0.5">
                    &bull; xStation Web &amp; Desktop
                  </a>
                </li>
                <li>
                  <a href="#savings-calculator" className="hover:text-white transition-colors block py-0.5">
                    &bull; Kalkulator Hemat Komisi
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2 */}
            <div className="space-y-4">
              <span className="text-white text-xs font-black tracking-widest uppercase block border-l-2 border-blue-500 pl-2">
                PANDUAN &amp; VIDEO
              </span>
              <ul className="text-xs space-y-2 text-slate-400">
                <li>
                  <a href="#guide-sec" className="hover:text-white transition-colors block py-0.5">
                    &bull; Cara Registrasi Akun Baru
                  </a>
                </li>
                <li>
                  <a href="#guide-sec" className="hover:text-white transition-colors block py-0.5">
                    &bull; Metode Verifikasi Dokumen KTP
                  </a>
                </li>
                <li>
                  <a href="#video-showcase-section" className="hover:text-white transition-colors block py-0.5">
                    &bull; Video Tutorial Deposit Lokal
                  </a>
                </li>
                <li>
                  <a href="#video-showcase-section" className="hover:text-white transition-colors block py-0.5">
                    &bull; Video Panduan Membeli Saham
                  </a>
                </li>
                <li>
                  <a href="#faq-sec" className="hover:text-white transition-colors block py-0.5">
                    &bull; Pusat Pertanyaan Lengkap (FAQ)
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="space-y-4">
              <span className="text-white text-xs font-black tracking-widest uppercase block border-l-2 border-blue-500 pl-2">
                DUKUNGAN KONTAK
              </span>
              <ul className="text-xs space-y-2 text-slate-400">
                <li>
                  <a href="#call-center-directory" className="hover:text-white transition-colors block py-0.5">
                    &bull; Hubungi Call Center Regional
                  </a>
                </li>
                <li>
                  <a href="#support-assistant" className="hover:text-white transition-colors block py-0.5">
                    &bull; WhatsApp Admin Officer ID
                  </a>
                </li>
                <li>
                  <a href="#call-center-directory" className="hover:text-white transition-colors block py-0.5">
                    &bull; Email Dukungan Teknis Platform
                  </a>
                </li>
                <li>
                  <a href="#call-center-directory" className="hover:text-white transition-colors block py-0.5">
                    &bull; Tim Kepatuhan Hukum Sengketa
                  </a>
                </li>
                <li>
                  <a href="#office-map-section" className="hover:text-white transition-colors block py-0.5">
                    &bull; Peta Lokasi Sudirman Jakarta
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4 */}
            <div className="space-y-4">
              <span className="text-white text-xs font-black tracking-widest uppercase block border-l-2 border-blue-500 pl-2">
                REGULASI &amp; HUKUM
              </span>
              <ul className="text-xs space-y-2 text-slate-400">
                <li>
                  <a href="#top-banner" className="hover:text-white transition-colors block py-0.5">
                    &bull; Lisensi Sertifikasi Bappebti
                  </a>
                </li>
                <li>
                  <a href="#top-banner" className="hover:text-white transition-colors block py-0.5">
                    &bull; Koridor Pengawasan Keuangan OJK
                  </a>
                </li>
                <li>
                  <a href="#trust-sec" className="hover:text-white transition-colors block py-0.5">
                    &bull; Sistem Perlindungan Dana Segregasi
                  </a>
                </li>
                <li>
                  <a href="#call-center-directory" className="hover:text-white transition-colors block py-0.5">
                    &bull; Regulasi Uni Eropa ESMA &amp; KNF
                  </a>
                </li>
                <li>
                  <a href="#call-center-directory" className="hover:text-white transition-colors block py-0.5">
                    &bull; Lisensi Internasional FSC Belize
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Disclaimer text inside Sitemap area */}
          <div className="mt-12 pt-8 border-t border-slate-800 text-[10px] text-slate-500 space-y-3 leading-relaxed">
            <p>
              Struktur Sitemap di atas terdaftar resmi sebagai referensi pengoptimalan metadata pencarian (search engine indexing) untuk seluruh pemegang ijin portofolio perdagangan bursa global di bawah bendera XTB Group.
            </p>
            <p>
              XTB ID berkomitmen menghadirkan layanan bursa tercepat dan ramah transparansi bagi pertumbuhan ekosistem edukasi literasi keuangan Republik Indonesia.
            </p>
          </div>

        </div>
      </section>

      {/* SEO/Meta Bottom Footer Bar */}
      <footer className="bg-slate-50 py-10 px-4 sm:px-6 lg:px-8 border-t border-slate-200 text-center text-[11px] text-slate-400 uppercase tracking-widest leading-relaxed">
        <div className="max-w-7xl mx-auto space-y-4">
          <p className="font-extrabold text-slate-600">
            XTB INDONESIA • DEKSTOP &amp; MOBILE PLATFORM PASAR SAHAM AS TERBAIK • SECURE SEGREGATED ACCOUNTS • BAPPEBTI REGULATED • PROSEDUR EKSEKUSI SUPER INSTAN
          </p>
          <div className="text-[10px] text-slate-400 font-light normal-case">
            Pemberitahuan Risiko: Nilai instrumen investasi dapat naik dan turun. Seluruh perdagangan berjangka komoditi mengandung risiko tinggi yang berpotensi melampaui modal saldo Anda. Pastikan Anda telah sepenuhnya memahami produk yang diperdagangkan sebelum memulai transaksi bersama XTB.
          </div>
        </div>
      </footer>

      {/* Fixed Action Bottom Sticky Footer Panel */}
      <div className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-slate-200 flex items-center justify-between px-4 sm:px-10 z-50 shadow-2xl">
        <div className="flex flex-col">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Layanan Support 24/5</div>
          <a href={getDirectCallLink()} className="text-base sm:text-lg font-black text-slate-900 hover:text-blue-700 transition font-mono">
            {PHONE_NUMBER}
          </a>
        </div>
        
        <div className="flex gap-2.5">
          <a
            href={getWaLink()}
            target="_blank"
            rel="referrer noopener"
            className="flex items-center gap-1.5 px-4 sm:px-6 py-3 bg-[#25D366] text-white font-bold rounded-lg text-xs sm:text-sm shadow-md hover:brightness-95 transition-all"
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
          
          <a
            href={getDirectCallLink()}
            className="flex items-center gap-1.5 px-4 sm:px-6 py-3 bg-slate-900 text-white font-bold rounded-lg text-xs sm:text-sm shadow-md hover:bg-slate-800 transition-all font-sans"
          >
            <Phone className="w-4 h-4 shrink-0 text-amber-400" />
            <span>Hubungi Kami</span>
          </a>
        </div>
      </div>

    </div>
  );
}
