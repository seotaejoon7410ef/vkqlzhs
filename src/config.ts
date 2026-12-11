// 안전체험(유치원) 메뉴/페이지를 한 곳에서 켜고 끕니다.
export const SHOW_KINDERGARTEN = false;
// 중학교를 사이트맵에 포함할지 한 곳에서 켜고 끕니다. 페이지 자체는 남겨두고
// 사이트맵에서만 숨깁니다. ("장애인식개선 체험교육" 메뉴는 "초등·중등"
// 서브메뉴가 항상 /elementary로 안내하므로 이 값과 무관하게 모양이 같습니다.)
export const SHOW_MIDDLE = false;

type NavLeaf = { href: string; label: string };
export type NavGroup =
  | NavLeaf
  | { label: string; children: NavLeaf[] };

const ALL_NAV_GROUPS: NavGroup[] = [
  { href: "/about", label: "회사소개" },
  {
    label: "유치원 안전체험",
    children: SHOW_KINDERGARTEN
      ? [
          { href: "/kindergarten/traffic", label: "교통안전" },
          { href: "/kindergarten/fire", label: "화재안전" },
          { href: "/kindergarten/first-aid", label: "응급처치" },
          { href: "/kindergarten/water", label: "수상안전" },
        ]
      : [],
  },
  {
    label: "장애인식개선 체험교육",
    children: [
      { href: "/preschool", label: "유치원" },
      { href: "/elementary", label: "초등·중등" },
    ],
  },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "체험문의" },
];

export function isNavChildren(item: NavGroup): item is { label: string; children: NavLeaf[] } {
  return "children" in item;
}

// 하위 항목이 하나도 없는 대분류(예: 유치원을 꺼둔 안전체험)는 숨김
export const NAV_GROUPS: NavGroup[] = ALL_NAV_GROUPS.filter(
  (item) => !isNavChildren(item) || item.children.length > 0,
);

// 푸터처럼 평평한 목록이 필요한 곳에서 쓰는 전체 링크 목록
export const NAV_ITEMS: NavLeaf[] = NAV_GROUPS.flatMap((item) =>
  isNavChildren(item) ? item.children : [item],
);
