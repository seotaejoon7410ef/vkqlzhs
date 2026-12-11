import type { Metadata } from "next";
import Link from "next/link";
import { Accessibility, ArrowRight, CircleQuestionMark, Eye, HeartHandshake, Smile, Users } from "lucide-react";
import { Container } from "@/components/container";
import { Kicker } from "@/components/kicker";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "유치원 체험",
  description:
    "유치원으로 찾아가는 장애인식개선 체험교육. 눈높이에 맞춘 체험으로 아이들이 다름을 자연스럽게 이해하도록 돕습니다.",
  alternates: {
    canonical: "/preschool",
  },
};

// 실제 현장 사진이 아직 준비되지 않아, 사진 대신 아이콘·색상 중심으로
// 구성했습니다. 유치원 현장 사진이 준비되면 HERO·존·CLOSING 순서로
// 교체해 주세요.
const PRESCHOOL_ZONES = [
  {
    icon: Eye,
    title: "시각장애공감체험 존",
    tags: ["안대 체험", "짝과 함께"],
    desc: "안대를 쓰고 선생님과 손을 잡고 걸어보며, 앞이 보이지 않을 때 어떤 도움이 필요한지 알아봐요.",
  },
  {
    icon: Accessibility,
    title: "지체장애공감체험 존",
    tags: ["휠체어 체험"],
    desc: "휠체어를 직접 타보며, 움직이는 느낌이 평소와 어떻게 다른지 몸으로 느껴봐요.",
  },
  {
    icon: HeartHandshake,
    title: "지적장애공감체험 존",
    tags: ["협력 놀이"],
    desc: "짝과 함께 블록을 쌓으며, 서로 돕고 소통하는 방법을 자연스럽게 배워요.",
  },
  {
    icon: CircleQuestionMark,
    title: "장애인식개선퀴즈 존",
    tags: ["OX 퀴즈", "그림 자료"],
    desc: "쉬운 그림과 OX 퀴즈로, 장애에 대해 자연스럽게 알아가요.",
  },
];

const INFO_ITEMS = [
  { label: "교육 시간", value: "한 번 방문에 40분 내외, 눈높이에 맞춰 진행" },
  { label: "대상", value: "유치원 (학급 단위 신청)" },
  { label: "동시 진행", value: "학급 수에 맞춰 존 구성을 조정합니다" },
  { label: "진행 방식", value: "학급별로 순서를 정해 존을 돌며 체험" },
  { label: "강사·장비", value: "강사와 체험 도구를 모두 준비해 유치원으로 방문, 별도 구매 없음" },
  { label: "유치원 준비사항", value: "교실 또는 강당 공간과 참여 학급 수만 알려주시면 됩니다" },
];

const APPLY_FLOW = [
  { title: "문의", desc: "전화, 문자, 이메일로 유치원과 희망 날짜를 남겨주세요." },
  { title: "일정·견적 안내", desc: "담당자가 연락드려 일정을 잡고 견적을 안내합니다. 나라장터·학교장터로도 계약하실 수 있습니다." },
  { title: "수업 진행", desc: "정해진 날짜에 유치원으로 찾아가 체험교육을 진행합니다." },
  { title: "만족도 조사", desc: "교육 후 의견을 들어 다음 교육을 더 좋게 만듭니다." },
];

export default function PreschoolPage() {
  return (
    <>
      {/* 1. HERO — 유치원 현장 사진이 아직 없어 사진 대신 색상+아이콘으로 구성 */}
      <section className="on-dark relative isolate overflow-hidden bg-[linear-gradient(135deg,var(--color-primary)_0%,var(--color-secondary)_100%)] py-20 sm:py-28 lg:pt-40">
        <Container className="relative text-center">
          <Reveal>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/15 sm:h-24 sm:w-24">
              <Smile aria-hidden="true" size={44} className="text-white" />
            </div>
            <p className="mt-6 text-sm font-bold text-[var(--color-accent)] sm:text-base">
              학급 단위 방문 체험교육
            </p>
            <h1 className="mt-2 text-balance text-2xl font-black leading-tight text-white sm:text-5xl">
              유치원 눈높이로 찾아가는
              <br className="hidden sm:block" />
              장애인식개선교육 체험
            </h1>
            <p className="mx-auto mt-4 max-w-[32em] text-sm leading-relaxed text-white/90 sm:mt-5 sm:text-base">
              학급 단위로 유치원을 직접 찾아가, 쉽고 재미있는 체험으로
              다름을 자연스럽게 알려줍니다.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 2. WHY — 왜 유치원 시기에 필요한가 */}
      <section className="bg-[var(--color-surface)] py-20 sm:py-28">
        <Container className="max-w-[760px] text-center">
          <Reveal>
            <Kicker large>WHY PRESCHOOL</Kicker>
            <h2 className="text-balance mt-4 text-3xl font-black leading-tight text-[var(--color-text)] sm:text-4xl">
              다름을 처음 만나는 나이,
              <br />
              자연스럽게 받아들이는 시작이 됩니다.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <ul className="mx-auto mt-8 max-w-[36em] space-y-4 text-left leading-[1.6] text-[var(--color-text-muted)]">
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                어릴수록 놀이와 체험을 통해 더 쉽고 거부감 없이 받아들입니다
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                장애를 지식이 아닌, 직접 보고 움직이고 느끼는 경험으로 알려줍니다
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]" />
                시선을잇다는 유치원 아이들 눈높이에 맞춰 난이도와 설명을 조절합니다
              </li>
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* 3. EXPERIENCE — 아이콘 카드형 존 소개 (사진 대신 아이콘·태그로 구성) */}
      <section className="bg-[var(--color-surface-alt)] py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <Kicker large>EXPERIENCE</Kicker>
              <h2 className="text-balance mt-4 text-3xl font-black text-[var(--color-text)] sm:text-4xl">
                눈높이에 맞춘 4가지 체험존
              </h2>
              <p className="mx-auto mt-4 max-w-[36em] leading-relaxed text-[var(--color-text-muted)]">
                쉬운 말과 놀이 같은 체험으로, 다르게 보고 움직이고
                소통하는 경험을 합니다.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PRESCHOOL_ZONES.map((zone, index) => (
              <Reveal key={zone.title} delay={index * 100} className="h-full">
                <div className="hover-lift flex h-full min-h-64 flex-col justify-between rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7">
                  <div className="flex items-center justify-between">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-primary-tint)] text-[var(--color-primary-hover)]"
                    >
                      <zone.icon size={24} />
                    </span>
                    <div className="flex flex-wrap justify-end gap-2">
                      {zone.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--color-surface-alt)] px-3 py-1 text-xs font-bold text-[var(--color-text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6">
                    <h3 className="text-xl font-black text-[var(--color-text)]">{zone.title}</h3>
                    <p className="mt-3 leading-relaxed text-[var(--color-text-muted)]">{zone.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. GUIDE — 실제 운영 정보 */}
      <section className="bg-[var(--color-surface)] py-20 sm:py-24">
        <Container className="max-w-[900px]">
          <Reveal>
            <Kicker>GUIDE</Kicker>
            <h2 className="mt-3 text-2xl font-black text-[var(--color-text)] sm:text-3xl">
              교육 안내
            </h2>
          </Reveal>

          <dl className="mt-10 grid gap-x-8 gap-y-6 border-t border-[var(--color-border)] pt-8 sm:grid-cols-2">
            {INFO_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-[var(--color-border)] pb-4">
                <dt className="text-xl font-bold text-[var(--color-primary-hover)]">{item.label}</dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-text)]">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-[var(--color-primary-tint)] p-5">
            <Users aria-hidden="true" size={22} className="mt-0.5 shrink-0 text-[var(--color-primary-hover)]" />
            <p className="leading-relaxed text-[var(--color-text)]">
              <strong className="font-bold">학급당 최대 25명</strong>일 때 가장 알차게 운영됩니다. 그보다 인원이 많으면 체험 시간이나 존별 설명이 다소 짧아질 수 있어요.
            </p>
          </div>

          <div className="mt-14">
            <h3 className="text-2xl font-black text-[var(--color-text)]">
              신청부터 수업까지 4단계
            </h3>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {APPLY_FLOW.map((step, index) => (
                <li key={step.title} className="rounded-xl bg-[var(--color-surface-alt)] p-6">
                  <span className="text-lg font-black text-[var(--color-primary-hover)]">
                    0{index + 1}
                  </span>
                  <p className="mt-2 text-xl font-bold text-[var(--color-text)]">{step.title}</p>
                  <p className="mt-2 leading-relaxed text-[var(--color-text-muted)]">
                    {step.desc}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[40em] leading-relaxed text-[var(--color-text-muted)]">
              나라장터·학교장터 등록 업체로, 두 곳을 통한 계약과 세금계산서 발행이 모두 가능합니다.
            </p>
          </div>
        </Container>
      </section>

      {/* 5. CLOSING — 사진 대신 색상 배너 + 카피 + CTA */}
      <section className="on-dark bg-[var(--color-secondary)] py-20 sm:py-28">
        <Container className="text-center">
          <Reveal>
            <p className="text-balance mx-auto max-w-2xl text-2xl font-black leading-snug text-white sm:text-4xl">
              유치원 시기의 작은 경험이
              <br />
              다름을 대하는 평생의 태도가 됩니다.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-white/85">
              서로의 다름을 자연스럽게 받아들이는 교실,
              <br className="hidden sm:block" />
              시선을잇다가 함께하겠습니다.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <Link
              href="/contact"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--color-accent)] px-7 text-base font-bold text-[var(--color-secondary)] transition-colors hover:brightness-95"
            >
              체험교육 문의하기
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
