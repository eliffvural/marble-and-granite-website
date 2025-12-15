import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, CheckCircle2, Facebook, Instagram, Mail, MapPin, Phone, Sparkles } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export const metadata = {
  title: "Mezar Taşı Yapımı - Özel Tasarım | Kıvılcım Mermer Granit Fethiye",
  description:
    "Özel tasarım mezar taşları ve anıt yapımı. Beyaz mermer, siyah granit ve özel kombinasyonlar. Kaliteli işçilik ve uzun ömür.",
  keywords: "mezar taşı, anıt, mezar yapımı, beyaz mermer mezar, siyah granit mezar, Fethiye mezar taşı",
}

const MEMORIALS = [
  {
    name: "Beyaz Mermer Mezar Taşları",
    description: "Klasik beyaz mermer ile işlenmiş, huzur veren sade tasarımlar. Usta işçilikle detaylandırılmış baş taşları.",
    features: ["Özel yazı ve oyma desen", "Birinci sınıf mermer", "Zamanla sararmaz"],
    image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
  },
  {
    name: "Siyah-Beyaz Kombinasyon",
    description: "Siyah granitin asaleti ve beyaz mermerin zarafeti bir arada. Modern ve prestijli bir görünüm arayanlar için.",
    features: ["Kontrast tasarım", "Modern çizgiler", "Özel köşe detayları"],
    image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
  },
  {
    name: "Özel Anıt Yapımı",
    description: "Kişiye özel tasarlanan, sevdiklerinizin anısını sonsuza dek yaşatacak özel proje anıt mezarlar.",
    features: ["3D tasarım desteği", "Tamamen el işçiliği", "Blok mermer/granit"],
    image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
  },
]

export default function MezarYapimiPage() {
  return (
    <main className="min-h-screen relative selection:bg-amber-100 selection:text-amber-900">
      
      {/* --- GLOBAL BACKGROUND TEXTURE --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg" // Uygun bir arka plan dokusu
          alt="Texture background"
          fill
          className="object-cover opacity-30"
          priority
        />
        {/* Biraz daha dingin bir atmosfer için açık renk perdeleme */}
        <div className="absolute inset-0 bg-stone-50/95" /> 
      </div>

      {/* --- PAGE CONTENT WRAPPER --- */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        {/* --- HEADER SECTION --- */}
        <div className="relative bg-stone-900 pt-32 pb-24 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[url('/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg')] bg-cover bg-center opacity-20 blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-900/95 via-stone-900/90 to-stone-900" />

          <div className="container relative z-10 mx-auto px-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-stone-300 hover:text-amber-500 transition-colors mb-8 group"
            >
              <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                 <ArrowLeft className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium">Ana Sayfaya Dön</span>
            </Link>
            
            <div className="max-w-3xl animate-fade-in-up">
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-600/20 text-amber-500 text-xs font-bold tracking-wider uppercase mb-4 border border-amber-600/30">
                  Mezar & Anıt
               </div>
               <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
                  Sevdiklerinize <br /> <span className="text-amber-600">Sonsuz Bir Hatıra</span>
               </h1>
               <p className="text-xl text-stone-300 leading-relaxed max-w-2xl">
                  Kaybettiklerinizi saygıyla anmak için, en kaliteli mermer ve granitleri 
                  ustalıkla işliyoruz. Özenli işçilik, kalıcı değer.
               </p>
            </div>
          </div>
        </div>

        {/* --- PRODUCTS GRID --- */}
        <div className="container mx-auto px-6 py-24 -mt-12 relative z-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MEMORIALS.map((item, index) => (
              <div
                key={index}
                className="group bg-white/90 backdrop-blur-sm rounded-[2rem] border border-stone-100/50 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-amber-900/10 transition-all duration-500 hover:-translate-y-2 flex flex-col"
              >
                {/* Image Area - Vertical Aspect Ratio */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content Area */}
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-serif font-bold text-stone-900 group-hover:text-amber-700 transition-colors mb-4">
                     {item.name}
                  </h3>
                  
                  <p className="text-stone-600 mb-6 leading-relaxed text-base flex-grow">
                     {item.description}
                  </p>

                  <div className="bg-stone-50/80 rounded-xl p-5 mb-6 border border-stone-100/50">
                     <ul className="space-y-2">
                       {item.features.map((feature, idx) => (
                         <li key={idx} className="flex items-center gap-2 text-sm text-stone-600 font-medium">
                           <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                           <span>{feature}</span>
                         </li>
                       ))}
                     </ul>
                  </div>

                  <Button 
                    asChild 
                    variant="outline"
                    className="w-full border-stone-200 text-stone-700 hover:bg-stone-900 hover:text-white h-12 rounded-xl transition-all"
                  >
                    <Link href="/#iletisim" className="flex items-center justify-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Bilgi Al
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- CTA SECTION --- */}
        <div className="relative py-24 mt-12 bg-transparent">
          <div className="container relative z-10 mx-auto px-6">
             <div className="relative bg-gradient-to-br from-stone-800 to-stone-900 rounded-[2.5rem] p-8 md:p-16 text-center overflow-hidden shadow-2xl hover:scale-[1.01] transition-transform duration-500 border border-stone-700">
                <div className="absolute top-0 left-0 w-64 h-64 bg-amber-600/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />
                
                <div className="relative z-10 max-w-2xl mx-auto">
                   <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 drop-shadow-md">
                      Özenli İşçilik, Kalıcı Değer
                   </h2>
                   <p className="text-stone-300 text-lg md:text-xl mb-10 leading-relaxed font-light">
                      30 yıllık tecrübemizle, sevdiklerinizin hatırasına layık mezar ve anıtları 
                      büyük bir titizlikle hazırlıyoruz.
                   </p>
                   
                   <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button 
                         size="lg" 
                         asChild 
                         className="bg-white text-stone-950 hover:bg-amber-500 hover:text-white h-14 px-10 text-lg rounded-full shadow-xl transition-all hover:shadow-2xl"
                      >
                         <Link href="/#iletisim">
                            <Phone className="w-5 h-5 mr-2" />
                            İletişime Geç
                         </Link>
                      </Button>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* --- MODERN RICH FOOTER --- */}
        <footer className="bg-stone-950 text-stone-400 pt-20 pb-10 border-t border-stone-800 mt-auto">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
              
              {/* 1. Kolon: Marka ve Hakkında */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-900/20">
                    <span className="font-serif text-stone-950 text-xl font-bold">K</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-white leading-none">Kıvılcım</h3>
                    <span className="text-xs tracking-[0.2em] text-amber-600 uppercase font-bold">Mermer & Granit</span>
                  </div>
                </div>
                <p className="text-stone-400 leading-relaxed">
                  30 yıllık tecrübemizle Fethiye ve çevresinde, doğal taşın zarafetini yaşam alanlarınıza taşıyoruz. Kalite ve güvenin adresi.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-stone-400 hover:bg-amber-600 hover:text-white transition-all duration-300">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-stone-400 hover:bg-amber-600 hover:text-white transition-all duration-300">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="mailto:info@kivilcimmermer.com" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-stone-400 hover:bg-amber-600 hover:text-white transition-all duration-300">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* 2. Kolon: Hızlı Linkler */}
              <div>
                <h4 className="text-white font-serif font-bold text-lg mb-6">Hızlı Erişim</h4>
                <ul className="space-y-4">
                  <li>
                    <Link href="/" className="flex items-center gap-2 hover:text-amber-500 transition-colors group">
                      <ArrowRight className="w-4 h-4 text-stone-600 group-hover:text-amber-500 transition-colors" />
                      Ana Sayfa
                    </Link>
                  </li>
                  <li>
                    <Link href="/#hizmetler" className="flex items-center gap-2 hover:text-amber-500 transition-colors group">
                      <ArrowRight className="w-4 h-4 text-stone-600 group-hover:text-amber-500 transition-colors" />
                      Hizmetlerimiz
                    </Link>
                  </li>
                  <li>
                    <Link href="/mermer-cesitleri" className="flex items-center gap-2 hover:text-amber-500 transition-colors group">
                      <ArrowRight className="w-4 h-4 text-stone-600 group-hover:text-amber-500 transition-colors" />
                      Koleksiyonlar
                    </Link>
                  </li>
                  <li>
                    <Link href="/#projeler" className="flex items-center gap-2 hover:text-amber-500 transition-colors group">
                      <ArrowRight className="w-4 h-4 text-stone-600 group-hover:text-amber-500 transition-colors" />
                      Projelerimiz
                    </Link>
                  </li>
                </ul>
              </div>

              {/* 3. Kolon: Kategoriler */}
              <div>
                <h4 className="text-white font-serif font-bold text-lg mb-6">Uygulamalar</h4>
                <ul className="space-y-4">
                  <li className="flex items-center gap-2 hover:text-amber-500 transition-colors cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full bg-stone-700" /> Mutfak Tezgahları
                  </li>
                  <li className="flex items-center gap-2 hover:text-amber-500 transition-colors cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full bg-stone-700" /> Banyo Tasarımları
                  </li>
                  <li className="flex items-center gap-2 hover:text-amber-500 transition-colors cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full bg-stone-700" /> Merdiven Kaplama
                  </li>
                  <li className="flex items-center gap-2 hover:text-amber-500 transition-colors cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full bg-stone-700" /> Mezar Taşları
                  </li>
                  <li className="flex items-center gap-2 hover:text-amber-500 transition-colors cursor-pointer">
                    <div className="w-1.5 h-1.5 rounded-full bg-stone-700" /> Zemin Döşeme
                  </li>
                </ul>
              </div>

              {/* 4. Kolon: İletişim */}
              <div>
                <h4 className="text-white font-serif font-bold text-lg mb-6">İletişim</h4>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center shrink-0 text-amber-600 mt-1">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-white font-medium mb-1">Adres</span>
                      <span className="text-sm leading-relaxed block">Güneşli Mah. Okul Sok. No:1, Seydikemer / Muğla</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center shrink-0 text-amber-600 mt-1">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-white font-medium mb-1">Telefon</span>
                      <a href="tel:+905379727648" className="text-lg font-bold text-white hover:text-amber-500 transition-colors">
                        +90 537 972 76 48
                      </a>
                      <span className="block text-xs mt-1">Ali Yüksel</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Alt Çizgi ve Telif */}
            <div className="border-t border-stone-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
              <p>&copy; 2025 Kıvılcım Mermer & Granit. Tüm hakları saklıdır.</p>
              <div className="flex gap-6">
                 <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
                 <a href="#" className="hover:text-white transition-colors">Kullanım Şartları</a>
              </div>
            </div>
          </div>
        </footer>

      </div> {/* End of Content Wrapper */}
    </main>
  )
}