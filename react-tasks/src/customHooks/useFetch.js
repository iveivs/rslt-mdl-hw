import { useEffect, useState } from "react"

export function useFetch(url) {
    const [isLoading, setIsLoading] = useState(false)
    const [data, setData] = useState([])
    const [error, setError] = useState(false)

    async function fetchData(someUrl) {
        try {
            setIsLoading(true)
            const response = await fetch(someUrl)
            const jsonData = await response.json()
            setData(jsonData)
            setError(false)
        } catch (err) {
            console.log('error', err);
            setError(true)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchData(url)
    }, [url])

    async function refetch(obj = {}) {
        const params = obj.params || {};
        const searchParams = new URLSearchParams(params).toString();
        const fullUrl = searchParams ? `${url}?${searchParams}` : url;

        await fetchData(fullUrl)
    }


    return { data, isLoading, error, refetch }
}