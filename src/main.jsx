import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import { CookiesProvider } from "react-cookie";
import { QueryClient, QueryClientProvider } from "react-query";
import { ReactQueryDevtools } from "react-query/devtools";
import { store, persistor } from "./store";
import router from "./routes";
import { ToastProvider } from "./context/ToastProvider";
import { PersistGate } from "redux-persist/integration/react";
import { NavigationProvider } from "./context/NavigationContext";
import { TooltipProvider } from "./components/ui";
import 'preline';
import "./index.css";
import "nprogress/nprogress.css";
import ErrorBoundary from "./HOC/ErrorBoundary";
import { AuthProvider } from "./context/AuthContext";


const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false,
            retry: false,
        },
    },
});

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Provider store={store}>
            <CookiesProvider>
                <AuthProvider>
                    <NavigationProvider>
                        <PersistGate loading={null} persistor={persistor}>
                            <QueryClientProvider client={queryClient}>
                                <ToastProvider>
                                    <TooltipProvider>
                                        <ErrorBoundary>
                                            <RouterProvider router={router} />
                                        </ErrorBoundary>
                                    </TooltipProvider>
                                </ToastProvider>
                                <ReactQueryDevtools initialIsOpen={false} />
                            </QueryClientProvider>
                        </PersistGate>
                    </NavigationProvider>
                </AuthProvider>
            </CookiesProvider>
        </Provider>
    </StrictMode>
);