import { graphs } from "../data/graphs";
const delay = (ms) => new Promise((res) => setTimeout(res, ms));
export const getApps = async () => {
    await delay(1000);
    if (Math.random() < 0.1) {
        throw new Error("Failed");
    }
    return [
        {
            id: "payments",
            name: "Payments",
        },
        {
            id: "orders",
            name: "Orders",
        },
    ];
};
export const getGraph = async (appId) => {
    await delay(1200);
    return graphs[appId];
};
