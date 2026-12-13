// Converts alert/confirm calls into promises and renders one shared popup at a time.
import { useState } from "react";
import { PopupContext } from "../context/popupContext";
import PopUp from "./PopUp";

const PopupProvider = ({ children }) => {
  const [popup, setPopup] = useState(null);

  // Resolve each alert promise after the user dismisses its notice.
  const showAlert = (message, options = {}) =>
    new Promise((resolve) => {
      setPopup({
        type: "alert",
        message: String(message ?? ""),
        title: options.title || "Notice",
        confirmText: options.confirmText || "Okay",
        resolve,
      });
    });

  // Return the user's choice so destructive actions can wait for confirmation.
  const showConfirm = (message, options = {}) =>
    new Promise((resolve) => {
      setPopup({
        type: "confirm",
        message: String(message ?? ""),
        title: options.title || "Please confirm",
        confirmText: options.confirmText || "Confirm",
        cancelText: options.cancelText || "Cancel",
        resolve,
      });
    });

  const resolvePopup = (value) => {
    if (!popup) return;
    setPopup(null);
    popup.resolve(value);
  };

  return (
    <PopupContext.Provider value={{ showAlert, showConfirm }}>
      {children}
      <PopUp popup={popup} onResolve={resolvePopup} />
    </PopupContext.Provider>
  );
};

export default PopupProvider;
