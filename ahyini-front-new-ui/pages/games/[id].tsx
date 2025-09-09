import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import dynamic from "next/dynamic";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { Suspense, useEffect, useState } from "react";
import { useQuery, useReactiveVar } from "@apollo/client";
import ErrorBoundary from "../../components/ErrorBoundary";
import { GET_GAME } from "../../graphql/queries/games";
import { userVar } from "../../lib/apolloVars";
import spinner from "../../public/img/spinner.gif";

const ErrorComponent = () => <p>oops... this failed to load</p>;
ErrorComponent.displayName = "ErrorComponent";

const getDynamicComponent = (id: any) =>
  dynamic(
    () =>
      import(`../../components/${id}/index.tsx`).catch((err) => {
        return <ErrorComponent />;
      }),
    {
      suspense: true,
    }
  );
const Game = () => {
  const router = useRouter();
  const user = useReactiveVar(userVar);
  const { t } = useTranslation("common");
  const [ImportedGame, setImportedGame] = useState<any>("");
  const { data, loading } = useQuery(GET_GAME, {
    variables: {
      identifier: router.query.id,
    },
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    const DynamicGame = getDynamicComponent(router.query.id);
    setImportedGame(DynamicGame);
  }, [data, router.query.id]);

  return (
    <>
      <Head>
        <title>
          {router.locale === "ar" ? `لعبة | أحييني` : `Jeu | Ahyini`}
        </title>
      </Head>
      <main className={`container `}>
        {loading ? (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        ) : (
          <>
            {data?.gameByIdentifier.restricted && (
              <div className="restrictedContent">
                <Link href={user ? "/offers" : "/guest"}>
                  {t("restrictedContent")}
                </Link>
              </div>
            )}
            {data && !data.gameByIdentifier.restricted && (
              <Suspense fallback={null}>
                {
                  <ErrorBoundary>
                    <ImportedGame id={data.gameByIdentifier.id}></ImportedGame>
                  </ErrorBoundary>
                }
              </Suspense>
            )}
            <Link href={"/games"}>
              <button
                className="btn"
                style={{
                  minWidth: "280px",
                  padding: "15px 20px",
                  width: "auto",
                }}
              >
                {t("button.backToGames")}
              </button>
            </Link>
          </>
        )}
      </main>
    </>
  );
};
export async function getServerSideProps({ locale }: { locale: string }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
    },
  };
}
export default Game;
