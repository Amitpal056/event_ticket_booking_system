import React from "react";
import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./utils/protectedRoute";

const App = () => {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route element={<ProtectedRoute/>}>
           
          </Route>
        </Routes>
      </AuthProvider>
    </>
  );
};

export default App;
