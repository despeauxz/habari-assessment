import React from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const EmailCard = ({ email }) => {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const hours = Math.floor(diff / 3600000);
        
        if (hours < 1) return 'Just now';
        if (hours < 24) return `${hours}h ago`;
        return date.toLocaleDateString();
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`bg-white rounded-lg p-4 shadow-sm border transition-all cursor-pointer ${
                email?.isRead ? 'border-gray-200' : 'border-blue-200 bg-blue-50'
            }`}
        >
            <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-medium ${
                    email?.priority === 'high' ? 'bg-red-500' : 
                    email?.priority === 'low' ? 'bg-gray-400' : 'bg-blue-500'
                }`}>
                    {email?.from[0].toUpperCase()}
                </div>
                
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className={`font-medium truncate ${
                            email?.isRead ? 'text-gray-700' : 'text-gray-900'
                        }`}>
                            {email?.from}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-gray-500 whitespace-nowrap">
                            <Clock size={12} />
                            {formatDate(email?.createdAt)}
                        </div>
                    </div>
                    
                    <p className={`font-medium text-sm mb-1 truncate ${
                        email?.isRead ? 'text-gray-600' : 'text-gray-900'
                    }`}>
                        {email?.subject}
                    </p>
                    
                    <p className="text-sm text-gray-500 line-clamp-2">
                        {email?.body}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                            email?.labels?.includes("Work") ? 'bg-purple-100 text-purple-700' :
                            email?.labels?.includes("Personal") ? 'bg-green-100 text-green-700' :
                            email?.labels?.includes("Updates") ? 'bg-blue-100 text-blue-700' :
                            'bg-orange-100 text-orange-700'
                        }`}>
                            {email?.labels[0]}
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default EmailCard;
