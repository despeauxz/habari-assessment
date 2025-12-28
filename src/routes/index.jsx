import { createBrowserRouter } from "react-router-dom";
import routeMap from "./routeMap";
import App from "../App";
import Analytics from "../pages/Analytics";

function ErrorPage() {
    return (
        <>
            <div className="flex jusify-center items-center w-full min-h-[80vh]">
                <div className="w-full text-center">
                    <h1 className="border-r border-gray-200 inline-block mx-4 px-6 text-xl font-medium align-top">404</h1>
                    <div className="inline-block">
                        <h2 className="text-sm font-normal">This page could not be found.</h2>
                    </div>
                </div>
            </div>
        </>
    );
}

export const noneAuthRoutes = [
    {
        path: routeMap.base,
        index: true,
        element: <App />,
        errorElement: <ErrorPage />,
    }
];

export const authRoutes = [
    {
        path: routeMap.analytics,
        index: true,
        element: <Analytics />,
        errorElement: <ErrorPage />,
    }
];

const router = createBrowserRouter([...noneAuthRoutes, ...authRoutes]);

export default router;
