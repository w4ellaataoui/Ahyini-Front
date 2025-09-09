import React from "react";
import ReactTooltip from "react-tooltip";
import Item from "./Item";
import styles from "./List.module.scss";

const List = ({
  data,
  onItemClick,
  noDecoration,
}: {
  data: any;
  onItemClick?: any;
  noDecoration?: boolean;
}) => {
  return (
    <div
      className={`${styles.list} ${noDecoration ? styles.noDecoration : ""}`}
    >
      {data?.map((item: any, i: number) => (
        <Item
          key={i}
          item={item}
          onClick={(item: any) => onItemClick && onItemClick(item)}
        ></Item>
      ))}
      <ReactTooltip
        backgroundColor="#1590b0"
        textColor="white"
        className="tooltip"
      />
    </div>
  );
};
export default List;
