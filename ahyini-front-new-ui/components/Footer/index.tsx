import { useTranslation } from "next-i18next";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import fb from "../../public/img/fb.svg";
import youtube from "../../public/img/youtube.svg";
import insta from "../../public/img/insta.svg";
import tiktok from "../../public/img/tiktok.svg";
import wAPP from "../../public/img/whatsapp.svg";
import styles from "./Footer.module.scss";
import FooterBg from "../../public/img/footer.png";

const Footer = () => {
  const { t } = useTranslation("common");
  return (
    <div className={styles.footer}>
      <Image layout="responsive" src={FooterBg} alt="" className={styles.footerImg} />
      <div className={styles.followUs}>
        <p>{t("footer.followUs")} : </p>
        <div className={styles.socials}>
          <a
            href={"https://www.facebook.com/profile.php?id=100089544340537"}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles["icon--fb"]}>
              <Image src={fb} objectFit="contain" alt="fb"></Image>
            </div>
          </a>
          <a
            href={"https://www.instagram.com/ahyini_tv/"}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles["icon--insta"]}>
              <Image src={insta} objectFit="contain" alt="insta"></Image>
            </div>
          </a>

          <div className={styles["icon--tiktok"]}>
            <Link href={"#"} target="_blank">
              <Image src={tiktok} objectFit="contain" alt="tiktok"></Image>
            </Link>
          </div>
          <a
            href={"https://youtube.com/@Sustain.Ahyini"}
            target="_blank"
            rel="noreferrer"
          >
            <div className={styles["icon--youtube"]}>
              <Image src={youtube} objectFit="contain" alt="youtube"></Image>
            </div>
          </a>

          <div className={styles["icon--whatsapp"]}>
            <Link href={"#"} target="_blank" rel="noreferrer">
              <Image src={wAPP} objectFit="contain" alt="whatsapp"></Image>
            </Link>
          </div>
        </div>
        <span className={styles.copyright}>{t("footer.copywrite")} </span>
      </div>
    </div>
  );
};
export default Footer;
