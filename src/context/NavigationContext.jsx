import { createContext, useContext, useState } from "react";

const NavigationContext = createContext();

export const NavigationProvider = ({ children }) => {
    const [pendingNavigation, setPendingNavigation] = useState(null);
    const [showPrompt, setShowPrompt] = useState(false);

    const confirmNavigation = () => {
        if (pendingNavigation) {
            pendingNavigation.retry();
            setPendingNavigation(null);
        }
        setShowPrompt(false);
    };

    const cancelNavigation = () => {
        setPendingNavigation(null);
        setShowPrompt(false);
    };

    return (
        <NavigationContext.Provider
            value={{ showPrompt, setShowPrompt, setPendingNavigation, confirmNavigation, cancelNavigation }}
        >
            {children}
        </NavigationContext.Provider>
    );
};

export const useNavigationPrompt = () => useContext(NavigationContext);
