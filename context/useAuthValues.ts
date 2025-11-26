import { useContext } from "react";
import { AuthContext } from "./auth-context";

export const useAuthValues = () => {
  const authContext = useContext(AuthContext);

  if (!authContext) {
    throw Error("Please use ...");
  }

  return authContext;
};
