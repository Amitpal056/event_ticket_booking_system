import React from "react";
import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./utils/protectedRoute";
import LoginSignUp from "./pages/LoginSignUp";
import Homepage from "./pages/Homepage";

const App = () => {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LoginSignUp/>}/>
          <Route element={<ProtectedRoute/>}>
            <Route path="/homepage" element={<Homepage/>}></Route>
          </Route>
        </Routes>
      </AuthProvider>
    </>
  );
};

export default App;
