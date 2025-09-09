import { useTranslation } from "next-i18next";
import Image from "next/image";
import React from "react";
import exclamationMark from "../../public/img/exclamation-mark.png";
import styles from "./ConfirmActionModal.module.scss";
const ConfirmActionModal = ({
  promptText,
  warningText,
  setModalState,
  onRequestClose,
  action,
  disableActionBtn,
  hideIcon = false,
  confirmBtnText,
  cancelBtnText,
  flipActionButtons = false,
}: {
  promptText: String;
  warningText?: String;
  setModalState: Function;
  onRequestClose?: Function;
  action: Function;
  disableActionBtn?: boolean;
  hideIcon?: boolean;
  confirmBtnText?: String;
  cancelBtnText?: String;
  flipActionButtons?: boolean;
}) => {
  const { t } = useTranslation("common");
  return (
    <div className={styles.wrapper}>
      {!hideIcon && (
        <Image src={exclamationMark} width={50} height={50}></Image>
      )}
      <p className={styles.prompt}>{promptText}</p>
      {warningText && <p className={styles.warning}>{warningText}</p>}
      <div className={styles.buttonsWrapper}>
        {/* The action btn */}
        <button
          className={`btn--red`}
          disabled={!flipActionButtons && disableActionBtn}
          onClick={
            flipActionButtons
              ? () => {
                  setModalState(false);
                  onRequestClose && onRequestClose();
                }
              : () => action()
          }
        >
          {cancelBtnText ? cancelBtnText : t("button.continue")}
        </button>
        {/* The Cancel btn */}

        <button
          disabled={flipActionButtons && disableActionBtn}
          className={`btn ${styles.cancelBtn}`}
          onClick={
            flipActionButtons
              ? () => action()
              : () => {
                  setModalState(false);
                  onRequestClose && onRequestClose();
                }
          }
        >
          {confirmBtnText ? confirmBtnText : t("button.cancel")}
        </button>
      </div>
    </div>
  );
};
export default ConfirmActionModal;
