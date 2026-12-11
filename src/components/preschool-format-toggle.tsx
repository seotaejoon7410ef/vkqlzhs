"use client";

import { useState, type KeyboardEvent } from "react";
import { Camera } from "lucide-react";

type FormatKey = "hall" | "classroom";

const ORDER: FormatKey[] = ["hall", "classroom"];

const FORMATS: Record<FormatKey, { label: string; desc: string; photoCaption: string }> = {
  hall: {
    label: "강당형",
    desc: "강당 전체에 4개 체험존이 설치됩니다. 최대 4개 학급이 동시에 존을 순환하며 체험합니다.",
    photoCaption: "강당형 체험 사진 추가 필요 — 강당에 설치된 체험존에서 아이들이 체험하는 모습",
  },
  classroom: {
    label: "교실형",
    desc: "교실에 시각장애·지체장애 2개 체험존이 설치됩니다. 최대 2개 학급이 함께 존을 순환하며 체험합니다.",
    photoCaption: "교실형 체험 사진 추가 필요 — 교실에 설치된 체험존에서 아이들이 체험하는 모습",
  },
};

// 유치원 현장 사진이 준비되면 각 패널의 카메라 아이콘 박스를
// <Image src="..." alt={FORMATS[key].photoCaption} ... /> 로 교체해 주세요.
export function PreschoolFormatToggle() {
  const [selected, setSelected] = useState<FormatKey>("hall");

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const nextIndex =
      event.key === "ArrowRight"
        ? (index + 1) % ORDER.length
        : (index - 1 + ORDER.length) % ORDER.length;
    const nextKey = ORDER[nextIndex];
    setSelected(nextKey);
    document.getElementById(`preschool-tab-${nextKey}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="체험 형태 선택" className="flex justify-center gap-3">
        {ORDER.map((key, index) => {
          const isSelected = selected === key;
          return (
            <button
              key={key}
              id={`preschool-tab-${key}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`preschool-panel-${key}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelected(key)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`min-h-12 rounded-full border-2 px-7 text-base font-bold transition-colors ${
                isSelected
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--color-primary)] bg-transparent text-[var(--color-primary-hover)] hover:bg-[var(--color-primary-tint)]"
              }`}
            >
              {FORMATS[key].label}
            </button>
          );
        })}
      </div>

      {ORDER.map((key) => (
        <div
          key={key}
          id={`preschool-panel-${key}`}
          role="tabpanel"
          aria-labelledby={`preschool-tab-${key}`}
          hidden={selected !== key}
          className="mt-10"
        >
          <div className="grid items-center gap-8 sm:grid-cols-2">
            <div
              aria-hidden="true"
              className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-[var(--color-border)] bg-[var(--color-surface-alt)] text-[var(--color-text-muted)]"
            >
              <Camera size={32} />
              <p className="px-6 text-center text-sm">{FORMATS[key].photoCaption}</p>
            </div>
            <p className="text-lg leading-relaxed text-[var(--color-text)]">{FORMATS[key].desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
