import Document, { Head, Html, Main, NextScript } from "next/document";
class MyDocument extends Document {
  static async getInitialProps(ctx: any) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps, locale: ctx?.locale || "en" };
  }

  render() {
    return (
      <Html
        dir={this.props.locale === "ar" ? "rtl" : "ltr"}
        lang={this.props.locale}
      >
        <Head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="true"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Outfit:wght@400;600;700&display=swap"
            rel="stylesheet"
          />
          <link rel="shortcut icon" type="image/png" href="/img/favicon.png" />
          <link rel="icon" type="image/x-icon" href="/img/favicon.ico" />
          <link
            rel="apple-touch-icon"
            sizes="180x180"
            href="/img/apple-touch-icon.png"
          />
          <meta property="og:title" content="Ahyini"></meta>
          <meta
            property="og:description"
            content="The digital platform project focuses on «Promoting the culture of sustainable development»"
          ></meta>
          <meta property="og:type" content="website" />
          <meta
            property="og:image"
            content="https://ahyini.halber.space/img/og.jpg"
          ></meta>
          <meta property="og:url" content="https://ahyini.com/"></meta>
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
