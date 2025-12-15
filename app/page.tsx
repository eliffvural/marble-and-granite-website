"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
// Footer için gerekli yeni ikonları ekledik (Instagram, Facebook, Mail, ArrowRight)
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

const HERO_SLIDES = [
  {
    image: "/images/img-20251214-wa0082.jpg",
    title: "Mutfaklarınıza Zarafet Katın",
    subtitle: "Premium mermer ve granit tezgahlarla hayalinizdeki mutfağı yaratın",
  },
  {
    image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    title: "Lüks Banyo Tasarımları",
    subtitle: "Doğal taşların eşsiz güzelliğiyle banyolarınızı dönüştürün",
  },
  {
    image: "/images/img-20251214-wa0078.jpg",
    title: "Estetik Merdiven Kaplamaları",
    subtitle: "Dayanıklı ve şık granit merdivenlerle evinize değer katın",
  },
]

const SERVICES = [
  { title: "Mutfak Tezgahları", desc: "Premium mermer ve granit mutfak tezgahları.", icon: "01", items: ["Özel kesim ve montaj", "Su ve leke geçirmez", "10 yıl garanti"] },
  { title: "Banyo Uygulamaları", desc: "Çift lavabolu lüks banyo tasarımları.", icon: "02", items: ["Özel lavabo tasarımları", "Duvar kaplaması", "Nem geçirmez uygulama"] },
  { title: "Merdiven Kaplama", desc: "İç ve dış mekan granit basamaklar.", icon: "03", items: ["Kayma önleyici yüzey", "Dayanıklı malzeme", "Özel ölçü kesim"] },
  { title: "Zemin Kaplamaları", desc: "Salon, balkon ve dış mekan döşemeleri.", icon: "04", items: ["Geniş alan uygulamaları", "Mükemmel derz işçiliği", "Hızlı montaj"] },
  { title: "Mezar Taşları", desc: "Özel tasarım mermer mezar ve anıtlar.", icon: "05", items: ["Özel tasarım ve yazı", "Kaliteli malzeme", "Uzun ömürlü"] },
  { title: "Özel Projeler", desc: "Mimari projelere profesyonel destek.", icon: "06", items: ["3D tasarım desteği", "Ölçüm ve keşif", "Ücretsiz danışmanlık"] },
]

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)

  return (
    <div className="min-h-screen bg-stone-50 selection:bg-stone-800 selection:text-white">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section id="anasayfa" className="relative h-[100dvh] w-full overflow-hidden">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className={`relative w-full h-full transform transition-transform duration-[10000ms] ease-out ${index === currentSlide ? "scale-110" : "scale-100"}`}>
               <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          </div>
        ))}

        <div className="absolute inset-0 z-20 flex items-center">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-3xl space-y-6 md:space-y-8 animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif font-bold text-white leading-[1.1] drop-shadow-lg">
                {HERO_SLIDES[currentSlide].title}
              </h1>
              <p className="text-lg md:text-2xl text-stone-200 font-light max-w-2xl leading-relaxed">
                {HERO_SLIDES[currentSlide].subtitle}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" asChild className="bg-white text-stone-900 hover:bg-stone-200 border-none px-8 py-6 text-lg rounded-full shadow-2xl transition-transform hover:scale-105">
                  <Link href="#projeler">Projeleri İncele</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="bg-transparent border-white text-white hover:bg-white/10 hover:text-white px-8 py-6 text-lg rounded-full backdrop-blur-sm transition-all"
                >
                  <Link href="#iletisim">Teklif İste</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 right-6 md:right-12 z-30 flex gap-4">
          <button onClick={prevSlide} className="p-3 rounded-full border border-white/30 text-white hover:bg-white/10 backdrop-blur-md transition-all">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={nextSlide} className="p-3 rounded-full border border-white/30 text-white hover:bg-white/10 backdrop-blur-md transition-all">
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        
         <div className="absolute bottom-12 left-6 md:left-12 z-30 flex gap-2">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white w-8" : "bg-white/40 w-4 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="hizmetler" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-amber-600 font-semibold tracking-wider text-sm uppercase">30 Yıllık Deneyim</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mt-3 mb-6">
              Hizmet Alanlarımız
            </h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto rounded-full mb-6" />
            <p className="text-stone-600 text-lg leading-relaxed">
              Mutfaktan banyoya, merdivenlerden özel projelere kadar doğal taşın zarafetini yaşam alanlarınıza taşıyoruz.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <div key={idx} className="group relative bg-stone-50 rounded-3xl p-8 border border-stone-100 hover:border-amber-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 font-serif text-8xl font-bold text-stone-900 select-none -mr-4 -mt-4">
                  {service.icon}
                </div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors duration-300">
                    <CheckCircle2 className="w-7 h-7 text-amber-700 group-hover:text-white transition-colors" />
                  </div>
                  
                  <h3 className="text-2xl font-serif font-bold text-stone-900 mb-4 group-hover:text-amber-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-stone-600 mb-6 min-h-[48px]">{service.desc}</p>
                  
                  <ul className="space-y-3">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-stone-500 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FEATURED COLLECTIONS --- */}
      <section id="koleksiyonlar" className="py-24 bg-stone-900 text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-amber-500 font-semibold tracking-wider text-sm uppercase">Koleksiyonlar</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-3">Doğal Taşın Büyüsü</h2>
            </div>
            <Button variant="outline" asChild className="border-stone-700 text-stone-300 hover:bg-white hover:text-black transition-colors rounded-full px-8">
              <Link href="/mermer-cesitleri">Tüm Çeşitleri Gör</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[600px] md:h-[500px]">
            <div className="md:col-span-2 relative group rounded-3xl overflow-hidden h-full">
              <Image src="/images/img-20251214-wa0082.jpg" alt="Mutfak" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-bold font-serif mb-1">Beyaz Mermer</h3>
                <p className="text-stone-300 text-sm">Zarif ve ferah mutfaklar</p>
              </div>
            </div>
            
            <div className="relative group rounded-3xl overflow-hidden h-full">
               <Image src="/images/img-20251214-wa0078.jpg" alt="Merdiven" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
               <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-xl font-bold font-serif mb-1">Siyah Granit</h3>
                <p className="text-stone-300 text-xs">Asil ve dayanıklı</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 h-full">
              <div className="relative group rounded-3xl overflow-hidden flex-1">
                <Image src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg" alt="Banyo" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-10 h-10 text-white" />
                 </div>
              </div>
               <div className="bg-amber-600 rounded-3xl flex-1 flex flex-col justify-center p-6 text-center group cursor-pointer hover:bg-amber-700 transition-colors">
                  <span className="text-3xl font-serif font-bold mb-2">50+</span>
                  <span className="text-sm opacity-90">Farklı Taş Çeşidi</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROJECTS GALLERY --- */}
      <section id="projeler" className="py-24 md:py-32 bg-stone-50">
        <div className="container mx-auto px-6">
           <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Tamamlanan Projeler</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">İşçiliğimiz ve kalitemizle hayat verdiğimiz mekanlardan kareler.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[300px]">
             {/* Büyük Kare */}
             <div className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden group shadow-lg">
                <Image src="/images/img-20251214-wa0082.jpg" alt="Proje 1" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                   <span className="text-white font-serif text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform">Mutfak Adası Uygulaması</span>
                </div>
             </div>
             {/* Küçük Kareler */}
             <div className="relative rounded-2xl overflow-hidden group shadow-lg">
                <Image src="/images/img-20251214-wa0081.jpg" alt="Proje 2" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
             </div>
             <div className="relative rounded-2xl overflow-hidden group shadow-lg">
                <Image src="/images/img-20251214-wa0080.jpg" alt="Proje 3" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
             </div>
             <div className="col-span-2 md:col-span-1 relative rounded-2xl overflow-hidden group shadow-lg">
                <Image src="/images/img-20251214-wa0078.jpg" alt="Proje 4" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
             </div>
             <div className="relative rounded-2xl overflow-hidden group shadow-lg">
                <Image src="/images/img-20251214-wa0083.jpg" alt="Proje 5" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
             </div>
          </div>
        </div>
      </section>

      {/* --- SERVICE AREAS (Compact) --- */}
      <section className="py-20 bg-white border-y border-stone-100">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-2xl font-serif font-bold mb-10 text-stone-800">Muğla Bölgesinde Hizmetinizdeyiz</h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {["Seydikemer", "Fethiye", "Kalkan", "Kaş", "Göcek", "Dalaman", "Ortaca"].map((city) => (
              <div key={city} className="px-6 py-3 rounded-full bg-stone-100 text-stone-600 font-medium hover:bg-amber-100 hover:text-amber-800 transition-colors cursor-default">
                📍 {city}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT & CTA --- */}
      <section id="iletisim" className="py-24 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-serif font-bold leading-tight">
                Hayalinizdeki Proje İçin <br />
                <span className="text-amber-500">Bizimle Konuşun</span>
              </h2>
              <p className="text-stone-300 text-lg max-w-md">
                Ücretsiz keşif ve detaylı fiyat teklifi için hemen arayın veya bizi ziyaret edin.
              </p>
              
              <div className="space-y-6 pt-4">
                <a href="tel:+905379727648" className="flex items-center gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                  <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-stone-400">Bizi Arayın</div>
                    <div className="text-2xl font-bold">+90 537 972 76 48</div>
                  </div>
                </a>

                <div className="flex items-start gap-6 p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 bg-stone-700 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-stone-400">Adresimiz</div>
                    <div className="text-xl font-medium mt-1">Güneşli Mah. Okul Sok. No:1</div>
                    <div className="text-stone-300">Seydikemer / Muğla</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative aspect-square md:aspect-video lg:aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3199.9!2d29.3!3d36.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDM2JzAwLjAiTiAyOcKwMTgnMDAuMCJF!5e0!3m2!1str!2str!4v1600000000000!5m2!1str!2str" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={true} 
                loading="lazy" 
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- MODERN RICH FOOTER --- */}
      <footer className="bg-stone-950 text-stone-400 pt-20 pb-10 border-t border-stone-800">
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
                  <Link href="#anasayfa" className="flex items-center gap-2 hover:text-amber-500 transition-colors group">
                    <ArrowRight className="w-4 h-4 text-stone-600 group-hover:text-amber-500 transition-colors" />
                    Ana Sayfa
                  </Link>
                </li>
                <li>
                  <Link href="#hizmetler" className="flex items-center gap-2 hover:text-amber-500 transition-colors group">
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
                  <Link href="#projeler" className="flex items-center gap-2 hover:text-amber-500 transition-colors group">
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
    </div>
  )
}