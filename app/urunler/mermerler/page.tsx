import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "Mermer Çeşitleri - Kıvılcım Mermer Granit | Fethiye",
  description:
    "Beyaz mermer, gri mermer, bej mermer ve tüm mermer çeşitleri. Mutfak tezgahı, banyo, zemin ve duvar uygulamaları için premium mermerler.",
  keywords: "mermer, beyaz mermer, gri mermer, bej mermer, Carrara, Calacatta, mermer çeşitleri, Fethiye mermer",
}

export default function MermerlerPage() {
  const marbles = [
    {
      name: "Beyaz Carrara",
      category: "Beyaz Mermer",
      description: "İtalyan Carrara mermeri, mutfak tezgahları için ideal. Zarif beyaz renk ve ince gri damarlar.",
      features: ["Klasik ve zarif görünüm", "Mutfak tezgahları için ideal", "Kolay temizlenebilir"],
      image: "/images/img-20251214-wa0082.jpg",
    },
    {
      name: "Gri Silver Cloud",
      category: "Gri Mermer",
      description: "Modern ve şık gri tonları. Banyo ve duvar kaplamaları için mükemmel seçim.",
      features: ["Modern tasarımlara uygun", "Leke tutmaz özellik", "Su geçirmez"],
      image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    },
    {
      name: "Bej Crema Marfil",
      category: "Bej Mermer",
      description: "Sıcak bej tonları ile rahatlatıcı bir atmosfer. Zemin kaplamaları için popüler tercih.",
      features: ["Sıcak ve davetkar görünüm", "Geniş alan uygulamaları", "Dayanıklı yapı"],
      image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    },
    {
      name: "Beyaz Statuario",
      category: "Beyaz Mermer",
      description: "Lüks damarlı beyaz mermer. Özel projeler ve prestijli mekanlar için.",
      features: ["Prestijli görünüm", "Benzersiz damar desenleri", "Yüksek kalite"],
      image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-br from-accent/5 via-background to-accent/5 py-24">
        <div className="container mx-auto px-4">
          <Link
            href="/#koleksiyonlar"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfaya Dön</span>
          </Link>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Mermer Çeşitlerimiz</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Dünya standartlarında doğal mermerler ile mekanlarınıza zarafet katın. Mutfak, banyo, zemin ve duvar
            uygulamaları için geniş ürün yelpazesi.
          </p>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 gap-12">
          {marbles.map((marble, index) => (
            <div
              key={index}
              className="group bg-background rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={marble.image || "/placeholder.svg"}
                  alt={marble.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-accent/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {marble.category}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif font-bold mb-4">{marble.name}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{marble.description}</p>
                <ul className="space-y-3 mb-6">
                  {marble.features.map((feature, idx) => (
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

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-accent via-accent/90 to-accent text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Mekanınız İçin Doğru Mermeri Seçin</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            30 yıllık tecrübemizle size en uygun mermer seçiminde profesyonel destek sağlıyoruz
          </p>
          <Link
            href="/#iletisim"
            className="inline-flex items-center gap-2 bg-white text-accent px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            Ücretsiz Danışmanlık
          </Link>
        </div>
      </div>
    </main>
  )
}
