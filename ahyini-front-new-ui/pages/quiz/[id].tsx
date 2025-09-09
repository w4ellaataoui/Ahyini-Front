import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useMutation, useQuery, useReactiveVar } from "@apollo/client";
import ConfirmActionModal from "../../components/ConfirmActionModal";
import Modal from "../../components/Modal";
import Quiz from "../../components/QuizComponent/Quiz";
import { QUIZ_RESULTS } from "../../graphql/mutations/games";
import { GET_QUIZ } from "../../graphql/queries/games";
import { userVar } from "../../lib/apolloVars";
import closeIcon from "../../public/img/close-filled.png";
import quizIcon from "../../public/img/quizz.png";
import spinner from "../../public/img/spinner.gif";
import styles from "../../styles/QuizPage.module.scss";

const QuizPage = () => {
  const router = useRouter();
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("quiz");
  const [timeSpent, setTimeSpent] = useState(0);
  const [submitResults] = useMutation(QUIZ_RESULTS);
  const [userResponses, setUserResponses] = useState<any>([]);
  const [quiz, setQuiz] = useState<any>(null);
  const [isConfirmLeaveModalOpen, setIsConfirmLeaveModalOpen] = useState(false);
  const authenticated = useReactiveVar(userVar);
  const [notCompleted, setNotCompleted] = useState(true);
  const [userRequestedURL, setUserRequestedURL] = useState("");
  const [confirmLeave, setConfirmLeave] = useState(false);
  const { data, loading } = useQuery(GET_QUIZ, {
    variables: {
      id: router.query.id,
    },
    onCompleted: (data) => {
      const quiz = {
        quizTitle: data.quizQuestions.title,
        quizSynopsis: `${t2("synopsis")}`,
        nrOfQuestions: `${data.quizQuestions.questions.length}`,
        appLocale: {
          landingHeaderText: `<questionLength> ${t2("questions")}`,
          question: `${t2("question")}`,
          startQuizBtn: `${t2("start")}`,
          resultFilterAll: `${t2("all")}`,
          resultFilterCorrect: `${t2("correct")}`,
          resultFilterIncorrect: `${t2("incorrect")}`,
          prevQuestionBtn: `${t2("prev")}`,
          nextQuestionBtn: `${t2("next")}`,
          resultPageHeaderText: `${t2("resultText")}`,
        },
        questions: data.quizQuestions.questions.map((question: any) => {
          return {
            id: question.id,
            question: question.question,
            questionType: "text",
            answerSelectionType: "single",
            answers: question.responses.map(
              (response: any) => response.response
            ),
            correctAnswer:
              question.responses.findIndex((answer: any) => answer.correct) + 1,
            responsesIds: question.responses.map(
              (response: any) => response.id
            ),
          };
        }),
      };
      setQuiz(quiz);
    },
  });
  const onQuizCompleted = (result: any) => {
    setNotCompleted(false);
    submitResults({
      variables: {
        quiz_id: data.quizQuestions.id,
        responses: userResponses,
        duration: timeSpent,
      },
      onCompleted: (data) => {
        toast.success(data.playQuiz);
      },
    });
  };
  const onQuestionSubmit = (result: any) => {
    //to prevent a bug when clicking previous btn
    if (!result.question) return;
    setUserResponses((prev: any) => {
      let currentResponses = [...prev];
      currentResponses[result.currentQuestionIdx] = {
        question_id: result.question.id,
        response_id: result.question.responsesIds[result.userAnswer.at(-1) - 1],
      };
      return currentResponses;
    });
  };
  const beforeUnloadHandler = (e: BeforeUnloadEvent) => {
    //message no longer customizable
    (e || window.event).returnValue = "";
    return ""; // Gecko + Webkit, Safari, Chrome etc.
  };
  const beforeRouteHandler = (url: string) => {
    if (confirmLeave || url === router.pathname) return;
    setIsConfirmLeaveModalOpen(true);
    setUserRequestedURL(url);
    throw `Route change to "${url}" was aborted (this error can be safely ignored). `;
  };

  const leaveQuiz = () => {
    setConfirmLeave(true);
    router.push(userRequestedURL);
  };

  useEffect(() => {
    let intervalId = setInterval(() => {
      setTimeSpent((time) => time + 1);
    }, 1000);

    if (notCompleted && !data?.quizQuestions?.restricted && !confirmLeave) {
      window.addEventListener("beforeunload", beforeUnloadHandler);
      router.events.on("routeChangeStart", beforeRouteHandler);
    } else {
      window.removeEventListener("beforeunload", beforeUnloadHandler);
      router.events.off("routeChangeStart", beforeRouteHandler);
      clearInterval(intervalId);
    }
    return () => {
      window.removeEventListener("beforeunload", beforeUnloadHandler);
      router.events.off("routeChangeStart", beforeRouteHandler);
      clearInterval(intervalId);
    };
  }, [notCompleted, confirmLeave, data]);

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? ` إختبار | أحييني` : `Quiz | Ahyini`}
        </title>
      </Head>
      <main className={`container`}>
        <div className={` ${styles.quizCard}`}>
          <span
            className={styles.cancelIcon}
            onClick={() => router.push("/quiz")}
          >
            <Image
              src={closeIcon}
              layout={"fill"}
              objectFit="scale-down"
            ></Image>
          </span>
          <h1 className="heading--content" style={{ marginBottom: "40px" }}>
            <div className="headingIcon">
              <Image src={quizIcon} layout="fill" objectFit="fill"></Image>
            </div>
            {t2("quiz")}
          </h1>
          {loading ? (
            <div className="spinner">
              <Image src={spinner} alt="spinner"></Image>
            </div>
          ) : (
            <>
              {data?.quizQuestions.restricted && (
                <div className="restrictedContent">
                  <Link href={authenticated ? "/offers" : "/guest"}>
                    {t("restrictedContent")}
                  </Link>
                </div>
              )}
              {!data?.quizQuestions.restricted && quiz && (
                <>
                  <p className={styles.quizTitle}>{data.quizQuestions.title}</p>
                  <Quiz
                    quiz={quiz}
                    onComplete={onQuizCompleted}
                    shuffle={true}
                    //We need this to be true
                    revealAnswerOnSubmit={true}
                    allowNavigation={true}
                    onQuestionSubmit={onQuestionSubmit}
                  />
                </>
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
                    promptText={t2("confirmCancel")}
                    warningText={t("quizUnfinished")}
                    action={leaveQuiz}
                    setModalState={setIsConfirmLeaveModalOpen}
                  ></ConfirmActionModal>
                </Modal>
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
};
export async function getServerSideProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common", "quiz"])),
    },
  };
}
export default QuizPage;
