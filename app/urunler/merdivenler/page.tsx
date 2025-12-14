import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "Merdiven Kaplamaları - Mermer & Granit | Kıvılcım Fethiye",
  description:
    "İç ve dış mekan merdiven kaplamaları. Siyah granit, beyaz mermer ve bej mermer merdiven basamakları. Kayma önleyici yüzey.",
  keywords: "merdiven, granit merdiven, mermer merdiven, merdiven kaplaması, Fethiye merdiven",
}

export default function MerdivenlerPage() {
  const stairs = [
    {
      name: "Siyah Granit Merdivenler",
      description: "Nero Assoluto granit ile modern ve şık merdiven kaplamaları. Çizilmeye karşı son derece dayanıklı.",
      features: ["Kayma önleyici", "Çok dayanıklı", "Kolay temizlenir"],
      image: "/images/img-20251214-wa0078.jpg",
    },
    {
      name: "Beyaz Mermer Merdivenler",
      description: "Klasik beyaz mermer basamaklar. İç mekan merdivenler için zarif çözüm.",
      features: ["Şık görünüm", "Aydınlık mekanlar", "Geniş alan uygulamaları"],
      image: "/images/img-20251214-wa0083.jpg",
    },
    {
      name: "Bej Mermer Merdivenler",
      description: "Sıcak bej tonları ile rahatlatıcı merdiven tasarımları. Ev ve işyerleri için ideal.",
      features: ["Sıcak tonlar", "Dayanıklı yapı", "Profesyonel montaj"],
      image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="bg-gradient-to-br from-accent/5 via-background to-accent/5 py-24">
        <div className="container mx-auto px-4">
          <Link
            href="/#hizmetler"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfaya Dön</span>
          </Link>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Merdiven Kaplamaları</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Güvenli ve estetik merdiven çözümleri. Granit ve mermer merdiven basamakları ile mekanlarınıza değer katın.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {stairs.map((stair, index) => (
            <div
              key={index}
              className="group bg-background rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={stair.image || "/placeholder.svg"}
                  alt={stair.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold mb-4">{stair.name}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{stair.description}</p>
                <ul className="space-y-3 mb-6">
                  {stair.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#iletisim"
                  className="inline-flex items-center gap-2 bg-accent text-white px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Fiyat Teklifi Al
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-accent via-accent/90 to-accent text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Güvenli ve Şık Merdivenler</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Kayma önleyici yüzey ve profesyonel montaj ile güvenli merdiven kaplamaları. Hemen keşif için arayın.
          </p>
          <Link
            href="/#iletisim"
            className="inline-flex items-center gap-2 bg-white text-accent px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            Hemen Arayın
          </Link>
        </div>
      </div>
    </main>
  )
}
