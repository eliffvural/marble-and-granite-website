import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "Mezar Taşı Yapımı - Özel Tasarım | Kıvılcım Mermer Granit Fethiye",
  description:
    "Özel tasarım mezar taşları ve anıt yapımı. Beyaz mermer, siyah granit ve özel kombinasyonlar. Kaliteli işçilik ve uzun ömür.",
  keywords: "mezar taşı, anıt, mezar yapımı, beyaz mermer mezar, siyah granit mezar, Fethiye mezar taşı",
}

export default function MezarYapimiPage() {
  const memorials = [
    {
      name: "Beyaz Mermer Mezar Taşları",
      description: "Klasik beyaz mermer ile özel tasarım mezar taşları. Detaylı işçilik ve kaliteli malzeme.",
      features: ["Özel yazı ve desen", "Dayanıklı malzeme", "Uzun ömürlü"],
      image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    },
    {
      name: "Siyah-Beyaz Kombinasyon",
      description: "Modern siyah granit ve beyaz mermer kombinasyonu. Şık ve prestijli görünüm.",
      features: ["Modern tasarım", "Kontrast renk", "Özel detaylar"],
      image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    },
    {
      name: "Özel Anıt Yapımı",
      description: "Özel tasarım anıtlar ve mezar taşları. Her detay özenle işlenir.",
      features: ["Özel tasarım", "El işçiliği", "Kaliteli malzeme"],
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
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Mezar Taşı Yapımı</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Özel tasarım mezar taşları ve anıt yapımı. Sevdiklerinizin hatırasına layık kaliteli ve özenli işçilik.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {memorials.map((memorial, index) => (
            <div
              key={index}
              className="group bg-background rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={memorial.image || "/placeholder.svg"}
                  alt={memorial.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold mb-4">{memorial.name}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{memorial.description}</p>
                <ul className="space-y-3 mb-6">
                  {memorial.features.map((feature, idx) => (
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
                  Bilgi Al
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-accent via-accent/90 to-accent text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Özenli İşçilik ve Kaliteli Malzeme</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            30 yıllık tecrübemizle mezar taşı ve anıt yapımında profesyonel hizmet. Detaylı bilgi için arayın.
          </p>
          <Link
            href="/#iletisim"
            className="inline-flex items-center gap-2 bg-white text-accent px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            İletişime Geç
          </Link>
        </div>
      </div>
    </main>
  )
}
