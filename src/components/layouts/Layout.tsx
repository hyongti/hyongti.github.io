import Head from "next/head";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SEO from "components/SEO";
import { GA_ID } from "lib/gtag";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[720px] flex-col px-6">
      <Head>
        <link rel="icon" href="/logo.jpg" />
        {GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${GA_ID}');
                `,
              }}
            />
          </>
        )}
      </Head>
      <SEO />
      <Navbar />
      <main className="w-full flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
