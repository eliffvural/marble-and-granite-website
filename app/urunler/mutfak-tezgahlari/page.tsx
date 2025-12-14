import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react"
import { Navbar } from "@/components/navbar"

export const metadata = {
  title: "Mutfak Tezgahları - Mermer & Granit | Kıvılcım Fethiye",
  description:
    "Özel ölçü mermer ve granit mutfak tezgahları. Beyaz mermer, granit ve özel tasarım mutfak tezgahı uygulamaları.",
  keywords: "mutfak tezgahı, mermer tezgah, granit tezgah, beyaz mermer mutfak, Fethiye mutfak tezgahı",
}

export default function MutfakTezgahlariPage() {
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
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Mutfak Tezgahları</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Premium mermer ve granit mutfak tezgahları. Özel ölçü, özel kesim ve profesyonel montaj hizmeti.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div>
            <h2 className="text-4xl font-serif font-bold mb-6">Neden Mermer veya Granit Tezgah?</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Dayanıklılık</h3>
                  <p className="text-muted-foreground">
                    Yıllarca kullanım için ideal, çizilmeye ve darbelere karşı dirençli.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Hijyen</h3>
                  <p className="text-muted-foreground">Su ve leke geçirmez yüzey, kolay temizlenebilir.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Estetik</h3>
                  <p className="text-muted-foreground">Doğal taş dokusu ile mutfağınıza lüks ve zarif bir görünüm.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-2">Özel Ölçü</h3>
                  <p className="text-muted-foreground">Mutfağınıza özel kesim ve montaj, her detay mükemmel.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/img-20251214-wa0082.jpg"
              alt="Beyaz Mermer Mutfak Tezgahı"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <h2 className="text-4xl font-serif font-bold mb-12 text-center">Projelerimizden Örnekler</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "/images/img-20251214-wa0082.jpg",
            "/images/img-20251214-wa0081.jpg",
            "/images/img-20251214-wa0080.jpg",
            "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
            "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
            "/images/whatsapp-20g-c3-b6rsel-202025-12-14-20saat-2017.jpg",
          ].map((img, idx) => (
            <div key={idx} className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
              <Image
                src={img || "/placeholder.svg"}
                alt={`Mutfak Tezgahı ${idx + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-accent via-accent/90 to-accent text-white py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Hayalinizdeki Mutfak İçin</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Ücretsiz keşif ve ölçüm hizmeti. Size özel tasarım ve fiyat teklifi için hemen arayın.
          </p>
          <Link
            href="/#iletisim"
            className="inline-flex items-center gap-2 bg-white text-accent px-8 py-4 rounded-lg font-semibold hover:bg-white/90 transition-colors"
          >
            <Phone className="w-5 h-5" />
            +90 537 972 76 48
          </Link>
        </div>
      </div>
    </main>
  )
}
