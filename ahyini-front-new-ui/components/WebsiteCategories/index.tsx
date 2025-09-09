import Image from "next/image";
import styles from "./WebsiteCategories.module.scss";
import MashaImg from "../../public/img/masha.png";
import VideoImg from "../../public/img/video.png";
import JoystickImg from "../../public/img/joystick.png";
import Link from "next/link";
import { useTranslation } from "next-i18next";

const WebsiteCategories = () => {
  const { t } = useTranslation("common");

  return (
    <div className="container no-padding">
      <div className={styles.container}>
        <Link href="/jeux">
          <div className={styles.item}>
            <div className={styles.imgContainer}>
              <Image src={JoystickImg} alt="" className={styles.img} />
            </div>
            <span className={styles.txt}>{t("menu.games")}</span>
          </div>
        </Link>
        <Link href="/cartoons">
          <div className={styles.item}>
            <div className={styles.imgContainer}>
              <Image src={MashaImg} alt="" />
            </div>
            <span className={styles.txt}>{t("menu.shows")}</span>
          </div>
        </Link>
        <Link href="/videos">
          <div className={styles.item}>
            <div className={styles.imgContainer}>
              <Image src={VideoImg} alt="" className={styles.img} />
            </div>
            <span className={styles.txt}>{t("menu.videos")}</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default WebsiteCategories;
