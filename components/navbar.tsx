"use client"

import { useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:shadow-xl transition-shadow">
              K
            </div>
            <div>
              <div className="font-serif font-bold text-xl leading-tight">Kıvılcım</div>
              <div className="text-xs text-muted-foreground">Mermer & Granit</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="px-4 py-2 text-sm font-medium hover:text-accent transition-colors rounded-lg hover:bg-accent/5"
            >
              Ana Sayfa
            </Link>

            <div className="relative group">
              <button className="px-4 py-2 text-sm font-medium hover:text-accent transition-colors rounded-lg hover:bg-accent/5 flex items-center gap-1">
                Ürünler
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-1 w-56 bg-background border border-border rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <Link
                  href="/urunler/mermerler"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors first:rounded-t-lg"
                >
                  Mermerler
                </Link>
                <Link
                  href="/urunler/granitler"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Granitler
                </Link>
                <Link
                  href="/urunler/mutfak-tezgahlari"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Mutfak Tezgahları
                </Link>
                <Link
                  href="/urunler/banyo-lavabolar"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Banyo & Lavabolar
                </Link>
                <Link
                  href="/urunler/merdivenler"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Merdivenler
                </Link>
                <Link
                  href="/urunler/mezar-yapimi"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors last:rounded-b-lg"
                >
                  Mezar Yapımı
                </Link>
              </div>
            </div>

            <Link
              href="/#hizmetler"
              className="px-4 py-2 text-sm font-medium hover:text-accent transition-colors rounded-lg hover:bg-accent/5"
            >
              Hizmetler
            </Link>
            <Link
              href="/#projeler"
              className="px-4 py-2 text-sm font-medium hover:text-accent transition-colors rounded-lg hover:bg-accent/5"
            >
              Projeler
            </Link>

            <div className="relative group">
              <button className="px-4 py-2 text-sm font-medium hover:text-accent transition-colors rounded-lg hover:bg-accent/5 flex items-center gap-1">
                Bölgeler
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-1 w-56 bg-background border border-border rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 max-h-[400px] overflow-y-auto">
                <Link
                  href="/seydikemer"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors first:rounded-t-lg font-semibold"
                >
                  Seydikemer (Merkez)
                </Link>
                <Link
                  href="/fethiye"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Fethiye
                </Link>
                <Link
                  href="/kalkan"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Kalkan
                </Link>
                <Link
                  href="/kas"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Kaş
                </Link>
                <Link
                  href="/gocek"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Göcek
                </Link>
                <Link
                  href="/dalaman"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Dalaman
                </Link>
                <Link
                  href="/ortaca"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Ortaca
                </Link>
                <Link
                  href="/elmali"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Elmalı
                </Link>
                <Link
                  href="/finike"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors"
                >
                  Finike
                </Link>
                <Link
                  href="/kumluca"
                  className="block px-4 py-3 text-sm hover:bg-accent/5 hover:text-accent transition-colors last:rounded-b-lg"
                >
                  Kumluca
                </Link>
              </div>
            </div>

            <Link
              href="/#iletisim"
              className="ml-4 px-6 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors"
            >
              İletişim
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-accent/5 transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="px-4 py-2 text-sm font-medium hover:bg-accent/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Ana Sayfa
              </Link>
              <div className="px-4 py-2 text-sm font-medium text-muted-foreground">Ürünler</div>
              <Link
                href="/urunler/mermerler"
                className="pl-8 pr-4 py-2 text-sm hover:bg-accent/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Mermerler
              </Link>
              <Link
                href="/urunler/granitler"
                className="pl-8 pr-4 py-2 text-sm hover:bg-accent/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Granitler
              </Link>
              <Link
                href="/urunler/mutfak-tezgahlari"
                className="pl-8 pr-4 py-2 text-sm hover:bg-accent/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Mutfak Tezgahları
              </Link>
              <Link
                href="/urunler/banyo-lavabolar"
                className="pl-8 pr-4 py-2 text-sm hover:bg-accent/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Banyo & Lavabolar
              </Link>
              <Link
                href="/urunler/merdivenler"
                className="pl-8 pr-4 py-2 text-sm hover:bg-accent/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Merdivenler
              </Link>
              <Link
                href="/urunler/mezar-yapimi"
                className="pl-8 pr-4 py-2 text-sm hover:bg-accent/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Mezar Yapımı
              </Link>
              <Link
                href="/#hizmetler"
                className="px-4 py-2 text-sm font-medium hover:bg-accent/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Hizmetler
              </Link>
              <Link
                href="/#projeler"
                className="px-4 py-2 text-sm font-medium hover:bg-accent/5 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Projeler
              </Link>
              <Link
                href="/#iletisim"
                className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                İletişim
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
