import "../styles/globals.scss";
import "../styles/hamburger-menu.scss";
import "../styles/QuizComponent.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "react-toastify/dist/ReactToastify.css";
import "video.js/dist/video-js.css";

import { appWithTranslation } from "next-i18next";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { ToastContainer } from "react-toastify";
import { ApolloProvider } from "@apollo/client";
import { GoogleOAuthProvider } from "@react-oauth/google";
import Guard from "../components/Guard";
import Layout from "../components/Layout";
import { useApollo } from "../lib/apolloClient";

// Import Swiper styles

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const client = useApollo(pageProps);

  return (
    <>
      <ApolloProvider client={client}>
        <GoogleOAuthProvider clientId={process.env.GOOGLE_CLIENT_ID || ""}>
          <Guard>
            <Layout>
              <ToastContainer
                position="top-right"
                style={{ fontSize: "1.2rem" }}
                autoClose={5000}
                hideProgressBar={false}
                closeOnClick
                rtl={router.locale == "ar" ? true : false}
                pauseOnFocusLoss
                pauseOnHover
              />
              <Component {...pageProps} />
            </Layout>
          </Guard>
        </GoogleOAuthProvider>
      </ApolloProvider>
    </>
  );
}

export default appWithTranslation(MyApp);
