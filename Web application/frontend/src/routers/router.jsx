import {createBrowserRouter, Routes, Route} from "react-router-dom"
import App from "../App";
import Home from "../pages/home/Home";
import CategoryPage from "../pages/category/CategoryPage";
import Search from "../pages/search/Search";
import SingleProduct from "../pages/shop/SingleProduct";
import Contact from "../pages/contact/Contact";
import Login from "../components/Login"; 
import Register from "../components/Register"; 
import Checkout from '../pages/shop/Checkout';
import OrderSuccess from '../pages/shop/OrderSuccess';
import CartNavigationPage from "../pages/cartNavigationProcessing/CartNavigationPage";
import WhyChaseCart from "../pages/why_chasecart/WhyChaseCart"; 
import Dashboard from "../pages/Dashboard";
import Profile from "../pages/Profile";
import Payments from "../pages/Payments";
import Orders from "../pages/Orders";

const router =createBrowserRouter([

    {
        path: "/",
        element: <App/>,
        children: [
            {
                path: "/",
                element: <Home/>
            },
            {
                 path: "/categories/:categoryName",
                 element: <CategoryPage/>
            },
            {
                path: "/shop",
                element: <Search/>
            },
            {
                path: "/shop/:id",
                element: <SingleProduct/>
            },
            {
                path: "/contact",
                element: <Contact/>
            },
            {
                path: "/login",
                element: <Login/>, 
            },
            {
                path: "/register",
                element: <Register/>, 
            },
            {
                path: "/checkout",
                element: <Checkout />
            },
            {
                path: "/order-success",
                element: <OrderSuccess />
            },
            {
                path: "/why_chasecart",
                element: <WhyChaseCart />
            },
            {
                path: "/cart-navigation",
                element: <CartNavigationPage />
            },
            {
                path: "/dashboard",
                element: <Dashboard />
            },
            {
                path: "/profile",
                element: <Profile />
            },
            {
                path: "/payments",
                element: <Payments />
            },
            {
                path: "/orders",
                element: <Orders />
            }

        ]
    }
]);
export default router;