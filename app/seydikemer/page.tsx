import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, MapPin, Phone, Home } from "lucide-react"

export const metadata = {
  title: "Seydikemer Mermer Granit - Kıvılcım Mermer | Mutfak & Banyo",
  description:
    "Seydikemer'de mermer ve granit. Mutfak tezgahı, banyo, merdiven ve zemin uygulamaları. Ana merkez Seydikemer'de.",
  keywords: "Seydikemer mermer, Seydikemer granit, Seydikemer mutfak tezgahı, mermer Seydikemer",
}

export default function SeydiemerPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-accent/5 via-background to-accent/5 py-24">
        <div className="container mx-auto px-4">
          <Link
            href="/#bolgeler"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Hizmet Bölgelerine Dön</span>
          </Link>
          <div className="flex items-center gap-3 mb-6">
            <Home className="w-8 h-8 text-accent" />
            <h1 className="text-5xl md:text-7xl font-serif font-bold">Seydikemer</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed mb-4">
            Ana merkezimiz Seydikemer Güneşli Mahallesi\'nde. Bölgede en hızlı ve kaliteli hizmet için bize ulaşın.
          </p>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-5 h-5 text-accent" />
            <span>Muğla, Seydikemer, Güneşli Mah. Okul Sok. No:1</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
            <Image src="/images/img-20251214-wa0082.jpg" alt="Seydikemer Mermer İşleri" fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-4xl font-serif font-bold mb-6">Seydikemer Ana Merkez</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Kıvılcım Mermer Granit ana merkezi Seydikemer\'de bulunmaktadır. 30 yıllık bölgesel tecrübemizle tüm
              mermer ve granit ihtiyaçlarınız için yanınızdayız.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-lg border border-accent/20">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="font-semibold">Yerel işletme - Hızlı servis</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-lg border border-accent/20">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="font-semibold">30 yıllık bölgesel deneyim</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-lg border border-accent/20">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="font-semibold">Ücretsiz keşif ve ölçüm</span>
              </div>
              <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-lg border border-accent/20">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span className="font-semibold">10 yıl garanti</span>
              </div>
            </div>
            <Link
              href="/#iletisim"
              className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              <Phone className="w-5 h-5" />
              İletişime Geç
            </Link>
          </div>
        </div>

        <div className="bg-gradient-to-br from-accent/10 to-transparent rounded-2xl p-12 border border-accent/20">
          <h3 className="text-2xl font-serif font-bold mb-4 text-center">İletişim Bilgileri</h3>
          <div className="max-w-xl mx-auto space-y-4">
            <div className="flex items-center gap-4 justify-center">
              <Phone className="w-6 h-6 text-accent" />
              <a href="tel:+905379727648" className="text-2xl font-bold hover:text-accent transition-colors">
                +90 537 972 76 48
              </a>
            </div>
            <div className="flex items-start gap-4 justify-center text-center">
              <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div>
                <p className="font-semibold">Ali Yüksel</p>
                <p className="text-muted-foreground">Güneşli Mah. Okul Sok. No:1</p>
                <p className="text-muted-foreground">Seydikemer, Muğla</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
