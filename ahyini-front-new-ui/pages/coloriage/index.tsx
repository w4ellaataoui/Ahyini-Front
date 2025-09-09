import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useQuery, useReactiveVar } from "@apollo/client";
import ColoringModal from "../../components/ColoringModal";
import ConfirmActionModal from "../../components/ConfirmActionModal";
import List from "../../components/List";
import Modal from "../../components/Modal";
import Pagination from "../../components/Pagination";
import { GET_COLORINGS } from "../../graphql/queries/games";
import { coloringSubmitted, userVar } from "../../lib/apolloVars";
import coloriage from "../../public/img/coloriage.png";
import spinner from "../../public/img/spinner.gif";
import styles from "./Coloriage.module.scss";

const Coloriage = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("games");
  const user = useReactiveVar(userVar);
  const [page, setPage] = useState(1);
  const isColoringSubmitted = useReactiveVar(coloringSubmitted);

  const { loading, data } = useQuery(GET_COLORINGS, {
    variables: { first: 8, page },
  });
  const [coloringModalOpen, setColoringModalOpen] = useState(false);
  const [isConfirmLeaveModalOpen, setIsConfirmLeaveModalOpen] = useState(false);
  const [selectedColoringId, setSelectedColoringId] = useState<number | null>(
    null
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
  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? ` تلوين | أحييني` : `Coloriage | Ahyini`}
        </title>
      </Head>
      <div className={styles.wrapper}>
        <div className="container">
          <div className={`card-inner ${styles.card}`}>
            <h1 className="txt-heading" style={{ marginTop: 0 }}>
              {t2("coloring")}
            </h1>
            {loading ? (
              <div className="spinner">
                <Image src={spinner} alt="spinner"></Image>
              </div>
            ) : (
              <>
                <List
                  data={data?.colorings.data}
                  onItemClick={handleColoringClick}
                ></List>
                <Pagination
                  page={data?.colorings.paginatorInfo.currentPage}
                  lastPage={data?.colorings.paginatorInfo.lastPage}
                  setPage={setPage}
                ></Pagination>
                {coloringModalOpen && (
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
                )}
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
export default Coloriage;
