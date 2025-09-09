import { useTranslation } from "next-i18next";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMutation } from "@apollo/client";
import { CREATE_CONTACT } from "../../graphql/mutations/contact";
import { Data } from "../../helpers/interfaces";
import useApolloValidationErrorsToFormHook from "../../helpers/useApolloValidationErrorsToFormHook";
import TextInput from "../TextInput";
import styles from "./ContactForm.module.scss";
import Image from "next/image";
import { relative } from "path";

const ContactForm = () => {
  const { t } = useTranslation("common");

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
    reset,
  } = useForm<Data>();
  const [createContact, { loading: contactLoading, error }] =
    useMutation(CREATE_CONTACT);
  useApolloValidationErrorsToFormHook(error, setError);
  const onSubmit: SubmitHandler<Data> = (data) => {
    createContact({
      variables: {
        ...data,
      },
      onCompleted(data) {
        toast.success(t("messageSent"));
        reset();
      },
      onError(error) {
        // toast.error(error.graphQLErrors[0]?.message);
      },
    });
  };
  return (
    <div className={styles.container}>
      <div className={`container ${styles.content}`}>
        {/* <h1 className="heading--content" id={styles.partnersHeading}>
          <div className="headingIcon">
            <Image src={contactIcon} alt="partners" layout="fill"></Image>
          </div>
          {t("contactUs")}
        </h1> */}
        <div className={styles.contactUs}>
          <form
            id="contact-form"
            onSubmit={(e) => {
              clearErrors();
              handleSubmit(onSubmit)(e);
            }}
          >
            <div id={styles.name}>
              <TextInput
                register={register}
                placeholder={t("contactForm.firstname")}
                label={"first_name"}
                error={errors.first_name}
              ></TextInput>
              <TextInput
                register={register}
                placeholder={t("contactForm.lastname")}
                label={"last_name"}
                error={errors.last_name}
              ></TextInput>
            </div>
            <TextInput
              register={register}
              placeholder={t("contactForm.email")}
              label={"email"}
              type="email"
              error={errors.email}
            ></TextInput>
            <TextInput
              register={register}
              placeholder={t("contactForm.phone")}
              label={"phone"}
              error={errors.phone}
            ></TextInput>
            <TextInput
              register={register}
              placeholder={t("contactForm.subject")}
              label={"subject"}
              error={errors.subject}
            ></TextInput>
            <div
              className={`${styles.content} ${
                errors?.message?.message ? styles.invalid : ""
              }`}
            >
              <textarea
                placeholder={t("contactForm.content")}
                {...register("message")}
                rows={10}
              />
              {errors.message && (
                //@ts-ignore
                <span className={styles.error}>{errors?.message.message} </span>
              )}
            </div>
            <button
              form="contact-form"
              type="submit"
              id={styles.submitBtn}
              className="btn"
              disabled={contactLoading}
            >
              {t("button.submit")}
            </button>
          </form>
          <div className={styles.map}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1128.6987203375759!2d10.158868247590235!3d36.85583593852626!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd331110e44375%3A0xa1e5d7192b0e1b0!2sImmeuble%20El%20Ksour!5e0!3m2!1sen!2stn!4v1664203972294!5m2!1sen!2stn"
              // @ts-ignore
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ContactForm;
