import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import News from "../pages/News";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Contact from "../pages/Contact";
import NewsDetails from "../pages/NewsDetails";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/news",
                element: <News />
            },
            {
                path: "/news/:id",
                element: <NewsDetails />
            },
            {
                path: "/login",
                element: <Login />
            },
            {
                path: "/register",
                element: <Register />
            },
            {
                path: "/dashboard",
                element: <Dashboard />
            },
            {
                path: "/contact",
                element: <Contact />
            },
        ],
    },
]);

export default router;