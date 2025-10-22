import { RouterProvider, createBrowserRouter, Navigate } from "react-router-dom";
import Dashboard from "./Pages/dashboard/Dashboard";
import Navbar from "./Components/Navbar";
import MainWrapper from "./layouts/MainWrapper";
import Login from "./Pages/login/login";
import './App.css'
import Register from "./Pages/login/register";
import CheckoutForm from "./Pages/checkout/checkout";
import Cart from "./Pages/cart/Cart";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <MainWrapper />,
      children: [
        {
          path: "login",
          element: <>
            <Navbar />
            <Login />
          </>
        },
        {
          path: "register",
          element: <>
            <Navbar />
            <Register />
          </>
        },
        {
          path: "dashboard",
          element: <Navigate to="/dashboard/1" replace />
        },
        {
          path: "dashboard/:page",
          element: <>
            <Navbar />
            <Dashboard />
          </>
        },
        {
          path: "checkout",
          element: <>
            <Navbar />
            < CheckoutForm />
          </>
        },
        {
          path: "checkout/:id",
          element: <>
            <Navbar />
            < CheckoutForm />
          </>
        },
        {
          path: "cart",
          element: <>
            <Navbar />
            < Cart />
          </>
        },
        {
          path: "dashboard/1",
          element: <>
            <Navbar />
            <Dashboard />
          </>
        },
      ],
    },
    // {
    //   path: "/dashboard",
    //   element: <MainWrapper />,
    //   children: [
    //     {
    //       path: "",
    //       element: <>
    //         <Navbar />
    //         <Dashboard />
    //       </>
    //     },
    //   ],
    // },

    // {
    //   path: "/dashboard",
    //   element: <Navbar />,
    //   children: [
    //     {
    //       path: "",
    //       element: <Dashboard />,
    //     },
    //   ],
    // },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
    },
  }
);

const App: React.FC = () => {
  return (
    <>

      <RouterProvider
        router={router}
        future={{
          v7_startTransition: true,
        }}
      />
    </>
  );
};

export default App;
