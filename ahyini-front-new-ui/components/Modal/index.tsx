import Image from "next/image";
import React, { useEffect, useRef } from "react";
import ReactModal from "react-modal";
import CloseModalIcon from "../../public/img/close-filled.png";

const Modal = ({
  onRequestClose,
  isOpen,
  children,
  name,
  big,
  shouldCloseOnOverlayClick = true,
}: {
  onRequestClose: any;
  isOpen: boolean;
  children: JSX.Element;
  name: string;
  big?: boolean;
  shouldCloseOnOverlayClick?: boolean;
}) => {
  const headerRef = useRef<HTMLDivElement>(null);

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={() => {
        onRequestClose();
      }}
      className={`${big ? "modal--big" : "modal"}`}
      shouldFocusAfterRender={false}
      shouldCloseOnOverlayClick={shouldCloseOnOverlayClick}
    >
      <div>
        <div className="header" ref={headerRef}>
          <h1 className="modal-name">{name}</h1>
          <div className="close-modal" onClick={() => onRequestClose(false)}>
            <Image
              src={CloseModalIcon}
              layout={"fill"}
              objectFit="scale-down"
            ></Image>
          </div>
        </div>
        {children}
      </div>
    </ReactModal>
  );
};
export default Modal;
