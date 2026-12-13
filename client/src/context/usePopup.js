// Gives components access to the app-wide alert and confirmation dialogs.
import { useContext } from "react";
import { PopupContext } from "./popupContext";

export const usePopup = () => {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error("usePopup must be used inside PopupProvider");
  }
  return context;
};
