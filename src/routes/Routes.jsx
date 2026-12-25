import { createBrowserRouter } from "react-router";
import Mainlayouts from "../MainLayouts/Mainlayouts";
import Home from "../components/Home/Home";
import Coverage from "../pages/Coverage/Coverage";
import AboutsUs from "../pages/AboutsUs/AboutsUs";
import Pricing from "../pages/Pricing/Pricing";
import BeRider from "../pages/BeRider/BeRider";
import Services from "../pages/Services/Services";
import AuthLayouts from "../MainLayouts/AuthLayouts";
import Login from "../pages/Auth/Login/Login";
import Register from "../pages/Auth/Register/Register";
import PrivateRoute from "./PrivateRoute";
import Parcel from "../pages/Parcels/Parcel";
import DashboardLayout from "../MainLayouts/DashboardLayout";
import MyParcels from "../pages/Dashboard/MyParcels/MyParcels";
import Payment from "../pages/Dashboard/Payment/Payment";
import PaymentSuccess from "../pages/Dashboard/Payment/PaymentSuccess";
import PaymentCancelled from "../pages/Dashboard/Payment/PaymentCancelled";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Mainlayouts,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/services",
        Component: Services,
      },
      {
        path: "/coverage",
        Component: Coverage,
        loader: () => fetch("/serverCenter.json").then((res) => res.json()),
      },
      {
        path: "/abouts-us",
        Component: AboutsUs,
      },
      {
        path: "/pricing",
        Component: Pricing,
      },
      {
        path: "/be-rider",
        element: (
          <PrivateRoute>
            <BeRider></BeRider>
          </PrivateRoute>
        ),
      },
      {
        path: "/parcel",
        element: (
          <PrivateRoute>
            <Parcel></Parcel>
          </PrivateRoute>
        ),
        loader: () => fetch("/serverCenter.json").then((res) => res.json()),
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayouts,
    children: [
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout></DashboardLayout>
      </PrivateRoute>
    ),
    children: [
      {
        path: "my-parcels",
        Component: MyParcels,
      },
      {
        path: "payment/:parcelId",
        Component: Payment,
      },
      {
        path: "payment-success",
        Component: PaymentSuccess,
      },
      {
        path: "payment-cancelled",
        Component: PaymentCancelled,
      },
    ],
  },
]);

console.log(router);

export default router;
