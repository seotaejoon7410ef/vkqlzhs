import type { Metadata } from "next";
import { MessageSquare, Phone } from "lucide-react";
import { Container } from "@/components/container";
import { Kicker } from "@/components/kicker";
import { Reveal } from "@/components/reveal";
import { PreschoolFormatToggle } from "@/components/preschool-format-toggle";

export const metadata: Metadata = {
  title: "유치원 체험",
  description:
    "유치원으로 찾아가는 장애공감 체험. 강당형·교실형 두 가지 방식으로 50분 동안 몸으로 체험하며 친구를 이해하는 마음을 배웁니다.",
  alternates: {
    canonical: "/preschool",
  },
};

// 가격은 "교육비는 형태와 횟수에 따라 달라지니 문의 주세요"로만 안내하고,
// 구체적인 금액은 어디에도 적지 않습니다.
const COMPARE_ROWS = [
  { label: "장소", hall: "강당", classroom: "교실" },
  { label: "체험 구성", hall: "4개 체험존 순환", classroom: "시각·지체 2개 체험존 순환" },
  { label: "1회 인원", hall: "최대 4학급, 80명", classroom: "최대 2학급, 40명" },
  { label: "학급당 인원", hall: "최대 20명", classroom: "최대 20명" },
];

const GUIDE_ITEMS = [
  "1회 50분 진행됩니다",
  "체험 장비는 센터에서 모두 준비하며, 유치원은 콘센트만 준비해 주시면 됩니다",
  "강당 또는 교실에서만 진행 가능합니다 (필로티·야외 불가)",
  "교육비는 형태와 횟수에 따라 달라지니, 문의 주시면 맞춤 견적을 보내 드립니다",
];

export default function PreschoolPage() {
  return (
    <>
      {/* 1. 상단 공통 소개 — 사진 없는 다른 페이지(FAQ 등)와 통일된 밝은 헤더 */}
      <section className="bg-[var(--color-surface-alt)] pt-16 pb-16 sm:pt-20 sm:pb-20 lg:pt-32">
        <Container className="max-w-[760px] text-center">
          <Reveal>
            <Kicker large>유치원 체험</Kicker>
            <h1 className="text-balance mt-5 text-4xl font-black leading-tight text-[var(--color-text)] sm:text-5xl">
              유치원 장애공감 체험
            </h1>
            <p className="mx-auto mt-5 max-w-[36em] text-lg leading-relaxed text-[var(--color-text-muted)] sm:text-xl">
              장애인은 우리와 다른 사람이 아니라, 다른 방법으로 살아가는
              사람이에요. 50분 동안 몸으로 체험하며 친구를 이해하는
              마음을 배웁니다.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 2. 체험 형태 선택 — 강당형/교실형 탭. 선택에 따라 설명·사진자리가 바뀝니다 */}
      <section className="bg-[var(--color-surface)] py-16 sm:py-20">
        <Container className="max-w-[900px]">
          <div className="text-center">
            <Reveal>
              <Kicker>FORMAT</Kicker>
              <h2 className="mt-3 text-2xl font-black text-[var(--color-text)] sm:text-3xl">
                체험 형태를 골라 보세요
              </h2>
            </Reveal>
          </div>
          <div className="mt-8">
            <PreschoolFormatToggle />
          </div>
        </Container>
      </section>

      {/* 3. 비교표 — 가격 없이 장소·구성·인원만 비교. sm 미만은 표 대신 카드 2개 */}
      <section className="bg-[var(--color-surface-alt)] py-16 sm:py-20">
        <Container className="max-w-[900px]">
          <Reveal>
            <Kicker>COMPARE</Kicker>
            <h2 className="mt-3 text-2xl font-black text-[var(--color-text)] sm:text-3xl">
              강당형 · 교실형 한눈에 비교
            </h2>
          </Reveal>

          {/* 데스크톱 표 */}
          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-[var(--color-border)] sm:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[var(--color-surface)]">
                  <th scope="col" className="w-32 p-5 text-sm font-black text-[var(--color-text-muted)]">
                    구분
                  </th>
                  <th scope="col" className="p-5 text-lg font-black text-[var(--color-primary-hover)]">
                    강당형
                  </th>
                  <th scope="col" className="p-5 text-lg font-black text-[var(--color-primary-hover)]">
                    교실형
                  </th>
                </tr>
              </thead>
              <tbody className="bg-[var(--color-surface)]">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="border-t border-[var(--color-border)]">
                    <th scope="row" className="p-5 text-sm font-bold text-[var(--color-text-muted)]">
                      {row.label}
                    </th>
                    <td className="p-5 leading-relaxed text-[var(--color-text)]">{row.hall}</td>
                    <td className="p-5 leading-relaxed text-[var(--color-text)]">{row.classroom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 모바일 카드 — 표가 깨지지 않도록 형태별 카드로 분리 */}
          <div className="mt-8 grid gap-6 sm:hidden">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <p className="text-lg font-black text-[var(--color-primary-hover)]">강당형</p>
              <dl className="mt-4 space-y-3">
                {COMPARE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="border-t border-[var(--color-border)] pt-3 first:border-t-0 first:pt-0"
                  >
                    <dt className="text-sm font-bold text-[var(--color-text-muted)]">{row.label}</dt>
                    <dd className="mt-1 text-[var(--color-text)]">{row.hall}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-2xl bg-[var(--color-primary)] p-6 text-white">
              <p className="text-lg font-black">교실형</p>
              <dl className="mt-4 space-y-3">
                {COMPARE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="border-t border-white/20 pt-3 first:border-t-0 first:pt-0"
                  >
                    <dt className="text-sm font-bold text-white/70">{row.label}</dt>
                    <dd className="mt-1 text-white">{row.classroom}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. 공통 안내 + 5. 문의 영역 (안내 바로 아래) */}
      <section className="bg-[var(--color-surface)] py-16 sm:py-20">
        <Container className="max-w-[760px]">
          <Reveal>
            <Kicker>GUIDE</Kicker>
            <h2 className="mt-3 text-2xl font-black text-[var(--color-text)] sm:text-3xl">
              공통 안내
            </h2>
            <ul className="mt-6 space-y-4 text-lg leading-[1.6] text-[var(--color-text)]">
              {GUIDE_ITEMS.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 rounded-2xl border-2 border-[var(--color-border)] bg-[var(--color-surface-alt)] p-7 text-center">
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                <a
                  href="tel:0312368410"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-7 text-base font-bold text-white transition-colors hover:bg-[var(--color-primary-hover)] sm:w-auto"
                >
                  <Phone aria-hidden="true" size={18} />
                  전화 문의 031-236-8410
                </a>
                <a
                  href="sms:01074957410"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[var(--color-primary)] px-7 text-base font-bold text-[var(--color-primary-hover)] transition-colors hover:bg-[var(--color-primary-tint)] sm:w-auto"
                >
                  <MessageSquare aria-hidden="true" size={18} />
                  문자 문의 010-7495-7410
                </a>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                수업 중에는 전화를 받기 어려워요. 문자를 남겨 주시면 확인 후 연락드립니다.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
