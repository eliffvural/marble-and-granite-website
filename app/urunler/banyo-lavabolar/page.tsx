import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "Banyo ve Lavabo Uygulamaları - Kıvılcım Mermer Granit | Fethiye",
  description:
    "Mermer banyo tezgahı, çift lavabo, duvar kaplaması ve özel tasarım banyo uygulamaları. Lüks mermer banyo çözümleri.",
  keywords: "mermer banyo, lavabo, çift lavabo, banyo tezgahı, mermer duvar kaplaması, Fethiye banyo",
}

export default function BanyoLavabolarPage() {
  const bathrooms = [
    {
      name: "Çift Lavabo Uygulamaları",
      description: "Gri ve beyaz mermer ile modern çift lavabo tasarımları. Geniş aile banyoları için ideal.",
      features: ["Geniş tezgah alanı", "Su geçirmez", "Özel ölçü kesim"],
      image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    },
    {
      name: "Duvar Kaplamaları",
      description: "Banyo duvarları için mermer ve granit kaplama. Leke ve nem geçirmez özellik.",
      features: ["Kolay temizlenir", "Nem geçirmez", "Uzun ömürlü"],
      image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    },
    {
      name: "Özel Tasarım Lavabolar",
      description: "Tek parça mermer lavabo tasarımları. Her banyoya özel çözümler.",
      features: ["Benzersiz tasarım", "Hijyenik yüzey", "Modern görünüm"],
      image: "/images/img-20251214-wa0082.jpg",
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
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Banyo ve Lavabo Uygulamaları</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Lüks mermer banyo tasarımları. Çift lavabolar, duvar kaplamaları ve özel tasarım banyo çözümleri ile
            banyonuza değer katın.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {bathrooms.map((bathroom, index) => (
            <div
              key={index}
              className="group bg-background rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={bathroom.image || "/placeholder.svg"}
                  alt={bathroom.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold mb-4">{bathroom.name}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{bathroom.description}</p>
                <ul className="space-y-3 mb-6">
                  {bathroom.features.map((feature, idx) => (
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
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Banyonuza Lüks Dokunuş</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Özel ölçü ve tasarım ile hayalinizdeki banyoyu oluşturalım. Ücretsiz keşif için hemen arayın.
          </p>
          <Link
            href="/#iletisim"
            className="inline-flex items-center gap-2 bg-white text-accent px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            Ücretsiz Keşif
          </Link>
        </div>
      </div>
    </main>
  )
}
