export const graphs = {
    payments: {
        nodes: [
            {
                id: "1",
                position: { x: 100, y: 100 },
                data: {
                    label: "API",
                    status: "Healthy",
                    value: 40,
                },
            },
            {
                id: "2",
                position: { x: 450, y: 100 },
                data: {
                    label: "Database",
                    status: "Healthy",
                    value: 65,
                },
            },
            {
                id: "3",
                position: { x: 250, y: 300 },
                data: {
                    label: "Cache",
                    status: "Degraded",
                    value: 30,
                },
            },
        ],
        edges: [
            {
                id: "e1-2",
                source: "1",
                target: "2",
            },
            {
                id: "e1-3",
                source: "1",
                target: "3",
            },
        ],
    },
    orders: {
        nodes: [
            {
                id: "10",
                position: { x: 100, y: 150 },
                data: {
                    label: "Order API",
                    status: "Healthy",
                    value: 50,
                },
            },
            {
                id: "11",
                position: { x: 450, y: 150 },
                data: {
                    label: "Order DB",
                    status: "Healthy",
                    value: 80,
                },
            },
            {
                id: "12",
                position: { x: 300, y: 350 },
                data: {
                    label: "Queue",
                    status: "Degraded",
                    value: 20,
                },
            },
        ],
        edges: [
            {
                id: "e10-11",
                source: "10",
                target: "11",
            },
            {
                id: "e10-12",
                source: "10",
                target: "12",
            },
        ],
    },
};
