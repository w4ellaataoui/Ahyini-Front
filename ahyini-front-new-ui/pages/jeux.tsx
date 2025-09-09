import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useQuery, useReactiveVar } from "@apollo/client";
import ColoringModal from "../components/ColoringModal";
import ConfirmActionModal from "../components/ConfirmActionModal";
import List from "../components/List";
import Modal from "../components/Modal";
import {
  GET_COLORINGS,
  GET_DEVELOPMENT_GAMES,
  GET_QUIZ_CATEGORIES,
} from "../graphql/queries/games";
import { coloringSubmitted, userVar } from "../lib/apolloVars";
import games from "../public/img/durable.png";
import quizz from "../public/img/quizz.png";
import spinner from "../public/img/spinner.gif";
import styles from "../styles/Jeux.module.scss";

const Jeux = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("games");
  const user = useReactiveVar(userVar);
  const isColoringSubmitted = useReactiveVar(coloringSubmitted);
  const [coloringModalOpen, setColoringModalOpen] = useState(false);
  const [isConfirmLeaveModalOpen, setIsConfirmLeaveModalOpen] = useState(false);
  const [selectedColoringId, setSelectedColoringId] = useState<number | null>(
    null
  );
  const { loading, data } = useQuery(GET_COLORINGS, {
    variables: { first: 8 },
  });
  const { loading: quizCategoriesLoading, data: quizCategoriesData } =
    useQuery(GET_QUIZ_CATEGORIES);
  const { loading: gamesLoading, data: gamesData } = useQuery(
    GET_DEVELOPMENT_GAMES,
    {
      variables: { first: 8 },
    }
  );

  const handleColoringClick = (item: any) => {
    if (item.restricted) {
      if (user) {
        return router.push({
          pathname: `/offers`,
          query: {
            restricted: true,
          },
        });
      } else {
        toast.info(t("restrictedClickAlert"));
        return router.push("/guest");
      }
    } else {
      setSelectedColoringId(item.id);
      setColoringModalOpen(true);
    }
  };
  const handleGameClick = (item: any) => {
    if (item.restricted) {
      if (user) {
        return router.push({
          pathname: `/offers`,
          query: {
            restricted: true,
          },
        });
      } else {
        toast.info(t("restrictedClickAlert"));
        return router.push("/guest");
      }
    } else {
      router.push(`/games/${item.identifier}`);
    }
  };

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? ` ألعاب | أحييني` : `Jeux | Ahyini`}
        </title>
      </Head>
      <div className={`container ${styles.wrapper}`}>
        {/* coloriage */}
        <div className={styles.cardAndElements}>
          <div className={`${styles.element} ${styles.element1}`} />
          <div className={`${styles.element} ${styles.element4}`} />
          <div className={`${styles.element} ${styles.element5}`} />
          <div className={`${styles.card} ${styles.coloring}`}>
            <h1 className={styles.heading}>{t2("coloring")}</h1>
            {loading ? (
              <div className="spinner">
                <Image src={spinner} alt="spinner"></Image>
              </div>
            ) : (
              <>
                <div className="decoration-1">
                  <List
                    data={data?.colorings.data}
                    onItemClick={handleColoringClick}
                  ></List>
                </div>

                {data?.colorings.data.length > 0 && (
                  <div className={styles.button}>
                    <Link href="/coloriage">
                      <a style={{ textDecoration: "none" }}>
                        <button className="btn">{t("button.seeAll")}</button>
                      </a>
                    </Link>
                  </div>
                )}
              </>
            )}
            <Modal
              isOpen={coloringModalOpen}
              onRequestClose={() => {
                if (isColoringSubmitted) {
                  return setColoringModalOpen(false);
                }
                setIsConfirmLeaveModalOpen(true);
              }}
              name={t2("coloring")}
              big={true}
            >
              <ColoringModal
                id={selectedColoringId}
                setModalState={setColoringModalOpen}
              ></ColoringModal>
            </Modal>

            {/* confirm leave modal */}
            {isConfirmLeaveModalOpen && (
              <Modal
                isOpen={isConfirmLeaveModalOpen}
                onRequestClose={() => {
                  setIsConfirmLeaveModalOpen(false);
                }}
                name={t("confirmAction")}
              >
                <ConfirmActionModal
                  promptText={t2("confirmCancelColoring")}
                  warningText={t("modificationsUnsubmitted")}
                  action={() => {
                    setColoringModalOpen(false);
                    setIsConfirmLeaveModalOpen(false);
                  }}
                  setModalState={setIsConfirmLeaveModalOpen}
                ></ConfirmActionModal>
              </Modal>
            )}
          </div>
        </div>
        {/* quiz */}
        <div className={`${styles.cardAndElements} ${styles.quizzElements}`}>
          <div className={`${styles.element} ${styles.element1}`} />
          <div className={`${styles.element} ${styles.element4}`} />
          <div className={`${styles.element} ${styles.element5}`} />
          <div className={styles.card}>
            <h1 className={styles.heading}>
              {/* <div className="headingIcon">
                <Image src={quizz} layout="fill" alt=""></Image>
              </div> */}
              {t2("quiz")}
            </h1>
            {quizCategoriesLoading ? (
              <div className="spinner">
                <Image src={spinner} alt="spinner"></Image>
              </div>
            ) : (
              <div className={styles.quizCategories}>
                {quizCategoriesData?.quizCategories.map((category: any) => (
                  <Link
                    href={`/quiz?category=${category.id}`}
                    key={category.id}
                  >
                    <a>
                      <div className={styles.category}>
                        <div className={styles.categoryImg}>
                          <Image
                            src={category.image}
                            layout="fill"
                            objectFit="cover"
                            alt={category.name}
                          ></Image>
                        </div>
                        <div className={styles.button}>
                          <p>{category.name} </p>
                        </div>
                      </div>
                    </a>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* games */}
        <div className={`${styles.cardAndElements} ${styles.gamesElements}`}>
          <div className={`${styles.element} ${styles.element1}`} />
          <div className={`${styles.element} ${styles.element4}`} />
          <div className={`${styles.element} ${styles.element5}`} />
          <div className={styles.card}>
            <h1 className={styles.heading}>
              {t2("developmentGames")}
            </h1>
            {gamesLoading ? (
              <div className="spinner">
                <Image src={spinner} alt="spinner"></Image>
              </div>
            ) : (
              <>
                <div className="hi">
                  <List
                    data={gamesData?.games.data}
                    onItemClick={handleGameClick}
                  ></List>
                </div>
                {gamesData?.games.data.length > 0 && (
                  <div className={styles.button}>
                    <Link href="/games">
                      <a style={{ textDecoration: "none" }}>
                        <button className="btn">{t("button.seeAll")}</button>
                      </a>
                    </Link>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export async function getStaticProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "games"])),
    },
  };
}
export default Jeux;
