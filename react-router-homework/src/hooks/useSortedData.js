import { useSearchParams } from "react-router-dom";

export function useSortedData(data) {
    const [searchParams, setSearchParams] = useSearchParams();
    const sortOrder = searchParams.get("sort") || "asc";

    const sortedData = [...data].sort((a, b) => {
        const dateA = new Date(a.created);
        const dateB = new Date(b.created);
        return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

    function handleSortChange(e) {
        setSearchParams({ sort: e.target.value });
    }

    return { sortedData, sortOrder, handleSortChange };
}
