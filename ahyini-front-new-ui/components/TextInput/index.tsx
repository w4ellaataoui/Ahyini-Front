import React from "react";
import { Path, UseFormRegister } from "react-hook-form";
import { Data } from "../../helpers/interfaces";
import styles from "./TextInput.module.scss";

type InputProps = {
  label: Path<Data>;
  register: UseFormRegister<Data>;
  labelText?: string;
  error?: any;
  type?: string;
  placeholder?: string;
  defaultValue?: string;
};
const TextInput = ({
  label,
  register,
  type,
  labelText,
  error,
  defaultValue,
  placeholder,
}: InputProps) => (
  <div className={`${styles.inputWrapper} ${error ? styles.invalid : ""}`}>
    {labelText && <label>{labelText}</label>}
    <input
      {...register(label)}
      type={type}
      defaultValue={defaultValue}
      placeholder={placeholder}
    />
    <span className={styles.error}>{error?.message}</span>
  </div>
);

export default TextInput;
