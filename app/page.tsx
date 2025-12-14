"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/navbar"

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const heroSlides = [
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

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar />

      {/* Hero Slider */}
      <section id="anasayfa" className="relative h-screen pt-16">
        <div className="relative w-full h-full overflow-hidden">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={slide.title}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
            </div>
          ))}
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white">
            <div className="max-w-4xl mx-auto space-y-8">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 text-balance leading-tight">
                {heroSlides[currentSlide].title}
              </h1>
              <p className="text-xl md:text-2xl lg:text-3xl text-white/95 mb-12 max-w-3xl mx-auto font-light leading-relaxed">
                {heroSlides[currentSlide].subtitle}
              </p>
              <div className="flex gap-6 justify-center flex-wrap">
                <Button size="lg" asChild className="text-base px-8 py-6 shadow-xl hover:shadow-2xl transition-all">
                  <Link href="#projeler">Projelerimizi İnceleyin</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="text-base px-8 py-6 bg-white/15 backdrop-blur-md border-white/30 text-white hover:bg-white/25 shadow-xl"
                >
                  <Link href="#iletisim">Ücretsiz Teklif Alın</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-white/25 transition-all shadow-xl"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-white/25 transition-all shadow-xl"
          aria-label="Next slide"
        >
          <ChevronRight className="w-7 h-7" />
        </button>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1 rounded-full transition-all ${
                index === currentSlide ? "bg-white w-12" : "bg-white/50 w-8 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      <section id="hizmetler" className="py-32 bg-gradient-to-b from-background via-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-accent/10 rounded-full text-sm font-semibold text-accent mb-6">
              HİZMETLERİMİZ
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">
              Hayalinizdeki Mekanlara Değer Katıyoruz
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              30 yıllık deneyimimiz ile mutfaktan banyoya, merdivenlerden özel projelere kadar her alanda profesyonel
              çözümler sunuyoruz
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <div className="group bg-background rounded-2xl p-8 border border-border hover:border-accent/50 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="text-6xl font-serif font-bold text-accent/20 group-hover:text-accent/40 transition-colors">
                  01
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-accent transition-colors">
                Mutfak Tezgahları
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Premium mermer ve granit mutfak tezgahları ile mutfağınıza zarafet katın. Özel ölçü, özel tasarım.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Özel kesim ve montaj
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Su ve leke geçirmez
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  10 yıl garanti
                </li>
              </ul>
            </div>

            <div className="group bg-background rounded-2xl p-8 border border-border hover:border-accent/50 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="text-6xl font-serif font-bold text-accent/20 group-hover:text-accent/40 transition-colors">
                  02
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-accent transition-colors">
                Banyo Uygulamaları
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Çift lavabolu lüks banyo tasarımları, duvar kaplamaları ve özel banyo tezgahları.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Özel lavabo tasarımları
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Duvar ve zemin kaplaması
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Nem geçirmez uygulama
                </li>
              </ul>
            </div>

            <div className="group bg-background rounded-2xl p-8 border border-border hover:border-accent/50 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="text-6xl font-serif font-bold text-accent/20 group-hover:text-accent/40 transition-colors">
                  03
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-accent transition-colors">
                Merdiven Kaplama
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                İç ve dış mekan merdiven kaplamaları. Granit ve mermer basamaklar, güvenli ve estetik çözümler.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Kayma önleyici yüzey
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Dayanıklı malzeme
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Özel ölçü kesim
                </li>
              </ul>
            </div>

            <div className="group bg-background rounded-2xl p-8 border border-border hover:border-accent/50 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="text-6xl font-serif font-bold text-accent/20 group-hover:text-accent/40 transition-colors">
                  04
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-accent transition-colors">
                Zemin Kaplamaları
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Salon, balkon ve dış mekan zemin kaplamaları. Mermer ve granit döşeme işleri.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Geniş alan uygulamaları
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Mükemmel derz işçiliği
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Hızlı montaj
                </li>
              </ul>
            </div>

            <div className="group bg-background rounded-2xl p-8 border border-border hover:border-accent/50 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="text-6xl font-serif font-bold text-accent/20 group-hover:text-accent/40 transition-colors">
                  05
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-accent transition-colors">
                Mezar Taşları
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Özel tasarım mezar taşları ve anıt yapımı. Beyaz ve siyah mermer çeşitleri.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Özel tasarım ve yazı
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Kaliteli malzeme
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Uzun ömürlü
                </li>
              </ul>
            </div>

            <div className="group bg-background rounded-2xl p-8 border border-border hover:border-accent/50 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex items-start justify-between mb-6">
                <div className="text-6xl font-serif font-bold text-accent/20 group-hover:text-accent/40 transition-colors">
                  06
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4 group-hover:text-accent transition-colors">
                Özel Projeler
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Her türlü özel proje ve tasarım için danışmanlık. Mimari projelere profesyonel destek.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  3D tasarım ve görselleştirme
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Ölçüm ve keşif
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Ücretsiz danışmanlık
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="koleksiyonlar" className="py-32 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-accent/10 rounded-full text-sm font-semibold text-accent mb-6">
              KOLEKSİYONLARIMIZ
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">
              Mermer & Granit Çeşitlerimiz
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Dünya standartlarında doğal taşlarla size özel tasarımlar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/img-20251214-wa0082.jpg"
                alt="Beyaz Mermer Mutfak"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-8 left-6 right-6">
                  <div className="text-xs font-bold tracking-wider text-white/80 mb-2">BEYAZ MERMER</div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-3">Mutfak Tezgahları</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    Klasik beyaz mermer, mutfak tezgahları için ideal
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/img-20251214-wa0078.jpg"
                alt="Siyah Granit Merdiven"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-8 left-6 right-6">
                  <div className="text-xs font-bold tracking-wider text-white/80 mb-2">SİYAH GRANİT</div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-3">Nero Assoluto</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    Zarif siyah granit, merdiven ve zemin kaplamaları için
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                alt="Gri Mermer Banyo"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-8 left-6 right-6">
                  <div className="text-xs font-bold tracking-wider text-white/80 mb-2">GRİ MERMER</div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-3">Silver Cloud</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    Şık gri tonları, banyo ve duvar kaplamaları için
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                alt="Bej Mermer Merdiven"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-8 left-6 right-6">
                  <div className="text-xs font-bold tracking-wider text-white/80 mb-2">BEJ MERMER</div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-3">Crema Marfil</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    Sıcak bej tonları, geniş alan uygulamaları için
                  </p>
                </div>
              </div>
            </div>

            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/img-20251214-wa0083.jpg"
                alt="Siyah Beyaz Kombinasyon"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-8 left-6 right-6">
                  <div className="text-xs font-bold tracking-wider text-white/80 mb-2">KOMBİNASYON</div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-3">Siyah & Beyaz</h3>
                  <p className="text-white/90 text-sm leading-relaxed">Kontrast kombinasyonlar, özel tasarımlar için</p>
                </div>
              </div>
            </div>

            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                alt="Beyaz Mermer Detay"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-8 left-6 right-6">
                  <div className="text-xs font-bold tracking-wider text-white/80 mb-2">BEYAZ MERMER</div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-3">Statuario</h3>
                  <p className="text-white/90 text-sm leading-relaxed">Damarlı beyaz mermer, özel projeler için</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projeler" className="py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-accent/10 rounded-full text-sm font-semibold text-accent mb-6">
              PROJELERİMİZ
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">Tamamladığımız İşler</h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Mutfaktan banyoya, merdivenlerden mezar taşlarına kadar geniş yelpazede projelerimiz
            </p>
          </div>

          <div className="space-y-24">
            {/* Mutfaklar */}
            <div>
              <h3 className="text-3xl font-serif font-bold mb-8">Mutfak Tezgahları</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/img-20251214-wa0082.jpg"
                    alt="Beyaz Mermer Mutfak Tezgahı"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/img-20251214-wa0081.jpg"
                    alt="L Mutfak Beyaz Mermer"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/img-20251214-wa0080.jpg"
                    alt="U Mutfak Beyaz Mermer"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Modern Mutfak Kahverengi"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Geniş Mutfak Tezgahı"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Pencereli Mutfak Beyaz Mermer"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Merdivenler */}
            <div>
              <h3 className="text-3xl font-serif font-bold mb-8">Merdiven Kaplamaları</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="group relative aspect-[3/4] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/img-20251214-wa0078.jpg"
                    alt="Siyah Granit Merdiven"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/img-20251214-wa0083.jpg"
                    alt="Siyah Beyaz Merdiven Kombinasyon"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Bej Mermer Merdiven"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Bej Merdiven Yukarı Bakış"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Bej Merdiven Aşağı Bakış"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Zemin ve Merdiven"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Banyolar */}
            <div>
              <h3 className="text-3xl font-serif font-bold mb-8">Banyo Uygulamaları</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="group relative aspect-video overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="İkili Lavabo Gri Mermer"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-video overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Beyaz Mermer Mutfak Lavabo"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Mezar Taşları */}
            <div>
              <h3 className="text-3xl font-serif font-bold mb-8">Mezar Taşları</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Beyaz Siyah Mermer Mezar"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Beyaz Mermer Mezar Taşı"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Beyaz Mermer Mezar"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Modern Mezar Taşı"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl shadow-lg">
                  <Image
                    src="/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg"
                    alt="Doğa Manzaralı Mezar"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <div className="inline-block px-4 py-2 bg-accent/10 rounded-full text-sm font-semibold text-accent mb-6">
              HİZMET BÖLGELERİMİZ
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">Muğla'nın Her Yerindeyiz</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Fethiye ve çevre ilçelerde profesyonel hizmet
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {[
              "Seydikemer",
              "Fethiye",
              "Kalkan",
              "Kaş",
              "Elmalı",
              "Göcek",
              "Dalaman",
              "Ortaca",
              "Finike",
              "Kumluca",
            ].map((city) => (
              <div
                key={city}
                className="group bg-background rounded-2xl p-6 text-center border border-border hover:border-accent hover:shadow-xl transition-all duration-300"
              >
                <MapPin className="w-8 h-8 mx-auto mb-3 text-accent group-hover:scale-110 transition-transform" />
                <p className="font-semibold text-lg">{city}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="iletisim" className="py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-20">
              <div className="inline-block px-4 py-2 bg-accent/10 rounded-full text-sm font-semibold text-accent mb-6">
                İLETİŞİM
              </div>
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6 text-balance">
                Projeleriniz İçin Hemen Ulaşın
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Ücretsiz keşif ve teklif için bize ulaşın
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="text-center group">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center mx-auto mb-6 transition-colors">
                  <Phone className="w-10 h-10 text-accent" />
                </div>
                <h3 className="font-bold text-xl mb-3">Telefon</h3>
                <a
                  href="tel:+905379727648"
                  className="text-lg text-muted-foreground hover:text-accent transition-colors font-medium"
                >
                  +90 537 972 76 48
                </a>
                <p className="text-sm text-muted-foreground mt-2">Ali Yüksel</p>
              </div>

              <div className="text-center group">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center mx-auto mb-6 transition-colors">
                  <MapPin className="w-10 h-10 text-accent" />
                </div>
                <h3 className="font-bold text-xl mb-3">Adres</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Güneşli Mah. Okul Sok. No:1
                  <br />
                  Seydikemer / Muğla
                </p>
              </div>

              <div className="text-center group">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center mx-auto mb-6 transition-colors">
                  <Mail className="w-10 h-10 text-accent" />
                </div>
                <h3 className="font-bold text-xl mb-3">Çalışma Saatleri</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Pazartesi - Cumartesi
                  <br />
                  08:00 - 19:00
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-accent/5 to-accent/10 rounded-3xl p-12 text-center border border-accent/20">
              <h3 className="text-3xl font-serif font-bold mb-4">Ücretsiz Keşif ve Teklif</h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Projeleriniz için ücretsiz keşif yapıyor, detaylı fiyat teklifi sunuyoruz. Hayalinizdeki mekanlar için
                hemen arayın!
              </p>
              <a href="tel:+905379727648">
                <Button size="lg" className="text-lg px-10 py-7 shadow-xl hover:shadow-2xl transition-all">
                  <Phone className="w-5 h-5 mr-2" />
                  Hemen Arayın
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <div className="text-2xl font-serif font-bold">Kıvılcım</div>
                  <div className="text-xs text-background/70 tracking-wide">MERMER & GRANİT</div>
                </div>
              </div>
              <p className="text-background/70 leading-relaxed">
                30 yıllık deneyimimizle Fethiye ve çevresinde mermer-granit sektöründe güvenin adresi
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Hızlı Linkler</h4>
              <ul className="space-y-3">
                <li>
                  <Link href="/#hizmetler" className="text-background/70 hover:text-accent transition-colors">
                    Hizmetlerimiz
                  </Link>
                </li>
                <li>
                  <Link href="/#koleksiyonlar" className="text-background/70 hover:text-accent transition-colors">
                    Koleksiyonlar
                  </Link>
                </li>
                <li>
                  <Link href="/#projeler" className="text-background/70 hover:text-accent transition-colors">
                    Projelerimiz
                  </Link>
                </li>
                <li>
                  <Link href="/#iletisim" className="text-background/70 hover:text-accent transition-colors">
                    İletişim
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">İletişim Bilgileri</h4>
              <ul className="space-y-3 text-background/70">
                <li className="flex items-start gap-2">
                  <Phone className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <a href="tel:+905379727648" className="hover:text-accent transition-colors">
                    +90 537 972 76 48
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <span>Güneşli Mah. Okul Sok. No:1, Seydikemer / Muğla</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 text-center text-background/60 text-sm">
            <p>&copy; 2025 Kıvılcım Mermer & Granit. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
