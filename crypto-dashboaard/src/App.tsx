import { useEffect, useState } from "react";
import "./App.css";
import Card from "./components/Card";
import Dashboard from "./components/Dashboard";
import { useCoinGeckoApi } from "./hooks/UseCoinGeckoApi";
import CoinModal from "./components/CoinModal";
import type { CoinGeckoData } from "./lib/types";
const App = () => {
  const { data, loading, error } = useCoinGeckoApi();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCoin, setSelectedCoin] = useState<CoinGeckoData | null>(null);

  const handleCoinPress = (coin: CoinGeckoData) => {
    setSelectedCoin(coin);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedCoin(null);
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (isModalOpen) {
      document.body.classList.add("modal-open");

      // Cerrar modal con ESC
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          handleCloseModal();
        }
      };

      document.addEventListener("keydown", handleEsc);

      return () => {
        document.body.classList.remove("modal-open");
        document.removeEventListener("keydown", handleEsc);
      };
    } else {
      document.body.classList.remove("modal-open");
    }
  }, [isModalOpen]);

  return (
    <main>
      <h1>Dashboard</h1>
      <Dashboard>
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {data &&
          data.map((coin) => (
            <Card
              current_price={coin.current_price}
              image={coin.image}
              market_cap={coin.market_cap}
              name={coin.name}
              symbol={coin.symbol}
              key={coin.id}
              onCardPress={() => handleCoinPress(coin)}
            />
          ))}
      </Dashboard>
      {isModalOpen && selectedCoin && (
        <CoinModal {...selectedCoin} onClose={handleCloseModal} />
      )}
    </main>
  );
};

export default App;
