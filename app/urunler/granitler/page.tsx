import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "Granit Çeşitleri - Kıvılcım Mermer Granit | Fethiye",
  description:
    "Siyah granit, gri granit ve tüm granit çeşitleri. Merdiven, zemin, mutfak tezgahı uygulamaları için dayanıklı granitler.",
  keywords: "granit, siyah granit, gri granit, Nero Assoluto, granit çeşitleri, Fethiye granit, merdiven granit",
}

export default function GranitlerPage() {
  const granites = [
    {
      name: "Nero Assoluto",
      category: "Siyah Granit",
      description: "Klasik siyah granit, merdiven ve zemin kaplamaları için ideal. Yüksek dayanıklılık ve şık görünüm.",
      features: ["Çok dayanıklı yapı", "Çizilmeye karşı dirençli", "Kolay bakım"],
      image: "/images/img-20251214-wa0078.jpg",
    },
    {
      name: "Gri Steel Grey",
      category: "Gri Granit",
      description: "Modern gri tonları. Mutfak tezgahları ve zemin uygulamaları için tercih edilir.",
      features: ["Modern ve zarif", "Leke tutmaz yüzey", "Isıya dayanıklı"],
      image: "/images/img-20251214-wa0083.jpg",
    },
    {
      name: "Kashmir White",
      category: "Beyaz Granit",
      description: "Beyaz zemin üzerine siyah ve gri benekler. Mutfak ve banyo için popüler.",
      features: ["Klasik görünüm", "Kolay temizlenir", "Uzun ömürlü"],
      image: "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="bg-gradient-to-br from-accent/5 via-background to-accent/5 py-24">
        <div className="container mx-auto px-4">
          <Link
            href="/#koleksiyonlar"
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfaya Dön</span>
          </Link>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Granit Çeşitlerimiz</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Yüksek dayanıklılık ve estetik görünüm. Merdiven, mutfak, banyo ve zemin uygulamaları için profesyonel
            granit çözümleri.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 gap-12">
          {granites.map((granite, index) => (
            <div
              key={index}
              className="group bg-background rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={granite.image || "/placeholder.svg"}
                  alt={granite.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-accent/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {granite.category}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl font-serif font-bold mb-4">{granite.name}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{granite.description}</p>
                <ul className="space-y-3 mb-6">
                  {granite.features.map((feature, idx) => (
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
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Dayanıklı ve Estetik Granit Çözümleri</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Granitler uzun ömürlü, çizilmeye dayanıklı ve bakımı kolaydır. Projeniz için doğru graniti seçmek için bize
            ulaşın.
          </p>
          <Link
            href="/#iletisim"
            className="inline-flex items-center gap-2 bg-white text-accent px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            Hemen İletişime Geç
          </Link>
        </div>
      </div>
    </main>
  )
}
