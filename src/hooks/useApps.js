import { useQuery } from "@tanstack/react-query";
import { getApps, getGraph } from "../api/mockApi";
export const useApps = () => {
    return useQuery({
        queryKey: ["apps"],
        queryFn: getApps,
    });
};
export const useGraph = (appId) => {
    return useQuery({
        queryKey: ["graph", appId],
        queryFn: () => getGraph(appId),
    });
};
