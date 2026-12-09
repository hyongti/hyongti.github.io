import Content from "components/layouts/Content";
import SEO, { SITE_URL } from "components/SEO";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="border-b border-ink pb-2.5 text-sm font-semibold">
    {children}
  </h2>
);

const contacts: { label: string; text: string; href: string }[] = [
  {
    label: "이메일",
    text: "dev.hyongti@gmail.com",
    href: "mailto:dev.hyongti@gmail.com",
  },
  {
    label: "GitHub",
    text: "github.com/hyongti",
    href: "https://github.com/hyongti",
  },
  {
    label: "LinkedIn",
    text: "linkedin.com/in/형태-김-a33060232",
    href: "https://www.linkedin.com/in/%ED%98%95%ED%83%9C-%EA%B9%80-a33060232/",
  },
];

const linkClass = "text-accent underline-offset-4 hover:underline";

const About = () => {
  return (
    <Content>
      <SEO
        title="About"
        description="김형태 — 소프트웨어 개발로 돈을 법니다."
        url={`${SITE_URL}/about`}
      />
      <div className="w-full pt-10 pb-6">
        <header className="mb-8">
          <h1 className="text-[28px] leading-snug font-semibold tracking-tight">
            김형태
          </h1>
        </header>

        <section className="mb-16 text-[17px] leading-8">
          <p>소프트웨어 개발로 돈을 법니다.</p>
          <p className="mt-5">
            생각이 머릿속에만 남지 않게 블로그를 씁니다. 지난 선택을 돌아보고
            더 나은 선택을 하기 위함입니다.
          </p>
        </section>

        <section>
          <SectionTitle>연락처</SectionTitle>
          <ul>
            {contacts.map((contact) => (
              <li
                key={contact.label}
                className="flex flex-wrap items-baseline gap-x-6 border-b border-line py-3.5"
              >
                <span className="w-20 font-mono text-[13px] text-muted">
                  {contact.label}
                </span>
                <a
                  href={contact.href}
                  className={linkClass}
                  {...(contact.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {contact.text}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Content>
  );
};

export default About;
