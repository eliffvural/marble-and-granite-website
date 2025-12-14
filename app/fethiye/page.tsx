import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Phone, MapPin, CheckCircle2, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Fethiye Mermer Granit | Kıvılcım Mermer - Mutfak Tezgahı, Banyo, Merdiven",
  description:
    "Fethiye bölgesinde mermer ve granit işleri. Mutfak tezgahı, banyo lavabo, merdiven kaplama ve zemin döşeme hizmetleri. Ücretsiz keşif ve fiyat teklifi.",
  keywords: "Fethiye mermer, Fethiye granit, Fethiye mutfak tezgahı, Fethiye banyo mermer, Fethiye merdiven kaplama",
}

export default function FethiyePage() {
  return (
    <>
      <Navbar />

      <section className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
        <Image
          src="/images/img-20251214-wa0082.jpg"
          alt="Fethiye Mermer Granit"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium border border-white/20 mb-6">
              Fethiye Bölgesi
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-balance">
              Fethiye Mermer & Granit Hizmetleri
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Fethiye ve çevresinde profesyonel mermer granit işleri. Kaliteli işçilik, uygun fiyat.
            </p>
            <Button size="lg" asChild className="text-base px-8 py-6">
              <a href="tel:+905379727648">
                <Phone className="w-5 h-5 mr-2" />
                Hemen Arayın
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Fethiye'de Sunduğumuz Hizmetler</h2>
            <p className="text-lg text-muted-foreground">
              Fethiye merkez ve tüm mahallelerinde hizmet veriyoruz. Ücretsiz keşif, detaylı fiyat teklifi.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-muted rounded-2xl p-8 border border-border hover:border-accent/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Mutfak Tezgahları</h3>
              <p className="text-muted-foreground mb-4">
                Granit ve mermer mutfak tezgahları. Özel ölçü kesim, profesyonel montaj.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-accent" />
                  Özel tasarım
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-accent" />
                  Hızlı montaj
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-accent" />
                  Garanti
                </li>
              </ul>
            </div>

            <div className="bg-muted rounded-2xl p-8 border border-border hover:border-accent/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Banyo Uygulamaları</h3>
              <p className="text-muted-foreground mb-4">
                Mermer lavabo tezgahları, duvar ve zemin kaplamaları. Su geçirmez uygulama.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-accent" />
                  Çift lavabo seçenekleri
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-accent" />
                  Duvar kaplama
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-accent" />
                  Zemin döşeme
                </li>
              </ul>
            </div>

            <div className="bg-muted rounded-2xl p-8 border border-border hover:border-accent/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Merdiven Kaplama</h3>
              <p className="text-muted-foreground mb-4">
                İç ve dış mekan merdiven kaplamaları. Granit basamaklar, kayma önleyici yüzey.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-accent" />
                  Güvenli yüzey
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-accent" />
                  Dayanıklı malzeme
                </li>
                <li className="flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-accent" />
                  Uzun ömürlü
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-accent/5 rounded-2xl p-8 md:p-12 border border-accent/20">
            <h3 className="text-3xl font-serif font-bold mb-6 text-center">Fethiye'de Hizmet Verdiğimiz Mahalleler</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h4 className="font-semibold mb-3">Merkez Mahalleler</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Taşyaka</li>
                  <li>Karaçulha</li>
                  <li>Foça</li>
                  <li>Babataşı</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Çalış & Karagözler</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Çalış</li>
                  <li>Karagözler</li>
                  <li>Yanıklar</li>
                  <li>Ölüdeniz</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Diğer Bölgeler</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Hisarönü</li>
                  <li>Ovacık</li>
                  <li>Kayaköy</li>
                  <li>Günlüklü</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-background rounded-2xl p-8 md:p-12 shadow-xl border border-border">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-center">
              Fethiye'de Ücretsiz Keşif ve Teklif
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-8">
              Fethiye'nin her bölgesinde ücretsiz keşif yapıyoruz. Detaylı fiyat teklifi için hemen iletişime geçin.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Telefon</div>
                  <a href="tel:+905379727648" className="text-lg font-semibold hover:text-accent transition-colors">
                    +90 537 972 76 48
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Adres</div>
                  <div className="text-lg font-semibold">Güneşli Mah. Okul Sok. No:1, Seydikemer/Muğla</div>
                </div>
              </div>
              <div className="pt-6">
                <Button size="lg" className="w-full" asChild>
                  <Link href="/#iletisim">Teklif Formu Doldur</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-background border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Kıvılcım Mermer & Granit. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </>
  )
}
