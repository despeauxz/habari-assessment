import React, { createContext, useContext, useState, useCallback } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const ToastContext = createContext();

const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
};

const positions = {
    "top-right": "top-6 right-6",
    "top-left": "top-6 left-6",
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6",
    "top-center": "top-6 left-1/2 -translate-x-1/2",
    "bottom-center": "bottom-6 left-1/2 -translate-x-1/2",
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const showToast = useCallback(({ message, type = "success", position = "bottom-right", duration = 5000 }) => {
        const id = Date.now();
        const toast = { id, message, type, position };

        setToasts((prev) => [...prev, toast]);

        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, duration);
    }, []);

    const dismissToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            {Object.keys(positions).map((posKey) => (
                <div key={posKey} className={`fixed z-50 ${positions[posKey]} space-y-2`}>
                    <AnimatePresence>
                        {toasts
                            .filter((toast) => toast.position === posKey)
                            .map((toast) => (
                                <motion.div
                                    key={toast.id}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    variants={variants}
                                    transition={{ duration: 0.3 }}
                                    className={`relative flex items-center justify-between gap-4 px-6 py-4 rounded-[8px] text-white shadow-lg min-w-[300px] ${
                                        {
                                        success: "bg-green-600",
                                        error: "bg-[#bb3643]",
                                        info: "bg-blue-600",
                                        warning: "bg-yellow-500",
                                        dark: "bg-gray-800",
                                        }[toast.type]
                                    }`}
                                >
                                    <span className="flex-1">{toast.message}</span>
                                    <button
                                        onClick={() => dismissToast(toast.id)}
                                        className="text-white text-sm hover:opacity-70 transition-opacity"
                                        aria-label="Dismiss toast"
                                    >
                                        <X className="size-4" />
                                    </button>
                                </motion.div>
                            ))}
                    </AnimatePresence>
                </div>
        ))}
        </ToastContext.Provider>
    );
};

export const useToast = () => useContext(ToastContext);
