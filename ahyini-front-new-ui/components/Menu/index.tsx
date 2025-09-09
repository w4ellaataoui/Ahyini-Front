import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { bubble as MobileMenu } from "react-burger-menu";
import { useTranslation } from "react-i18next";
import Modal from "react-modal";
import ReactTooltip from "react-tooltip";
import { useApolloClient, useMutation, useReactiveVar } from "@apollo/client";
import { LOGOUT } from "../../graphql/mutations/auth";
import { logout } from "../../helpers";
import { userVar } from "../../lib/apolloVars";
import signup from "../../public/img/add.png";
import ar from "../../public/img/ar.png";
import avatar from "../../public/img/avatar.png";
import chevronDown from "../../public/img/chevron-down.png";
import chevronUp from "../../public/img/chevron-up.png";
// import fr from "../../public/img/fr.png";
import en from "../../public/img/en.png";
import loginImg from "../../public/img/login.png";
import LogoOnly from "../../public/img/logo.png";
import Logo from "../../public/img/logo.png";
import logoutBlack from "../../public/img/logout-black.svg";
import logoutImg from "../../public/img/logout.svg";
import profileImg from "../../public/img/profile.svg";
import styles from "./Menu.module.scss";

Modal.setAppElement("#__next");

const Menu = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const apolloClient = useApolloClient();

  const { t, i18n } = useTranslation("common");
  const user: any = useReactiveVar(userVar);
  const [logoutFromServer] = useMutation(LOGOUT);
  const [lang, setLang] = useState(i18n.language);
  const router = useRouter();
  const [enfantDropdownOpen, setEnfantDropdownOpen] = useState(false);
  const [eventDropdownOpen, setEventDropdownOpen] = useState(false);
  useEffect(() => {
    setIsDrawerOpen(false);
    let dir = router.locale == "ar" ? "rtl" : "ltr";
    //@ts-ignore
    document.querySelector("html").setAttribute("dir", dir);
    //@ts-ignore
    document.querySelector("html").setAttribute("lang", lang);
    setLang(lang);
  }, [router.locale, router.asPath, lang]);
  return (
    <>
      <MobileMenu
        isOpen={isDrawerOpen}
        right={router.locale == "ar" ? true : false}
        onStateChange={(state) => setIsDrawerOpen(state.isOpen)}
      >
        <Link href="/about">
          <a className={router.pathname == "/about" ? "active" : ""}>
            {t("menu.about")}
          </a>
        </Link>
        <div
          className={`${styles.dropdown} ${
            router.pathname == "/jeux" ||
            router.pathname == "/cartoons" ||
            router.pathname == "/videos"
              ? "active"
              : ""
          }`}
          onClick={() => {
            setEventDropdownOpen(false);
            setEnfantDropdownOpen(!enfantDropdownOpen);
          }}
        >
          <span>
            {t("menu.kidsSpace")}
            {enfantDropdownOpen ? (
              <Image src={chevronUp} width={18} height={16} alt="" />
            ) : (
              <Image src={chevronDown} width={18} height={16} alt="" />
            )}
          </span>

          <div
            className={
              enfantDropdownOpen
                ? styles["dropdownContent--open"]
                : styles["dropdownContent"]
            }
          >
            <Link href="/jeux">
              <a className={router.pathname == "/jeux" ? "active" : ""}>
                {t("menu.games")}
              </a>
            </Link>
            <Link href="/cartoons">
              <a className={router.pathname == "/cartoons" ? "active" : ""}>
                {t("menu.shows")}
              </a>
            </Link>
            <Link href="/videos">
              <a className={router.pathname == "/videos" ? "active" : ""}>
                {t("menu.videos")}
              </a>
            </Link>
          </div>
        </div>
        {user && (
          <Link href="/offers">
            <a
              className={`${router.pathname == "/offers" ? "active" : ""} ${
                user.user_type == "student" ? "hidden" : ""
              }`}
            >
              {t("menu.offers")}
            </a>
          </Link>
        )}
        {user ? (
          <Link
            href={user.__typename === "Father" ? "/parent" : "/etablissement"}
          >
            <a
              className={`${
                (user.__typename === "Father" &&
                  router.pathname == "/parent") ||
                (user.__typename === "Foundation" &&
                  router.pathname == "/etablissement")
                  ? styles.active
                  : ""
              } ${styles.menuLink}
              ${user.user_type == "student" ? "hidden" : ""}
              `}
            >
              {user.__typename === "Father"
                ? t("menu.parent")
                : t("menu.foundation")}
            </a>
          </Link>
        ) : (
          <Link href="/guest">
            <a
              className={`${router.pathname == "/guest" ? styles.active : ""} ${
                styles.menuLink
              }`}
            >
              {t("menu.visitorSpace")}
            </a>
          </Link>
        )}
        <div
          className={`${styles.dropdown} ${
            router.pathname == "/evenements" ||
            router.pathname == "/competitions"
              ? "active"
              : ""
          }`}
          onClick={() => {
            setEnfantDropdownOpen(false);
            setEventDropdownOpen(!eventDropdownOpen);
          }}
        >
          <span>
            {t("menu.events")}
            {eventDropdownOpen ? (
              <Image src={chevronUp} width={18} height={16} alt="" />
            ) : (
              <Image src={chevronDown} width={18} height={16} alt="" />
            )}
          </span>

          <div
            className={
              eventDropdownOpen
                ? styles["dropdownContent--open"]
                : styles["dropdownContent"]
            }
          >
            <Link href="/evenements">
              <a className={router.pathname == "/evenements" ? "active" : ""}>
                {t("menu.monthlyEvents")}
              </a>
            </Link>
            <Link href="/competitions">
              <a className={router.pathname == "/competitions" ? "active" : ""}>
                {t("menu.competitions")}
              </a>
            </Link>
          </div>
        </div>

        <div className={styles.drawerActions}>
          <span className={styles.divider}></span>
          {user ? (
            <>
              <div>
                <Link href="/profile">
                  <div>
                    <span className={styles.actionIcon}>
                      <Image
                        src={avatar}
                        objectFit="cover"
                        alt="avatar"
                      ></Image>
                    </span>
                    <span className={styles.actionLabel}>
                      {t("menu.profile")}
                    </span>
                  </div>
                </Link>
              </div>
              <div onClick={() => logout(logoutFromServer, apolloClient)}>
                <div>
                  <span className={styles.actionIcon}>
                    <Image
                      src={logoutBlack}
                      layout="fill"
                      objectFit="contain"
                      alt="logout"
                    ></Image>
                  </span>
                  <span className={styles.actionLabel}>{t("menu.logout")}</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <Link href="/register">{t("menu.register")}</Link>
              </div>
              <div>
                <Link href="/login">{t("menu.login")}</Link>
              </div>
            </>
          )}
          <div>
            {lang === "en" ? (
              <a href={`/ar${router.asPath}`}>
                <div>
                  <span className={styles.actionIcon}>
                    <Image src={ar} objectFit="cover" alt="ar"></Image>
                  </span>
                  <span className={styles.actionLabel}>{t("menu.arabic")}</span>
                </div>
              </a>
            ) : (
              <a href={`/en${router.asPath}`}>
                <div>
                  <span className={styles.actionIcon}>
                    <Image src={en} objectFit="cover" alt="en"></Image>
                  </span>
                  <span className={styles.actionLabel}>
                    {t("menu.english")}
                  </span>
                </div>
              </a>
            )}
          </div>
        </div>
      </MobileMenu>
      <div className={styles.menuMobile}>
        <div className={styles.logoMobile}>
          <Link href="/">
            <Image src={LogoOnly} alt="logo" style={{ cursor: "pointer" }} />
          </Link>
        </div>
      </div>
      <div className={`${styles.menu} container`}>
        <div className={styles.logo}>
          <Link href={"/"}>
            <Image priority src={Logo} alt="logo"></Image>
          </Link>
        </div>
        {/* <div className={styles.logoBack}>
          <Link href="/">
            <Image priority src={LogoBack} alt="logo"></Image>
          </Link>
        </div> */}

        <div className={styles.links}>
          <Link href="/about">
            <a
              className={`${styles.menuLink} ${
                router.pathname == "/about" ? styles.active : ""
              }`}
            >
              {t("menu.about")}
            </a>
          </Link>
          <div
            className={`dropdown ${styles.subMenu} ${
              router.pathname == "/cartoons" ||
              router.pathname == "/jeux" ||
              router.pathname == "/videos"
                ? styles.active
                : ""
            } ${styles.menuLink}`}
          >
            {`${t("menu.kidsSpace")}`}

            <div className={`dropdown-content`}>
              <Link href="/jeux">
                <a className={router.pathname == "/jeux" ? styles.active : ""}>
                  {t("menu.games")}
                </a>
              </Link>
              <Link href="/cartoons">
                <a
                  className={
                    router.pathname == "/cartoons" ? styles.active : ""
                  }
                >
                  {t("menu.shows")}
                </a>
              </Link>
              <Link href="/videos">
                <a
                  className={router.pathname == "/videos" ? styles.active : ""}
                >
                  {t("menu.videos")}
                </a>
              </Link>
            </div>
          </div>
          {user && (
            <Link href="/offers">
              <a
                className={`${
                  router.pathname == "/offers" ? styles.active : ""
                } ${styles.menuLink} ${
                  user.user_type == "student" ? styles.hidden : ""
                }`}
              >
                {t("menu.offers")}
              </a>
            </Link>
          )}
          {user ? (
            <Link
              href={user.user_type === "father" ? "/parent" : "/etablissement"}
            >
              <a
                className={`${
                  (user.user_type === "father" &&
                    router.pathname == "/parent") ||
                  (user.user_type === "foundation" &&
                    router.pathname == "/etablissement")
                    ? styles.active
                    : ""
                } ${styles.menuLink} ${
                  user.user_type == "student" ? styles.hidden : ""
                }`}
              >
                {user.user_type === "father"
                  ? t("menu.parent")
                  : t("menu.foundation")}
              </a>
            </Link>
          ) : (
            <Link href="/guest">
              <a
                className={`${
                  router.pathname == "/guest" ? styles.active : ""
                } ${styles.menuLink}`}
              >
                {t("menu.visitorSpace")}
              </a>
            </Link>
          )}
          <div
            className={`dropdown  ${styles.subMenu} ${styles.menuLink} ${
              router.pathname == "/evenements" ||
              router.pathname == "/competitions"
                ? styles.active
                : ""
            }`}
          >
            {`${t("menu.events")}`}

            <div className={`dropdown-content`}>
              <Link href="/evenements">
                <a
                  className={
                    router.pathname == "/evenements" ? styles.active : ""
                  }
                >
                  {t("menu.monthlyEvents")}
                </a>
              </Link>
              <Link href="/competitions">
                <a
                  className={
                    router.pathname == "/competitions" ? styles.active : ""
                  }
                >
                  {t("menu.competitions")}
                </a>
              </Link>
            </div>
          </div>
        </div>
        <div className={styles.buttons}>
          {user && (
            <div
              className={`dropdown ${styles.subMenu} ${styles.profileDropdown}`}
            >
              <span className={styles.avatar}>
                <Image
                  priority
                  src={avatar}
                  layout="fill"
                  objectFit="cover"
                  alt="avatar"
                ></Image>
              </span>
              <div className={`dropdown-content`}>
                <span>
                  <Link href="/profile">
                    <a>
                      <span className={styles.smallIcon}>
                        <Image
                          src={profileImg}
                          objectFit="contain"
                          alt="profile"
                        ></Image>
                      </span>
                      {t("menu.profile")}
                    </a>
                  </Link>
                </span>
                <span onClick={() => logout(logoutFromServer, apolloClient)}>
                  <span className={styles.smallIcon}>
                    <Image
                      priority
                      src={logoutImg}
                      objectFit="cover"
                      alt="logout"
                    ></Image>
                  </span>
                  {t("menu.logout")}
                </span>
              </div>
            </div>
          )}

          {!user && (
            <>
              <Link href={"/login"}>
                <a data-tip={t("menu.login")} className={styles.expandableBtn}>
                  <span className={styles.btnIcon}>
                    <Image
                      priority
                      src={loginImg}
                      layout="fill"
                      objectFit="cover"
                      alt="login"
                    ></Image>
                  </span>
                </a>
              </Link>
              <Link href="/register">
                <a
                  data-tip={t("menu.register")}
                  className={styles.expandableBtn}
                >
                  <span className={styles.btnIcon}>
                    <Image
                      priority
                      src={signup}
                      layout="fill"
                      objectFit="cover"
                      alt="signup"
                    ></Image>
                  </span>
                </a>
              </Link>
            </>
          )}

          {lang === "en" ? (
            <a href={`/ar${router.asPath}`}>
              <span className={styles.localeChanger}>
                <Image
                  priority
                  src={ar}
                  layout="fill"
                  objectFit="cover"
                  alt="ar"
                ></Image>
              </span>
            </a>
          ) : (
            <a href={`/en${router.asPath}`}>
              <span className={styles.localeChanger}>
                <Image
                  priority
                  src={en}
                  layout="fill"
                  objectFit="cover"
                  alt="en"
                ></Image>
              </span>
            </a>
          )}
        </div>
      </div>

      <ReactTooltip backgroundColor="#1590b0" textColor="white" />
      <ReactTooltip backgroundColor="#1590b0" textColor="white" />
    </>
  );
};
export default Menu;
