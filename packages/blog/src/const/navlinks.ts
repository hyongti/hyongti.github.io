// 헤더 내비게이션. 현재 경로가 link와 같거나 match로 시작하면 활성 표시.
const navlinks: { title: string; link: string; match?: string }[] = [
  { title: "글", link: "/", match: "/posts" },
  { title: "시리즈", link: "/series", match: "/series" },
  { title: "작업", link: "/work", match: "/work" },
  { title: "소개", link: "/about", match: "/about" },
];

export default navlinks;
