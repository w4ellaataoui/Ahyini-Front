import React from "react";
import { Control, Controller, UseFormRegister } from "react-hook-form";
import { Data } from "../../helpers/interfaces";
import styles from "./RadioButtons.module.scss";

type RadioButtonsProps = {
  control: Control<Data, any>;
  field: string;
  register: UseFormRegister<Data>;
  options: { id: string; name: string; value: string; checked?: boolean }[];
};
const RadioButtons = ({
  control,
  field,
  register,
  options,
}: RadioButtonsProps) => {
  return (
    <Controller
      name={field}
      control={control}
      render={() => (
        <div className={styles.buttonsWrapper}>
          {options.map((option) => (
            <div className={styles.radioBtn} key={option.id}>
              <label htmlFor={option.id}>
                <input
                  {...register(field)}
                  type="radio"
                  id={option.id}
                  name={option.name}
                  value={option.value}
                  defaultChecked={option.checked}
                />
                <span className={styles.checkMark}></span>
                {option.id}
              </label>
            </div>
          ))}
        </div>
      )}
    />
  );
};
export default RadioButtons;
