const Footer = () => {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-2 pt-8 pb-12 text-sm text-muted">
      <span>© {new Date().getFullYear()} hyongti</span>
      <a
        href="https://github.com/hyongti"
        target="_blank"
        rel="noopener noreferrer"
        className="-mr-2.5 px-2.5 py-3 hover:text-accent"
      >
        GitHub
      </a>
    </footer>
  );
};

export default Footer;
