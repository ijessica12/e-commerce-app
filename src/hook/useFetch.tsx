import { useEffect, useState } from "react"

function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>()

  useEffect(() => {
    if (!url) return;
    const fetchData = async () => {
      try {
        const res = await fetch(url);
        const result = await res.json();
        setData(result);

      } catch (err) {
        setError('Faiiled to fetch data');
      }
      finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [url])
  return { data, loading, error };
}

export default useFetch
