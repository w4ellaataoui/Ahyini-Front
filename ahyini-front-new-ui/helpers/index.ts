import Router from "next/router";
import { userVar } from "./../lib/apolloVars";

export const getTokenFromLocalStorage = () => {
  if (typeof window === "undefined") return "";
  return JSON.parse(localStorage.getItem("token")!);
};
export const logout = (logoutFromServer: any, client: any) => {
  logoutFromServer({
    errorPolicy: "ignore",
    onCompleted() {
      client.cache.reset();
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      userVar(null);
      Router.push("/login");
    },
  });
};
export const parseJwt = (token: string) => {
  var base64Url = token.split(".")[1];
  var base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  var jsonPayload = decodeURIComponent(
    window
      .atob(base64)
      .split("")
      .map(function (c) {
        return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
      })
      .join("")
  );

  return JSON.parse(jsonPayload);
};
export function uuidv4() {
  //@ts-ignore
  return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) =>
    (
      c ^
      (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
    ).toString(16)
  );
}
export function rgbToHex(r: number, g: number, b: number) {
  return r.toString(16) + g.toString(16) + b.toString(16);
}
export function formatDuration(seconds: number, locale: string) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds - hours * 3600) / 60);
  const hoursAbr = locale === "ar" ? "س" : "hr";
  const minsAbr = locale === "ar" ? "دق" : "mins";

  return `${hours > 0 ? `${hours} ${hoursAbr}, ` : ""} ${minutes} ${minsAbr}`;
}
