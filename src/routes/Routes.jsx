import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/home/Home";
import NotFound from "../pages/not-found/NotFound";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardHome from "../features/dashboard/DashboardHome";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../features/auth/login/Login";
import PrivateRoutes from "./PrivateRoutes";

const router = createBrowserRouter([
    {path: '/', element: <HomeLayout/>, children: [
        {index: true, element: <Home/>}
    ]},
    {path: 'dashboard', element: <PrivateRoutes><DashboardLayout/></PrivateRoutes>, children: [
        {index: true, element: <DashboardHome/>}
    ]},
    {path: 'auth', element: <AuthLayout/>, children: [
        {path: 'login', element: <Login/>}
    ]},
    {path: '*', element: <NotFound/>},
]);

export default router;