import { makeVar } from "@apollo/client";

export const userVar = makeVar(null);
export const coloringSubmitted = makeVar(false);
//used to trigger the facial recognition modal only after login
export const redirectedAfterLogin = makeVar(false);
