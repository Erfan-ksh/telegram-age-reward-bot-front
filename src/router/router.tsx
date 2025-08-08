import { createBrowserRouter } from "react-router-dom";

import Layout from "../pages/Layout";
import HomePage from "../pages/HomePage";
import FriendsPage from "../pages/FriendsPage";
import AirDrop from "../pages/AirDrop";
import ClaimPage from "../pages/ClaimPage";
import RankingPage from "../pages/RankingPage";
import SignUp from "../pages/SignUp";
import WithdrawPage from "../pages/WithdrawPage";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <HomePage />
      },
      {
        path: "/airdrop",
        element: <AirDrop />
      },
      {
        path: "/claim",
        element: <ClaimPage />
      },
      {
        path: "/friends",
        element: <FriendsPage />
      },
      {
        path: "/ranking",
        element: <RankingPage />
      },
      {
        path: "/signup",
        element: <SignUp />
      },
      {
        path: "/withdraw",
        element: <WithdrawPage />
      },
      {
        path: "*",
        element: <HomePage />,
      },
    ]
  },
]);

export default router;