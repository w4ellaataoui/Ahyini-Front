import Image from "next/image";
import React from "react";
import Menu from "../Menu";
import styles from "./Header.module.scss";

const Header = () => {
  return (
    <div className={`${styles.header}`}>
      <Menu/>
    </div>
  );
};
export default Header;
