import React, { useState } from "react";
import moment from "moment";
import { Input, Button, Checkbox, Skeleton, Badge, ScrollArea, Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui";
import { motion, AnimatePresence } from "framer-motion";
import { useGetData } from "../api/queries";
import { useDebounce } from "../hooks/useDebounce";
import { 
    Star, RefreshCw, Menu, Inbox, Search, Filter, Mail, Send, Trash2, Tag, 
    ChevronLeft, ChevronRight, AlertCircle, X, FileText, Calendar, Paperclip, MailOpen
} from "lucide-react";
import NetworkError from "../components/NetworkError";
import Main from "../layout/Main";

// Loading Skeleton Component
const EmailSkeleton = () => (
    <div className="flex items-center gap-4 px-6 py-4 border-b border-gray-200">
        <Skeleton className="w-4 h-4" />
        <Skeleton className="w-5 h-5" />
        <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-full max-w-md" />
        </div>
        <Skeleton className="h-3 w-16" />
    </div>
);

// Email Detail Skeleton
const EmailDetailSkeleton = () => (
    <div className="space-y-6 p-6">
        <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <div className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-3 w-32" />
                </div>
            </div>
        </div>
        <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
        </div>
    </div>
);

const EmptyState = ({ type = 'default', onClearFilters }) => {
    const states = {
        default: {
            icon: Inbox,
            title: 'Your inbox is empty',
            description: 'When you receive emails, they will appear here.',
            action: null
        },
        search: {
            icon: Search,
            title: 'No emails found',
            description: 'Try adjusting your search terms or filters.',
            action: 'Clear search'
        },
        filter: {
            icon: Filter,
            title: 'No emails match this filter',
            description: 'Try selecting a different category or clear the filter.',
            action: 'Clear filters'
        },
        allRead: {
            icon: Mail,
            title: 'All caught up!',
            description: "You've read all your emails. Great job staying organized!",
            action: null
        },
        notFound: {
            icon: MailOpen,
            title: 'Email not found',
            description: 'This email may have been deleted or moved.',
            action: null
        }
    };

    const state = states[type] || states.default;
    const IconComponent = state.icon;

    return (
        <div className="flex flex-col items-center justify-center h-full min-h-[400px] px-4 py-12">
            <div className="flex flex-col items-center max-w-md text-center">
                <div className="mb-6 p-6 bg-gray-100 rounded-full">
                    <IconComponent size={48} className="text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {state.title}
                </h3>
                <p className="text-sm text-gray-600 mb-6">
                    {state.description}
                </p>
                {state.action && onClearFilters && (
                    <Button onClick={onClearFilters}>{state.action}</Button>
                )}
            </div>
        </div>
    );
};

// Email Viewer Component
const EmailViewer = ({ emailId, isOpen, onClose }) => {
    const { data, isLoading, error } = useGetData(
        `/emails/${emailId}`,
        ['email', emailId],
        { enabled: isOpen && !!emailId }
    );

    const email = data?.data;

    return (
        <AnimatePresence mode="wait">
            {isOpen && (
                <motion.div
                    key={emailId}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <Sheet open={isOpen} onOpenChange={onClose}>
                        <SheetContent
                            side="right"
                            className="
                                w-full sm:max-w-lg overflow-y-auto
                                animate-in fade-in-0 slide-in-from-bottom-2
                                data-[state=open]:animate-in
                                data-[state=open]:slide-in-from-right
                                data-[state=closed]:animate-out
                                data-[state=closed]:slide-out-to-right
                                data-[state=open]:duration-300
                                data-[state=closed]:duration-200
                            "
                        >
                            {isLoading ? (
                                <EmailDetailSkeleton />
                            ) : error || !email ? (
                                <div className="flex flex-col items-center justify-center h-full">
                                    <EmptyState type="notFound" />
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <SheetHeader>
                                        <SheetTitle className="text-xl font-semibold pr-8">
                                            {email.subject}
                                        </SheetTitle>
                                    </SheetHeader>

                                    <div className="space-y-4">
                                        {/* Sender Info */}
                                        <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                                                <span className="text-blue-600 font-semibold text-lg">
                                                    {email.from?.charAt(0).toUpperCase()}
                                                </span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between mb-1">
                                                    <p className="font-semibold text-gray-900">{email.from}</p>
                                                    <div className="flex items-center gap-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8"
                                                        >
                                                            <Star
                                                                size={18}
                                                                className={`transition-colors ${
                                                                    email.isStarred
                                                                        ? "fill-yellow-400 text-yellow-400"
                                                                        : "text-gray-400 hover:text-yellow-400"
                                                                }`}
                                                            />
                                                        </Button>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-600 mb-1">
                                                    to: {email.to || 'me'}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {moment(email.timestamp).format('MMMM D, YYYY [at] h:mm A')}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Email Body */}
                                        <div className="prose max-w-none">
                                            <div 
                                                className="text-gray-800 leading-relaxed whitespace-pre-wrap"
                                                dangerouslySetInnerHTML={{ 
                                                    __html: email.body || email.content || 'No content available.' 
                                                }}
                                            />
                                        </div>

                                        {/* Attachments */}
                                        {email.attachments && email.attachments.length > 0 && (
                                            <div className="pt-4 border-t border-gray-200">
                                                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                                    <Paperclip size={16} />
                                                    Attachments ({email.attachments.length})
                                                </h3>
                                                <div className="space-y-2">
                                                    {email.attachments.map((attachment, idx) => (
                                                        <div 
                                                            key={idx}
                                                            className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                                                        >
                                                            <FileText size={20} className="text-gray-500" />
                                                            <div className="flex-1 min-w-0">
                                                                <p className="text-sm font-medium text-gray-900 truncate">
                                                                    {attachment.name || `Attachment ${idx + 1}`}
                                                                </p>
                                                                {attachment.size && (
                                                                    <p className="text-xs text-gray-500">
                                                                        {(attachment.size / 1024).toFixed(2)} KB
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200">
                                            <Button variant="default" className="flex-1 sm:flex-none">
                                                Reply
                                            </Button>
                                            <Button variant="outline" className="flex-1 sm:flex-none">
                                                Reply All
                                            </Button>
                                            <Button variant="outline" className="flex-1 sm:flex-none">
                                                Forward
                                            </Button>
                                            <Button variant="outline" size="icon" className="text-red-600 hover:text-red-700">
                                                <Trash2 size={18} />
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </SheetContent>
                    </Sheet>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const DataTable = () => {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(15);
    const [search, setSearch] = useState('');
    const [view, setView] = useState('inbox');
    const [selectedLabels, setSelectedLabels] = useState([]);
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [emailSidebarOpen, setEmailSidebarOpen] = useState(false);
    const [selectedEmails, setSelectedEmails] = useState([]);
    const [selectedEmailId, setSelectedEmailId] = useState(null);
    const [isEmailViewerOpen, setIsEmailViewerOpen] = useState(false);

    const debouncedSearch = useDebounce(search, 500);

    // Build query parameters
    const buildQueryParams = () => {
        const params = new URLSearchParams();
        params.append('page', page);
        params.append('limit', pageSize);
        
        if (debouncedSearch) params.append('search', debouncedSearch);
        if (view && view !== 'all') params.append('view', view);
        if (selectedLabels.length > 0) params.append('labels', selectedLabels.join(','));
        if (dateFrom) params.append('dateFrom', dateFrom);
        if (dateTo) params.append('dateTo', dateTo);
        
        return params.toString();
    };

    const endpoint = `/emails?${buildQueryParams()}`;

    const { data, isLoading, isFetching, error, refetch } = useGetData(
        endpoint,
        [page, pageSize, debouncedSearch, view, selectedLabels, dateFrom, dateTo],
        { keepPreviousData: true }
    );

    const emails = data?.data || [];
    const pagination = data?.pagination || {};
    const totalEmails = pagination?.total || 0;
    const startIndex = totalEmails > 0 ? (page - 1) * pageSize + 1 : 0;
    const endIndex = Math.min(page * pageSize, totalEmails);
    const totalPages = Math.ceil(totalEmails / pageSize);

    const toggleSelectEmail = (emailId) => {
        setSelectedEmails(prev =>
            prev.includes(emailId)
                ? prev.filter(id => id !== emailId)
                : [...prev, emailId]
        );
    };

    const toggleSelectAll = () => {
        if (selectedEmails.length === emails?.length) {
            setSelectedEmails([]);
        } else {
            setSelectedEmails(emails?.map(email => email?.id));
        }
    };

    const toggleLabel = (label) => {
        setSelectedLabels(prev =>
            prev.includes(label)
                ? prev.filter(l => l !== label)
                : [...prev, label]
        );
        setPage(1);
    };

    const clearAllFilters = () => {
        setSearch('');
        setView('inbox');
        setSelectedLabels([]);
        setDateFrom('');
        setDateTo('');
        setPage(1);
    };

    const hasActiveFilters = () => {
        return search || view !== 'inbox' || selectedLabels.length > 0 || dateFrom || dateTo;
    };

    const changeView = (newView) => {
        setView(newView);
        setPage(1);
    };

    const handleEmailClick = (emailId) => {
        setSelectedEmailId(emailId);
        setIsEmailViewerOpen(true);
    };

    const handleCloseEmailViewer = () => {
        setIsEmailViewerOpen(false);
        setSelectedEmailId(null);
    };

    if (error) {
        return <NetworkError onRetry={refetch} />;
    }

    return (
        <Main>
            <div className="flex-1 flex overflow-hidden">
                {/* Email Sidebar */}
                <div className={`
                    fixed md:relative inset-y-0 left-0 z-50 w-80 bg-white border-r border-gray-200 flex flex-col p-4
                    transform transition-transform duration-300 ease-in-out
                    ${emailSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                `}>
                    <div className="mb-4">
                        <div className="flex items-center justify-between mb-4">
                            <Button 
                                variant="ghost" 
                                size="icon" 
                                className="md:hidden"
                                onClick={() => setEmailSidebarOpen(false)}
                            >
                                <X size={20} />
                            </Button>
                        </div>
                        
                        <Button className="w-full font-medium">
                            ✏️ Compose
                        </Button>
                    </div>

                    <div className="space-y-1 flex-1 overflow-y-auto">
                        <div 
                            onClick={() => changeView('inbox')}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                                view === 'inbox' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                            }`}
                        >
                            <div className="flex items-center gap-2">
                                <Inbox size={18} />
                                <span className="text-sm font-medium">Inbox</span>
                            </div>
                            <Badge variant={view === 'inbox' ? 'default' : 'secondary'}>
                                {totalEmails}
                            </Badge>
                        </div>
                    
                        <div 
                            onClick={() => changeView('starred')}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                                view === 'starred' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                            }`}
                        >
                            <Star size={18} />
                            <span className="text-sm">Starred</span>
                        </div>
                        
                        <div 
                            onClick={() => changeView('sent')}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                                view === 'sent' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                            }`}
                        >
                            <Send size={18} />
                            <span className="text-sm">Sent</span>
                        </div>
                        
                        <div 
                            onClick={() => changeView('important')}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                                view === 'important' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                            }`}
                        >
                            <AlertCircle size={18} />
                            <span className="text-sm">Important</span>
                        </div>

                        <div 
                            onClick={() => changeView('unread')}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                                view === 'unread' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                            }`}
                        >
                            <Mail size={18} />
                            <span className="text-sm">Unread</span>
                        </div>
                        
                        <div 
                            onClick={() => changeView('drafts')}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                                view === 'drafts' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                            }`}
                        >
                            <div className="flex items-center gap-2">
                                <FileText size={18} />
                                <span className="text-sm">Drafts</span>
                            </div>
                        </div>
                        
                        <div 
                            onClick={() => changeView('trash')}
                            className={`flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-colors ${
                                view === 'trash' ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                            }`}
                        >
                            <Trash2 size={18} />
                            <span className="text-sm">Trash</span>
                        </div>

                        <div className="pt-4 pb-2">
                            <h3 className="text-xs font-semibold text-gray-500 px-3 mb-2">Labels</h3>
                        </div>
                        
                        {['work', 'personal', 'family', 'friends'].map((label) => (
                            <div 
                                key={label}
                                onClick={() => toggleLabel(label)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors ${
                                    selectedLabels.includes(label) ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-50'
                                }`}
                            >
                                <Tag size={16} />
                                <span className="text-sm capitalize">{label}</span>
                                {selectedLabels.includes(label) && (
                                    <X size={14} className="ml-auto" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Email List */}
                <div className="flex-1 flex flex-col bg-white">
                    <div className="border-b border-gray-200 p-3 md:p-4">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="md:hidden"
                                    onClick={() => setEmailSidebarOpen(true)}
                                >
                                    <Menu size={20} />
                                </Button>
                                <h2 className="text-lg md:text-xl font-semibold capitalize">
                                    {view}
                                </h2>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setShowFilters(!showFilters)}
                                    className={showFilters ? 'bg-gray-100' : ''}
                                >
                                    <Filter size={18} />
                                </Button>
                                <Input 
                                    placeholder="Search..." 
                                    className="w-32 md:w-64 hidden sm:block" 
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e?.target?.value);
                                        setPage(1);
                                    }}
                                />
                            </div>
                        </div>

                        {/* Advanced Filters */}
                        {showFilters && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mb-4 p-4 bg-gray-50 rounded-lg"
                            >
                                <div className="flex flex-col gap-4">
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <div className="flex-1">
                                            <label className="text-xs font-medium text-gray-700 mb-1 block">
                                                Date From
                                            </label>
                                            <Input
                                                type="date"
                                                value={dateFrom}
                                                onChange={(e) => {
                                                    setDateFrom(e.target.value);
                                                    setPage(1);
                                                }}
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <label className="text-xs font-medium text-gray-700 mb-1 block">
                                                Date To
                                            </label>
                                            <Input
                                                type="date"
                                                value={dateTo}
                                                onChange={(e) => {
                                                    setDateTo(e.target.value);
                                                    setPage(1);
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {hasActiveFilters() && (
                                        <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                                            <div className="flex flex-wrap gap-2">
                                                {search && (
                                                    <Badge variant="secondary" className="flex items-center gap-1">
                                                        Search: {search}
                                                        <X 
                                                            size={14} 
                                                            className="cursor-pointer" 
                                                            onClick={() => setSearch('')}
                                                        />
                                                    </Badge>
                                                )}
                                                {dateFrom && (
                                                    <Badge variant="secondary" className="flex items-center gap-1">
                                                        From: {dateFrom}
                                                        <X 
                                                            size={14} 
                                                            className="cursor-pointer" 
                                                            onClick={() => setDateFrom('')}
                                                        />
                                                    </Badge>
                                                )}
                                                {dateTo && (
                                                    <Badge variant="secondary" className="flex items-center gap-1">
                                                        To: {dateTo}
                                                        <X 
                                                            size={14} 
                                                            className="cursor-pointer" 
                                                            onClick={() => setDateTo('')}
                                                        />
                                                    </Badge>
                                                )}
                                            </div>
                                            <Button 
                                                variant="ghost" 
                                                size="sm"
                                                onClick={clearAllFilters}
                                            >
                                                Clear all
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 pl-2">
                                <Checkbox
                                    checked={emails?.length > 0 && selectedEmails.length === emails?.length}
                                    onCheckedChange={toggleSelectAll}
                                    disabled={emails?.length === 0}
                                />
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="h-8 w-8"
                                    onClick={() => refetch()}
                                    disabled={isFetching}
                                >
                                    <RefreshCw size={16} className={isFetching ? 'animate-spin' : ''} />
                                </Button>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <div className="text-sm text-gray-600 hidden sm:block">
                                    {totalEmails > 0 ? `${startIndex}-${endIndex} of ${totalEmails}` : '0 emails'}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setPage(p => Math.max(1, p - 1))}
                                        disabled={page === 1}
                                    >
                                        <ChevronLeft size={18} />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                        disabled={page >= totalPages}
                                    >
                                        <ChevronRight size={18} />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <ScrollArea className="flex-1">
                        <AnimatePresence mode="wait">
                            {isLoading ? (
                                <motion.div 
                                    key="loading" 
                                    initial={{ opacity: 0 }} 
                                    animate={{ opacity: 1 }} 
                                    exit={{ opacity: 0 }}
                                >
                                    {Array.from({ length: 10 }).map((_, idx) => (
                                        <EmailSkeleton key={idx} />
                                    ))}
                                </motion.div>
                            ) : emails?.length > 0 ? (
                                <motion.div 
                                    key="emails" 
                                    initial={{ opacity: 0 }} 
                                    animate={{ opacity: 1 }} 
                                    exit={{ opacity: 0 }}
                                >
                                    {emails.map((email, idx) => (
                                        <motion.div
                                            key={email.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.03 }}
                                            whileHover={{ backgroundColor: "rgb(249 250 251)" }}
                                            className={`flex items-center gap-3 sm:gap-4 px-4 lg:px-6 py-4 border-b border-gray-200 cursor-pointer transition-colors ${
                                                !email.isRead ? "bg-blue-50/30" : ""
                                            }`}
                                            onClick={() => handleEmailClick(email.id)}
                                        >
                                            <Checkbox
                                                checked={selectedEmails.includes(email.id)}
                                                onCheckedChange={() => toggleSelectEmail(email.id)}
                                                onClick={(e) => e.stopPropagation()}
                                            />
                                            
                                            <motion.button
                                                whileHover={{ scale: 1.2 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={(e) => e.stopPropagation()}
                                                className="flex-shrink-0"
                                            >
                                                <Star
                                                    size={18}
                                                    className={`transition-colors ${
                                                        email.isStarred
                                                            ? "fill-yellow-400 text-yellow-400"
                                                            : "text-gray-400 hover:text-yellow-400"
                                                    }`}
                                                />
                                            </motion.button>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start gap-2">
                                                    <p className={`font-medium text-sm truncate flex-shrink-0 w-32 sm:w-40 ${
                                                        !email.isRead ? "text-gray-900" : "text-gray-600"
                                                    }`}>
                                                        {email.from}
                                                    </p>
                                                    <p className={`text-sm truncate flex-1 ${
                                                        !email.isRead ? "text-gray-900 font-medium" : "text-gray-600"
                                                    }`}>
                                                        {email?.subject}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 flex-shrink-0 pr-4">
                                                {email?.hasAttachments && (
                                                    <Paperclip size={16} className="text-gray-400" />
                                                )}
                                                <span className="text-xs text-gray-600 font-semibold w-16 text-right hidden sm:block">
                                                    {moment(email?.timestamp).fromNow()}
                                                </span>
                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            ) : (
                                <EmptyState 
                                    type={hasActiveFilters() ? 'filter' : 'default'} 
                                    onClearFilters={hasActiveFilters() ? clearAllFilters : null}
                                />
                            )}
                        </AnimatePresence>
                    </ScrollArea>
                </div>
            </div>

            {/* Email Viewer Sheet */}
            <EmailViewer
                emailId={selectedEmailId}
                isOpen={isEmailViewerOpen}
                onClose={handleCloseEmailViewer}
            />
        </Main>
    );
}

export { DataTable };
