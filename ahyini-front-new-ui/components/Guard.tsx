import { useRouter } from "next/router";
import { useEffect, useMemo } from "react";
import { useQuery, useReactiveVar } from "@apollo/client";
import { GET_ME } from "../graphql/queries/auth";
import { userVar } from "../lib/apolloVars";

interface GuardProps {
  children: JSX.Element;
  excludedRoutes?: string[];
}

const Guard = ({ children }: GuardProps) => {
  const { data, refetch, loading } = useQuery(GET_ME, {
    fetchPolicy: "network-only",
    onCompleted: (data) => {
      userVar(data.me);
    },
  });
  const authenticated = useReactiveVar(userVar);
  const router = useRouter();
  const excludedRoutes = useMemo(
    () => [
      "/",
      "/about",
      "/guest",
      "/login",
      "/register",
      "/forgetPassword",
      "/evenements",
      "/evenements/[id]",
      "/competitions",
      "/competitions/[id]",
      "/jeux",
      "/jeux/[id]",
      "/coloriage",
      "/games",
      "/games/[id]",
      "/quiz",
      "/quiz/[id]",
      "/cartoons",
      "/cartoons/[id]",
      "/cartoons/category/[category]",
      "/videos",
      "/videos/[id]",
      "/404",
      "/500",
    ],
    []
  );
  //public only routes
  const publicRoutes = useMemo(
    () => ["/register", "/forgetPassword", "/login"],
    []
  );
  useEffect(() => {
    if (!excludedRoutes?.includes(router.pathname)) {
      refetch();
    }
    if (
      !loading &&
      !authenticated &&
      !excludedRoutes?.includes(router.pathname)
    ) {
      router.push("/login");
    }

    if (!loading && authenticated && publicRoutes.includes(router.pathname)) {
      router.push("/");
    }
  }, [
    router.pathname,
    authenticated,
    excludedRoutes,
    loading,
    refetch,
    // router,
  ]);

  return (
    <>
      {/* if we add !loading condition here to avoid header flicker ssr won't work
      coz first render is empty */}
      {excludedRoutes?.includes(router.pathname) ? (
        children
      ) : (
        <>{!loading && data && children}</>
      )}
    </>
  );
};

export default Guard;
