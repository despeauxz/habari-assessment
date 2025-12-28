import { useMemo } from "react";
import { useGetData } from "./queries";

export const useGetAccessLogs = ({
    limit,
    page,
    search,
    role,
    status,
    startDate,
    endDate,
}) => {
    const ensureArray = (value) => {
        if (!value) return [];
        return Array.isArray(value) ? value : [value];
    };

    const queryParams = useMemo(() => {
        const params = new URLSearchParams();
        if (page) params.append("page", page);
        if (limit) params.append("limit", limit);
        if (search) params.append("search", search);
        if (startDate) params.append("startDate", startDate);
        if (endDate) params.append("endDate", endDate);
        const statusArray = ensureArray(status);
        statusArray.forEach((s) => params.append("status", s));
        const roleArray = ensureArray(role);
        roleArray.forEach((r) => params.append("role", r));
        return params.toString();
    }, [limit, page, search, startDate, endDate, role, status]);

    const url = `/admin/access-logs?${queryParams}`;
    const {
        data: accessLogData,
        isLoading,
        isError,
        error,
        refetch,
    } = useGetData(
        url,
        ["accessLogs", page, search, startDate, endDate, role, status],
        {
            refetchOnWindowFocus: false,
        }
    );

    return {
        accessLogData,
        isLoading,
        isError,
        error,
        refetch,
    };
};


export const useGetAccessLogById = (accessLogId) => {
    return useGetData(`/admin/access-logs/${accessLogId}`, ["accessLog", accessLogId], {
        enabled: !!accessLogId,
    });
};
