export type WatchItem = {
    id: number;
    title: string;
    type: "FILM" | "SERIE";
    rating?: number | null;
    notes?: string | null;
};
