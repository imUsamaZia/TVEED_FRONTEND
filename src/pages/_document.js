import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />

        {/* location */}

        <Script
          src="https://maps.googleapis.com/maps/api/js?key=AIzaSyAX6l6GLMS8RBELhjSe_3Ob4j2LyFjxp_M&libraries=places" strategy="beforeInteractive" />
      </body>
    </Html>
  );
}
