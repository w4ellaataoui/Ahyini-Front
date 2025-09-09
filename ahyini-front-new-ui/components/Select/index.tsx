import { useTranslation } from "next-i18next";
import React from "react";
import { Control, Controller } from "react-hook-form";
import ReactSelect from "react-select";
import { Data } from "../../helpers/interfaces";
import styles from "./Select.module.scss";

const Select = ({
  control,
  options,
  value,
  error,
}: {
  control: Control<Data, any>;
  options: any;
  value?: any;
  error?: any;
}) => {
  const customStyle = {
    control: (provided: any) => ({
      ...provided,
      cursor: "pointer",
      padding: "10px",
      borderRadius: "36px",
      borderColor: error ? "#e36a7a" : "var(--cyan)",
      fontSize: "1.3rem",
      "&:hover": {
        borderColor: error ? "#e36a7a" : "var(--cyan)",
        boxShadow: "none",
      },
    }),
    option: (provided: any) => ({
      ...provided,
      cursor: "pointer",
      fontSize: "1.2rem",
    }),
  };
  const { t } = useTranslation("parent");
  return (
    <Controller
      name="gender"
      control={control}
      render={({ field }) => (
        <div className={styles.selectWrapper}>
          <label>{t("addStudentForm.gender")}</label>
          <ReactSelect
            {...field}
            defaultValue={value}
            options={options}
            styles={customStyle}
            placeholder={t("addStudentForm.gender")}
          />
          <span className={styles.error}>{error?.message}</span>
        </div>
      )}
    />
  );
};
export default Select;
