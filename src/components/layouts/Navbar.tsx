import navlinks from "const/navlinks";
import Link from "next/link";
import { useRouter } from "next/router";

const Navbar = () => {
  const { pathname } = useRouter();

  return (
    <header className="flex flex-wrap items-center justify-between gap-2 py-5">
      <Link
        href="/"
        className="py-3 text-lg font-semibold tracking-tight hover:text-accent"
      >
        hyongti
      </Link>
      <nav className="-mr-3 flex text-[15px]">
        {navlinks.map((nav) => {
          const active =
            pathname === nav.link ||
            (nav.match ? pathname.startsWith(nav.match) : false);
          return (
            <Link
              key={nav.title}
              href={nav.link}
              aria-current={active ? "page" : undefined}
              className={`px-3 py-3 transition-colors hover:text-accent ${
                active ? "font-semibold text-ink" : "text-muted"
              }`}
            >
              {nav.title}
            </Link>
          );
        })}
      </nav>
    </header>
  );
};

export default Navbar;
