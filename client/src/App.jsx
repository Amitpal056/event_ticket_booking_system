// Defines the application's routes and provides authentication and dialog state to each page.
import { Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import PopupProvider from "./components/PopupProvider";
import ProtectedRoute from "./utils/protectedRoute";
import LoginSignUp from "./pages/LoginSignUp";
import Homepage from "./pages/Homepage";

const App = () => {
  return (
    <>
      <PopupProvider>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<LoginSignUp/>}/>
            <Route element={<ProtectedRoute/>}>
              <Route path="/homepage" element={<Homepage/>}></Route>
            </Route>
          </Routes>
        </AuthProvider>
      </PopupProvider>
    </>
  );
};

export default App;
