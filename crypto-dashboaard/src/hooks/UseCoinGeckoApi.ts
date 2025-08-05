import { useState, useEffect } from "react";
import type { CoinGeckoData } from "../lib/types";

export const useCoinGeckoApi = () => {
  // This hook is used to fetch data from the CoinGecko API
  // It can be used to get cryptocurrency prices, market data, etc.
  const [data, setData] = useState<Array<CoinGeckoData> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const URL =
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";
  // Example of fetching data
  const fetchData = async () => {
    try {
      const response = await fetch(URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result: Array<CoinGeckoData> = await response.json();
      console.log(result);

      setData(result);
      setError(null);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return { data, loading, error };
};
