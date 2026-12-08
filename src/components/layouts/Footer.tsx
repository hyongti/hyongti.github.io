const Footer = () => {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-2 pt-8 pb-12 text-sm text-muted">
      <span>© {new Date().getFullYear()} hyongti</span>
      <div className="-mr-2.5 flex">
        <a
          href="https://github.com/hyongti"
          target="_blank"
          rel="noopener noreferrer"
          className="px-2.5 py-3 hover:text-accent"
        >
          GitHub
        </a>
        {/* rss.xml은 빌드 때 scripts/generate-rss.mjs가 만든다 (개발 서버에는 없음) */}
        <a href="/rss.xml" className="px-2.5 py-3 hover:text-accent">
          RSS
        </a>
      </div>
    </footer>
  );
};

export default Footer;
