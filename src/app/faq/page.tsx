import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/container";
import { Kicker } from "@/components/kicker";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "장애인식개선 체험교육 신청 전 자주 묻는 질문을 확인하세요. 준비물, 비용, 출강 지역, 계약 방법을 안내합니다.",
  alternates: {
    canonical: "/faq",
  },
};

const MAIN_AREAS = ["서울", "경기", "인천", "강원", "충남", "충북"];

const CLASS_FLOW_STEPS = [
  { title: "도착·설치", desc: "강사가 학교에 도착해 체험 도구를 설치합니다." },
  { title: "존별 이론 설명", desc: "학급이 각 존에 도착하면, 그 자리에서 짧게 이론을 설명합니다." },
  { title: "체험 후 로테이션", desc: "설명을 들은 뒤 직접 체험하고, 끝나면 다음 존으로 이동합니다." },
  { title: "정리·마무리", desc: "4개 존을 모두 체험한 뒤 정리하고 오늘 배운 내용을 간단히 되짚어봅니다." },
];

const APPLY_STEPS = [
  { title: "문의", desc: "전화, 문자, 이메일로 학교와 희망 날짜를 남겨주세요." },
  { title: "일정·견적 안내", desc: "담당자가 연락드려 일정을 잡고 견적을 안내합니다. 나라장터·학교장터로도 계약하실 수 있습니다." },
  { title: "수업 진행", desc: "정해진 날짜에 학교로 찾아가 체험교육을 진행합니다." },
  { title: "만족도 조사", desc: "교육 후 의견을 들어 다음 교육을 더 좋게 만듭니다." },
];

const FAQS = [
  {
    q: "준비물이 필요한가요?",
    a: "따로 준비하실 준비물은 없어요. 체험에 필요한 도구는 저희가 모두 챙겨갑니다.",
  },
  {
    q: "어떤 장소에서 진행되나요?",
    a: "초등학교·중학교는 강당에서 진행합니다.",
  },
  {
    q: "인원은 몇 명까지 가능한가요?",
    a: "한 학급부터 최대 4학급까지 동시에 진행할 수 있고, 인원에 맞게 존 구성을 조정합니다.",
  },
  {
    q: "일정은 어떻게 조율하나요?",
    a: "문의 주시면 1영업일 내로 담당자가 연락드려 학교 일정에 맞춰 날짜와 시간을 조율해드려요.",
  },
  {
    q: "출강 가능한 지역은 어디인가요?",
    a: "서울·경기·인천·강원·충남·충북을 중심으로 방문하고, 그 외 지역도 상담 가능합니다 (출장비 별도).",
  },
  {
    q: "비용은 얼마인가요?",
    a: "인원, 시간, 지역에 따라 달라져서 정확한 가격은 안내드리기 어려워요. 문의 주시면 견적을 안내해드립니다.",
  },
  {
    q: "계약은 어떻게 진행하나요?",
    a: "나라장터·학교장터 등록 업체로, 두 곳 모두를 통해 계약하실 수 있습니다. 수업 후 세금계산서를 발행해 드립니다.",
  },
];

export default function FaqPage() {
  return (
    <>
      {/* 헤더 — 사진이 없는 페이지라 보라색 그래디언트 대신 다른 페이지들과
          통일된 흰색/밝은 배경으로 처리 (site-header.tsx의 NO_DARK_HERO_PATHS에도
          포함되어 헤더가 항상 불투명이라 lg 이상에서 위쪽 여백을 더 줍니다) */}
      <section className="bg-[var(--color-surface-alt)] pt-16 pb-16 sm:pt-20 sm:pb-20 lg:pt-32">
        <Container className="max-w-[1100px] text-center">
          <Reveal>
            <Kicker large>FAQ</Kicker>
            <h1 className="text-balance mt-5 text-4xl font-black leading-tight text-[var(--color-text)] sm:text-5xl">
              선생님들이 많이 물어보세요
            </h1>
          </Reveal>
        </Container>
      </section>

      {/* 운영 안내 — 다른 페이지의 GUIDE 섹션과 동일한 스타일
          (카드+원형 배지 대신 상단 테두리+숫자 리스트) */}
      <section className="bg-[var(--color-surface)] py-16 sm:py-20">
        <Container className="max-w-[1100px]">
          <Reveal>
            <Kicker large>GUIDE</Kicker>
            <h2 className="text-balance mt-4 text-3xl font-black leading-tight text-[var(--color-text)] sm:text-4xl">
              학교로 직접 찾아갑니다
            </h2>
            <p className="mt-4 max-w-[44em] text-lg leading-relaxed text-[var(--color-text-muted)] sm:text-xl">
              강사와 체험 도구가 모두 학교로 이동하며, 최대 4학급이
              동시에 4개 존을 돌며 체험할 수 있습니다.
            </p>
          </Reveal>

          <div className="mt-14 border-t border-[var(--color-border)] pt-10">
            <Reveal>
              <h3 className="text-2xl font-black text-[var(--color-text)] sm:text-3xl">
                수업은 이렇게 진행돼요
              </h3>
            </Reveal>
            <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {CLASS_FLOW_STEPS.map((step, index) => (
                <li key={step.title} className="border-t-2 border-[var(--color-text)] pt-5">
                  <span className="text-base font-black text-[var(--color-primary-hover)]">
                    0{index + 1}
                  </span>
                  <p className="mt-2 text-lg font-bold text-[var(--color-text)]">{step.title}</p>
                  <p className="mt-2 leading-relaxed text-[var(--color-text-muted)]">
                    {step.desc}
                  </p>
                </li>
              ))}
            </ol>
            <Reveal delay={100}>
              <p className="mt-10 max-w-[44em] text-lg leading-relaxed text-[var(--color-text-muted)]">
                공간(강당 또는 교실)과 참여할 학급 수만 알려주시면 돼요.
                체험 장비와 강사는 저희가 모두 준비해서 찾아가고, 수업이
                끝나면 간단한 만족도 조사로 의견을 들어 다음 교육에
                반영합니다.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 border-t border-[var(--color-border)] pt-10">
            <Reveal>
              <h3 className="text-2xl font-black text-[var(--color-text)] sm:text-3xl">
                신청부터 수업까지 4단계
              </h3>
            </Reveal>
            <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {APPLY_STEPS.map((item, index) => (
                <li key={item.title} className="border-t-2 border-[var(--color-text)] pt-5">
                  <span className="text-base font-black text-[var(--color-primary-hover)]">
                    0{index + 1}
                  </span>
                  <p className="mt-2 text-lg font-bold text-[var(--color-text)]">{item.title}</p>
                  <p className="mt-2 leading-relaxed text-[var(--color-text-muted)]">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ol>
            <Reveal delay={100}>
              <p className="mt-10 max-w-[44em] text-lg leading-relaxed text-[var(--color-text-muted)]">
                나라장터·학교장터 등록 업체로, 두 곳을 통한 계약과 세금계산서 발행이
                모두 가능합니다.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 출강 지역 */}
      <section className="bg-[var(--color-surface-alt)] py-16 sm:py-20">
        <Container className="max-w-[1100px] text-center">
          <Reveal>
            <Kicker large>AREA</Kicker>
            <h2 className="text-balance mt-4 text-3xl font-black leading-tight text-[var(--color-text)] sm:text-4xl">
              이 지역으로 자주 찾아가요
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {MAIN_AREAS.map((area) => (
                <span
                  key={area}
                  className="rounded-full border-2 border-[var(--color-primary)] px-5 py-2 text-base font-bold text-[var(--color-primary-hover)]"
                >
                  {area}
                </span>
              ))}
            </div>
            <p className="mx-auto mt-6 max-w-[44em] text-lg leading-relaxed text-[var(--color-text-muted)]">
              그 외 지역도 상담 가능합니다 (출장비 별도)
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 자주 묻는 질문 */}
      <section className="bg-[var(--color-surface)] py-16 sm:py-20">
        <Container className="max-w-[1100px]">
          <Reveal>
            <Kicker large>FAQ</Kicker>
            <h2 className="mt-4 text-3xl font-black text-[var(--color-text)] sm:text-4xl">
              자주 묻는 질문
            </h2>
          </Reveal>

          <div className="mt-10 space-y-4">
            {FAQS.map((item, index) => (
              <Reveal key={item.q} delay={(index % 3) * 80}>
                <details className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-alt)] px-7 py-2 open:pb-6">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl font-bold text-[var(--color-text)]">
                    {item.q}
                    <ChevronDown
                      aria-hidden="true"
                      size={24}
                      className="shrink-0 text-[var(--color-primary)] transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="text-lg leading-relaxed text-[var(--color-text-muted)]">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
