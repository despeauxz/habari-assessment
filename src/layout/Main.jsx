import React, { useState } from "react"
import { Button, Card, Input, Avatar, AvatarImage, AvatarFallback, Popover, PopoverTrigger, PopoverContent, ScrollArea, Badge, Separator } from "@/components/ui"
import { useGetData } from "../api/queries"
import { HelpCircle, ChevronRight, ChevronDown, X, Squirrel, Menu, Search, Settings, MessageSquare, ShoppingCart, Bell, Check, Trash2 } from "lucide-react";
import { getInitials, iconMap } from "../lib/utils";
import NetworkError from "../components/NetworkError";
import { useAuth } from "../context/AuthContext";
import moment from "moment";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const SidebarItem = ({
    path,
    icon,
    label,
    badge,
    children,
    isActive,
    isExpanded = false,
}) => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(isExpanded);
    const Icon = iconMap[icon] ?? HelpCircle

    const expandable = Boolean(children && children.length)

    const handleClick = () => {
        if (path) {
            navigate?.(path);
        } else {
            navigate?.("/");
        }

        if (expandable) {
            setIsOpen(prev => !prev)
        }
    }

    return (
        <>
            <div
                className={`flex items-center justify-between px-4 py-2.5 cursor-pointer transition-all duration-200 hover:bg-gray-100 ${
                    isActive ? "bg-white border border-gray-200 rounded-lg mx-2" : ""
                }`}
                onClick={handleClick}
            >
                <div className="flex items-center gap-2.5">
                    <Icon size={16} className="text-gray-700" />
                    <span className="text-sm font-medium text-gray-800">
                        {label}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    {badge && (
                        <Badge variant="secondary" className="text-xs">
                            {badge}
                        </Badge>
                    )}

                    {expandable &&
                        (isOpen ? (
                            <ChevronDown size={16} className="text-gray-500" />
                        ) : (
                            <ChevronRight size={16} className="text-gray-500" />
                        ))}
                </div>
            </div>

            {expandable && isOpen && (
                <div className="ml-6 mt-1 space-y-1">
                    {children.map(item => (
                        <SidebarItem
                            key={item.id}
                            icon={item.icon}
                            label={item.name}
                            badge={item.badge}
                            isActive={item.isActive}
                            children={item.children}
                        />
                    ))}
                </div>
            )}
        </>
    )
}

const UserAvatarPopover = ({ user }) => {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <button className="rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200">
                    <Avatar className="h-8 w-8 cursor-pointer">
                        <AvatarImage src="/avatars/6.jpeg" alt={user?.name} />
                        <AvatarFallback>
                            {getInitials(user?.name)}
                        </AvatarFallback>
                    </Avatar>
                </button>
            </PopoverTrigger>

            <PopoverContent
                align="end"
                className="w-56 p-2"
            >
                <div className="px-2 py-1.5">
                    <p className="text-sm font-medium leading-none">
                        {user?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        {user?.email}
                    </p>
                </div>

                <Separator className="my-2" />

                <div className="space-y-1">
                    <button className="w-full text-left text-sm px-2 py-1.5 text-sm rounded-md hover:bg-accent">
                        Profile
                    </button>

                    <button className="w-full text-left text-sm px-2 py-1.5 text-sm rounded-md hover:bg-accent">
                        Settings
                    </button>

                    <Separator className="my-1" />

                    <button
                        className="w-full text-left px-2 py-1.5 text-sm rounded-md text-red-600 hover:bg-red-50"
                        onClick={() => {
                            localStorage.clear();
                            Cookies.remove("userData");
                            window.location.replace("/");
                        }}
                    >
                        Logout
                    </button>
                </div>
            </PopoverContent>
        </Popover>
    );
};

const NotificationItem = ({ notification, onMarkAsRead, onDelete }) => {
    const getNotificationIcon = (type) => {
        switch (type) {
            case 'message':
                return <MessageSquare size={18} className="text-blue-500" />;
            case 'alert':
                return <Bell size={18} className="text-orange-500" />;
            case 'success':
                return <Check size={18} className="text-green-500" />;
            default:
                return <Bell size={18} className="text-gray-500" />;
        }
    };

    return (
        <div 
            className={`p-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                !notification.isRead ? 'bg-blue-50/30' : ''
            }`}
        >
            <div className="flex gap-3">
                <div className="flex-shrink-0 mt-1">
                    {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                        <p className={`text-sm ${!notification.isRead ? 'font-semibold text-gray-900' : 'font-medium text-gray-700'}`}>
                            {notification.title}
                        </p>
                        {!notification.isRead && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1.5" />
                        )}
                    </div>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                        {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">
                            {moment(notification.timestamp).fromNow()}
                        </span>
                        <div className="flex items-center gap-1">
                            {!notification.isRead && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-6 px-2 text-xs"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onMarkAsRead?.(notification.id);
                                    }}
                                >
                                    <Check size={14} className="mr-1" />
                                    Mark read
                                </Button>
                            )}
                            <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 px-2 text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDelete?.(notification.id);
                                }}
                            >
                                <Trash2 size={14} />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const NotificationsPopover = () => {
    const { data, isLoading, error, refetch } = useGetData(
        "/notifications/notifications",
        ["notifications"]
    );

    const notifications = data?.data || [];
    const unreadCount = notifications.filter(n => !n.isRead).length;

    const handleMarkAsRead = (notificationId) => {
        // Implement mark as read API call here
        console.log('Mark as read:', notificationId);
        // After successful API call, refetch notifications
        // refetch();
    };

    const handleDelete = (notificationId) => {
        // Implement delete notification API call here
        console.log('Delete notification:', notificationId);
        // After successful API call, refetch notifications
        // refetch();
    };

    const handleMarkAllAsRead = () => {
        // Implement mark all as read API call here
        console.log('Mark all as read');
        // After successful API call, refetch notifications
        // refetch();
    };

    const handleClearAll = () => {
        // Implement clear all notifications API call here
        console.log('Clear all notifications');
        // After successful API call, refetch notifications
        // refetch();
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 relative">
                    <Bell size={20} />
                    {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 text-white text-xs font-semibold rounded-full flex items-center justify-center px-1">
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-96 p-0" align="end">
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                    <div>
                        <h3 className="font-semibold text-gray-900">Notifications</h3>
                        {unreadCount > 0 && (
                            <p className="text-xs text-gray-600 mt-0.5">
                                You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
                            </p>
                        )}
                    </div>
                    <div className="flex items-center gap-1">
                        {unreadCount > 0 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-xs h-7"
                                onClick={handleMarkAllAsRead}
                            >
                                Mark all read
                            </Button>
                        )}
                    </div>
                </div>

                {error ? (
                    <div className="p-8 text-center">
                        <p className="text-sm text-gray-600 mb-3">Failed to load notifications</p>
                        <Button size="sm" onClick={() => refetch()}>
                            Retry
                        </Button>
                    </div>
                ) : isLoading ? (
                    <div className="p-8 text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto" />
                        <p className="text-sm text-gray-600 mt-3">Loading notifications...</p>
                    </div>
                ) : notifications.length === 0 ? (
                    <div className="p-8 text-center">
                        <Bell size={48} className="text-gray-300 mx-auto mb-3" />
                        <p className="text-sm font-medium text-gray-900 mb-1">No notifications</p>
                        <p className="text-xs text-gray-600">You're all caught up!</p>
                    </div>
                ) : (
                    <>
                        <ScrollArea className="h-[400px]">
                            {notifications.map((notification) => (
                                <NotificationItem
                                    key={notification.id}
                                    notification={notification}
                                    onMarkAsRead={handleMarkAsRead}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </ScrollArea>
                        {notifications.length > 0 && (
                            <div className="p-3 border-t border-gray-200">
                                <Button
                                    variant="ghost"
                                    className="w-full text-sm text-red-600 hover:text-red-700 hover:bg-red-50"
                                    onClick={handleClearAll}
                                >
                                    <Trash2 size={16} className="mr-2" />
                                    Clear all notifications
                                </Button>
                            </div>
                        )}
                    </>
                )}
            </PopoverContent>
        </Popover>
    );
};

const Main = ({ children }) => {
    const { user } = useAuth();
    const [mainSidebarOpen, setMainSidebarOpen] = useState(false);
    const [emailSidebarOpen, setEmailSidebarOpen] = useState(false);
    const { data, error } = useGetData("/navigation/items", ["navigations"]);
    const navigations = data?.data || [];

    const handleNavigate = (path) => {
        // Navigation logic would go here
        console.log('Navigate to:', path);
    };

    if (error) {
        return <NetworkError onRetry={() => window.location.reload()} />;
    }

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            {(mainSidebarOpen || emailSidebarOpen) && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={() => {
                        setMainSidebarOpen(false);
                        setEmailSidebarOpen(false);
                    }}
                />
            )}

            {/* Main Sidebar */}
            <div className={`
                fixed lg:relative inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 flex flex-col
                transform transition-transform duration-300 ease-in-out
                ${mainSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <div className="p-4 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-gray-900 flex items-center gap-x-2">
                        <Squirrel className="size-4" /> Habari Pay
                    </h1>
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="lg:hidden"
                        onClick={() => setMainSidebarOpen(false)}
                    >
                        <X size={20} />
                    </Button>
                </div>
                
                <div className="flex-1 overflow-y-auto">
                    {navigations?.map((nav) => (
                        <SidebarItem
                            key={nav?.id}
                            path={nav?.path}
                            icon={nav?.icon}
                            label={nav?.name}
                            children={nav?.children}
                            isExpanded={nav?.isExpanded}
                        />
                    ))}
                </div>

                {/* Upgrade Section */}
                <div className="p-4 border-t border-gray-200">
                    <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-4">
                        <h3 className="font-semibold mb-2">Upgrade to Pro</h3>
                        <p className="text-xs text-gray-300 mb-3">
                            Are you looking for more features? Check out our Pro version.
                        </p>
                        <Button className="w-full bg-lime-400 hover:bg-lime-500 text-gray-900 font-medium text-sm">
                            → Upgrade Now
                        </Button>
                    </Card>
                </div>
            </div>

            <div className="flex-1 flex flex-col">
                <div className="bg-white border-b border-gray-200 px-3 md:px-6 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 md:gap-4 flex-1">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            className="lg:hidden"
                            onClick={() => setMainSidebarOpen(true)}
                        >
                            <Menu size={20} />
                        </Button>
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <Input 
                                placeholder="Search..." 
                                className="pl-10 w-full bg-white border-gray-300"
                            />
                        </div>
                    </div>
                
                    <div className="flex items-center gap-1 md:gap-3">
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 hidden sm:flex">
                            <Settings size={20} />
                        </Button>
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 hidden sm:flex">
                            <MessageSquare size={20} />
                        </Button>
                        <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-100 relative">
                            <ShoppingCart size={20} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
                        </Button>
                        
                        {/* Notifications Popover */}
                        <NotificationsPopover />
                        
                        <UserAvatarPopover user={user} />
                    </div>
                </div>
                {children}
            </div>
        </div>
    );
};

export default Main;