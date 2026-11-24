import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingQuickMenu } from "@/components/floating-quick-menu";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  // 800(extrabold)을 빼먹으면 브라우저가 700을 가짜로 두껍게 합성해서
  // 특히 한글에서 뭉개져 보입니다. 실제 800 굵기 폰트 파일을 로드합니다.
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
});

const SITE_URL = "https://siseonitda.co.kr";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "시선을잇다 | 찾아가는 장애인식개선교육 체험센터",
    template: "%s | 시선을잇다",
  },
  description:
    "유치원, 초등학교, 중학교로 찾아가는 장애인식개선 체험교육 전문기관 시선을잇다입니다.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "시선을잇다 | 장애인식개선교육 체험센터",
    description: "전문 체험장비를 활용한 연령별 맞춤형 장애인식개선 체험교육",
    siteName: "시선을잇다",
    url: SITE_URL,
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "시선을잇다 장애인식개선 체험교육 현장",
      },
    ],
  },
  verification: {
    google: "kHTtRI8cbF7zSZRq_bnhaP8yMW5xP-MCU6uGF_tOktk",
    other: {
      "naver-site-verification": "e82552e57b5213a6b559a2852513582a2c842fa0",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* 자바스크립트가 꺼져 있으면 Reveal 애니메이션 클래스가 절대 안 붙으므로,
            콘텐츠가 숨겨진 채로 남지 않도록 강제로 보이게 처리 */}
        <noscript>
          <style>{".reveal{opacity:1 !important;transform:none !important;}"}</style>
        </noscript>
        <SiteHeader />
        {/* 고정(fixed) 헤더가 콘텐츠를 가리지 않도록, 헤더 실제 높이(96px)만큼
            본문을 아래로 밀어줍니다. lg 이상은 헤더가 히어로 사진 위에
            투명하게 겹치는 연출이 있어 그대로 둡니다. */}
        <main id="main-content" className="flex-1 pt-24 lg:pt-0">
          {children}
        </main>
        <SiteFooter />
        <FloatingQuickMenu />
      </body>
    </html>
  );
}
