"use client";

import { Pricing } from "@/components/blocks/pricing";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const billingPlans = [
  {
    name: "BAŞLANGIÇ",
    price: "0",
    yearlyPrice: "0",
    period: "aylık",
    features: [
      "10 AI sorgu/gün",
      "Temel AI modelleri",
      "1 proje",
      "Email destek",
      "Temel şablonlar"
    ],
    description: "AI ile tanışmak için mükemmel",
    buttonText: "Ücretsiz Başla",
    href: "/register",
    isPopular: false,
  },
  {
    name: "PROFESYONEL",
    price: "99",
    yearlyPrice: "79",
    period: "aylık",
    features: [
      "Sınırsız AI sorgu",
      "Gelişmiş AI modelleri",
      "10 proje",
      "Öncelikli destek",
      "Premium şablonlar",
      "API erişimi",
      "Özel entegrasyonlar",
      "Takım işbirliği"
    ],
    description: "Büyüyen ekipler ve işletmeler için ideal",
    buttonText: "Başla",
    href: "/register",
    isPopular: true,
  },
  {
    name: "ENTERPRISE",
    price: "299",
    yearlyPrice: "239",
    period: "aylık",
    features: [
      "Profesyonel'deki her şey",
      "Özel çözümler",
      "Özel hesap yöneticisi",
      "1 saat destek yanıt süresi",
      "SSO Kimlik Doğrulama",
      "Gelişmiş güvenlik",
      "Özel sözleşmeler",
      "SLA anlaşması",
      "Özel AI eğitimi"
    ],
    description: "Özel ihtiyaçları olan büyük organizasyonlar için",
    buttonText: "Satış Ekibiyle İletişim",
    href: "/contact",
    isPopular: false,
  },
];

function BillingPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative">
      {/* Geri Dön Butonu */}
      <Link 
        href="/"
        className="absolute top-6 left-6 z-20 flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
      >
        <ArrowLeft className="w-6 h-6" />
      </Link>

      <div className="w-full max-w-7xl mx-auto px-4">
        <Pricing 
          plans={billingPlans}
          title="Basit, Şeffaf Fiyatlandırma"
          description="Size uygun planı seçin\nTüm planlar platformumuza erişim, AI araçları ve özel destek içerir."
        />
      </div>
    </div>
  );
}

export default BillingPage; 