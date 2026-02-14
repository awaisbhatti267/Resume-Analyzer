import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Components
import RouteProtector from "./component/utils/RouteProtector";

// Pages
import Homes from './Pages/Home/home';
import AboutPage from './Pages/About/About';
import SampleHome from './Pages/SampleHome/Samplehome';
import LoggedIn from './Pages/Auth/Login/Login';
import CreateAccount from './Pages/Auth/Signin/register';
import ForgetPassword from "./Pages/Auth/ForgetPass/forgetpassword";
import ResetPassword from './Pages/Auth/ResetPass/Resetpass';
import AnalzyePage from "./Pages/Analyze/AnalyzePage";

function App() {
  const router = createBrowserRouter([
    { path: '/', element: <SampleHome /> },

    // Protected routes
    {
      element: <RouteProtector />,
      children: [
        { path: '/home', element: <Homes /> },
        { path: '/About', element: <AboutPage /> },
      ]
    },

    { path: '/Analyze', element: <AnalzyePage /> },
    { path: '/Login', element: <LoggedIn /> },
    { path: '/Signup', element: <CreateAccount /> },
    { path: '/FrogotPassword', element: <ForgetPassword /> },
    { path: '/ResetPass/:token', element: <ResetPassword /> },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
