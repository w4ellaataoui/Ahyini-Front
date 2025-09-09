import type { NextPage } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import React, { useState } from "react";
import { useReactiveVar } from "@apollo/client";
import ConfirmActionModal from "../components/ConfirmActionModal";
import ContactForm from "../components/ContactForm";
import FacialRecognitionModal from "../components/FacialRecognitionModal";
import Modal from "../components/Modal";
import { redirectedAfterLogin as redirectedAfterLoginVar } from "../lib/apolloVars";
import WebsiteCategories from "../components/WebsiteCategories";
import HomeVideosTeaser from "../components/HomeVideosTeaser";
import Image from "next/image";
import Logo1 from "../public/img/mohamedrached.webp";
import Logo2 from "../public/img/ajman.webp";
import CloseImg from "../public/img/close.png";
import styles from "../styles/Home.module.scss";
import { useTranslation } from "next-i18next";

const Home: NextPage = () => {
  const { t } = useTranslation("common");
  const [newPartnersVisible, setNewPartnersVisible] = React.useState(true);
  const redirectedAfterLogin = useReactiveVar(redirectedAfterLoginVar);
  const [
    facialRecognitionConfirmModalOpen,
    setfacialRecognitionConfirmModalOpen,
  ] = useState(true);
  const [facialRecognitionModalOpen, setFacialRecognitionModalOpen] =
    useState(false);

  React.useEffect(() => {
    const timeout = setTimeout(() => setNewPartnersVisible(false), 15000);
    () => clearTimeout(timeout);
  }, []);

  return (
    <div>
      <Head>
        <title>Ahyini</title>
        <meta name="description" content="Plateforme Ahyini " />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        {newPartnersVisible && (
          <div className={styles.logosContainer}>
            <div
              className={styles.close}
              onClick={() => setNewPartnersVisible(false)}
            >
              <Image src={CloseImg} alt="" />
            </div>
            <h3 className="txt-heading">{t("ourNewPartners")}</h3>
            <div className={styles.logos}>
              <div className={styles.logoContainer}>
                <Image src={Logo1} alt="" />
              </div>
              <div className={styles.logoContainer}>
                <Image src={Logo2} alt="" />
              </div>
            </div>
          </div>
        )}
        <WebsiteCategories />
        <HomeVideosTeaser />
        {/* facial recognition confirmation modal */}
        {redirectedAfterLogin && facialRecognitionConfirmModalOpen && (
          <Modal
            isOpen={facialRecognitionConfirmModalOpen}
            onRequestClose={() => {
              setfacialRecognitionConfirmModalOpen(false);
              redirectedAfterLoginVar(false);
            }}
            name={"facial recognition"}
          >
            <ConfirmActionModal
              promptText={"Voulez vous utiliser la vérification faciale?"}
              action={() => setFacialRecognitionModalOpen(true)}
              setModalState={setfacialRecognitionConfirmModalOpen}
              onRequestClose={() => redirectedAfterLoginVar(false)}
              hideIcon={true}
              confirmBtnText={"Oui"}
              cancelBtnText={"Non"}
              flipActionButtons={true}
            ></ConfirmActionModal>
          </Modal>
        )}
        {/* facial recognition modal */}
        {facialRecognitionModalOpen && (
          <Modal
            isOpen={facialRecognitionModalOpen}
            onRequestClose={() => {
              setFacialRecognitionModalOpen(false);
            }}
            name={"facial recognition"}
          >
            <FacialRecognitionModal
              setModalState={setFacialRecognitionModalOpen}
            ></FacialRecognitionModal>
          </Modal>
        )}
        <div style={{ backgroundColor: "white" }}>
          <ContactForm />
        </div>
      </main>
    </div>
  );
};
export async function getStaticProps({ locale }: { locale: string }) {
  console.log(locale);
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
export default Home;
