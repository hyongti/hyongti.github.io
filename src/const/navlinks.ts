// 헤더 내비게이션. match: 현재 경로가 이 값으로 시작하면 활성 표시.
const navlinks: { title: string; link: string; match?: string }[] = [
  { title: "글", link: "/blog", match: "/blog" },
  { title: "시리즈", link: "/series", match: "/series" },
  { title: "소개", link: "/about", match: "/about" },
];

export default navlinks;
