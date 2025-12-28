import { motion } from "framer-motion";
import { AlertCircle, Loader2 } from "lucide-react";

const NetworkError = ({ onRetry }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-auto mt-20"
    >
        <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <AlertCircle className="text-red-600" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Connection Error</h3>
            <p className="text-gray-600 mb-6">
                Unable to connect to the server. Please check your internet connection and try again.
            </p>
            <button
                onClick={onRetry}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
                <Loader2 size={16} />
                Retry Connection
            </button>
        </div>
    </motion.div>
);

export default NetworkError;
