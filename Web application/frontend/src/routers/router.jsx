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
<<<<<<< HEAD
import CartNavigationPage from "../pages/cartNavigationProcessing/CartNavigationPage";
import WhyChaseCart from "../pages/why_chasecart/WhyChaseCart"; 
=======
import Dashboard from "../pages/Dashboard";
import PrivateRoute from "../components/PrivateRoute";
import Payment from "../pages/Payment";
import Profile from "../pages/Profile";
import Orders from "../pages/Orders";
>>>>>>> a05f0ba (Ajout des dernières modifications (Dashboard, Navbar, Auth, etc.))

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
                path: "/dashboard",
                element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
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
<<<<<<< HEAD
                path: "/why-chasecart",
                element: <WhyChaseCart />
            },
            {
                path: "/cart-navigation",
                element: <CartNavigationPage />
=======
                path: "/payment",
                element: <Payment />    
            },
            {
                path: "/profile",
                element: <Profile />    
            },
            {
                path: "/orders",
                element: <Orders /> 
>>>>>>> a05f0ba (Ajout des dernières modifications (Dashboard, Navbar, Auth, etc.))
            }
        ]
    }
]);
export default router;