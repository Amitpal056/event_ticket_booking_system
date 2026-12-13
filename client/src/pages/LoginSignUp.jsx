import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Eye, EyeClosed } from "lucide-react";
import { useEffect } from "react";
import { usePopup } from "../context/usePopup";

// Preserves the sliding two-panel layout while submitting credentials to auth routes.
const LoginSignUp = () => {
  const [showPass, setShowpass] = useState(false);
  const [samePass, setSamepass] = useState(true);
  const navigate = useNavigate();
  const { user, login } = useAuth();
  const { showAlert } = usePopup();

  useEffect(() => {
    if (user) {
      navigate("/homepage", { replace: true });
    }
  });
  // Controls which of the existing sign-in and sign-up panels is visible.
  const [isSignUp, setIsSignUp] = useState(false);

  // Register the submitted profile and establish the session returned by the server.
  const signUp = async (user) => {
    try {
      // Send the credentials as JSON and include cookies for the session response.
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/register`,
        {
          method: "POST",
          body: JSON.stringify(user),
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      // Read the API response so validation messages can be shown in the popup.
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (data.success) {
        await showAlert(data.message);
        login(data.user);
        return;
      }

      await showAlert(data.message);
    } catch (error) {
      await showAlert(error.message);
    }
  };

  // Authenticate an existing account and establish its cookie-backed session.
  const signIn = async (user) => {
    try {
      // Send the credentials as JSON and include cookies for the session response.
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        {
          method: "POST",
          body: JSON.stringify(user),
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      // Read the API response so authentication messages can be shown in the popup.
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      if (data.success) {
        await showAlert(data.message);
        login(data.user);
        return;
      }

      await showAlert(data.message);
    } catch (error) {
      await showAlert(error.message);
    }
  };

  // Read the named sign-in fields and pass them to the login request.
  const loginHandler = async (e) => {
    e.preventDefault();
    const user = {
      email: e.target.email.value,
      password: e.target.password.value,
    };

    await signIn(user);
  };

  // Confirm both password entries before sending the registration request.
  const signupHandler = async (e) => {
    e.preventDefault();
    if (e.target.pass1.value !== e.target.password.value) {
      setSamepass(false);
      return;
    } else {
      setSamepass(true);
    }
    const User = {
      fullname: e.target.fullname.value,
      email: e.target.email.value,
      password: e.target.password.value,
    };
    await signUp(User);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#44486d] p-4">
      <div className="relative w-full max-w-5xl min-h-[650px] bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* SIGN IN FORM */}
        <div
          className={`absolute top-0 left-0 w-full md:w-1/2 h-full flex items-center justify-center p-8 md:p-12 transition-all duration-700
          ${isSignUp ? "opacity-0 pointer-events-none" : "opacity-100 z-10"}`}
        >
          <form
            onSubmit={loginHandler}
            className="w-full max-w-md flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold mb-8">
              Sign in
            </h1>

            <input
              type="email"
              placeholder="Email"
              name="email"
              required
              className="w-full bg-gray-100 px-6 py-4 mb-5 outline-none focus:ring-2 focus:ring-orange-400"
            />

            <div className="flex relative w-full">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                name="password"
                required
                className="w-full bg-gray-100 px-6 py-4 mb-6 outline-none focus:ring-2 focus:ring-orange-400"
              />
              {showPass ?
                <Eye
                  onClick={() => {
                    setShowpass(!showPass);
                  }}
                  className="absolute top-3.5 right-2 cursor-pointer"
                  size={28}
                  color="#eb672a"
                  strokeWidth={1}
                />
              : <EyeClosed
                  onClick={() => {
                    setShowpass(!showPass);
                  }}
                  className="absolute top-3.5 right-2 cursor-pointer"
                  size={28}
                  color="#eb672a"
                  strokeWidth={1}
                />
              }
            </div>  

            <button
              onClick={() => {}}
              type="submit"
              className="bg-linear-to-r from-orange-500 to-[#a122f0] text-white font-bold px-16 py-4 rounded-full hover:scale-105 transition-transform"
            >
              SIGN IN
            </button>
          </form>
        </div>

        {/* SIGN UP FORM */}
        <div
          className={`absolute top-0 right-0 w-full md:w-1/2 h-full flex items-center justify-center p-8 md:p-12 transition-all duration-700
          ${isSignUp ? "opacity-100 z-10" : "opacity-0 pointer-events-none"}`}
        >
          <form
            onSubmit={signupHandler}
            className="w-full max-w-md flex flex-col items-center"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold mb-8">
              Create Account
            </h1>

            <input
              type="text"
              placeholder="Full Name"
              required
              name="fullname"
              className="w-full bg-gray-100 px-6 py-4 mb-4 outline-none focus:ring-2 focus:ring-orange-400"
            />

            <input
              type="email"
              placeholder="Email"
              required
              name="email"
              className="w-full bg-gray-100 px-6 py-4 mb-4 outline-none focus:ring-2 focus:ring-orange-400"
            />
            <div className="relative w-full">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                required
                name="pass1"
                minLength={8}
                className="w-full bg-gray-100 px-6 py-4 mb-4 outline-none focus:ring-2 focus:ring-orange-400"
              />
              {showPass ?
                <Eye
                  onClick={() => {
                    setShowpass(!showPass);
                  }}
                  className="absolute top-3.5 right-2 cursor-pointer"
                  size={28}
                  color="#eb672a"
                  strokeWidth={1}
                />
              : <EyeClosed
                  onClick={() => {
                    setShowpass(!showPass);
                  }}
                  className="absolute top-3.5 right-2 cursor-pointer"
                  size={28}
                  color="#eb672a"
                  strokeWidth={1}
                />
              }
            </div>

            <div className="w-full relative mb-6  ">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Confirm Password"
                required
                name="password"
                minLength={8}
                className="w-full bg-gray-100 px-6 py-4  outline-none focus:ring-2 focus:ring-orange-400"
              />
              {samePass ?
                ""
              : <p className="text-red-400 ">Password should be same</p>}
              {showPass ?
                <Eye
                  onClick={() => {
                    setShowpass(!showPass);
                  }}
                  className="absolute top-3.5 right-2 cursor-pointer"
                  size={28}
                  color="#eb672a"
                  strokeWidth={1}
                />
              : <EyeClosed
                  onClick={() => {
                    setShowpass(!showPass);
                  }}
                  className="absolute top-3.5 right-2 cursor-pointer"
                  size={28}
                  color="#eb672a"
                  strokeWidth={1}
                />
              }
            </div>

            <button
              type="submit"
              className="bg-linear-to-r from-orange-500 to-[#a122f0] text-white font-bold px-16 py-4 rounded-full hover:scale-105 transition-transform"
            >
              SIGN UP
            </button>
          </form>
        </div>

        {/* SLIDING OVERLAY */}
        <div
          className={`hidden md:flex absolute top-0 left-1/2 w-1/2 h-full z-20
          bg-linear-to-br from-[#222536] to-[#5438f7]
          items-center justify-center text-white text-center
          transition-transform duration-700 ease-in-out
          ${isSignUp ? "-translate-x-full" : "translate-x-0"}`}
        >
          <div className="px-10 lg:px-16 flex flex-col items-center">
            {!isSignUp ?
              <>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-8">
                  Hello, Friend!
                </h1>

                <p className="text-lg md:text-xl leading-relaxed mb-12">
                  Enter your personal details and start your journey with us
                </p>

                <button
                  onClick={() => {
                    setIsSignUp(true);
                    setShowpass(false);
                  }}
                  className="border-2 border-white rounded-full px-16 py-4 font-bold hover:bg-white hover:text-red-500 transition"
                >
                  SIGN UP
                </button>
              </>
            : <>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-8">
                  Welcome Back!
                </h1>

                <p className="text-lg md:text-xl leading-relaxed mb-12">
                  Already have an account? Sign in and continue your journey
                  with us.
                </p>

                <button
                  onClick={() => {
                    setIsSignUp(false);
                    setShowpass(false);
                  }}
                  className="border-2 border-white rounded-full px-16 py-4 font-bold hover:bg-white hover:text-red-500 transition"
                >
                  SIGN IN
                </button>
              </>
            }
          </div>
        </div>

        {/* MOBILE SWITCH BUTTON */}
        <div className="md:hidden absolute bottom-3 left-0 w-full z-30 text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-red-500 font-semibold underline"
          >
            {isSignUp ?
              "Already have an account? Sign in"
            : "New here? Create an account"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginSignUp;
