import { useContext } from "react";
import { AuthActionsContext } from "./auth-context";

export const useAuthActions = () => {
  const authActionsContext = useContext(AuthActionsContext);
  if (!authActionsContext) {
    throw Error("Please use ...");
  }
  return authActionsContext;
};
