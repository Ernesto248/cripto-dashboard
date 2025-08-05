import "./coinModal.css";

interface ModalProps {
  name: string;
  symbol: string;
  current_price: number;
  market_cap_rank: number;
  image: string;
  market_cap: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  total_volume: number;
  circulating_supply: number;
  high_24h: number;
  low_24h: number;
  ath: number;
  ath_date: string;
  onClose: () => void;
}

const CoinModal = ({
  name,
  symbol,
  current_price,
  market_cap_rank,
  image,
  market_cap,
  price_change_24h,
  price_change_percentage_24h,
  total_volume,
  circulating_supply,
  high_24h,
  low_24h,
  ath,
  ath_date,
  onClose,
}: ModalProps) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="close-button">
          ×
        </button>

        <div className="modal-header">
          <img src={image} alt={`${name} logo`} />
          <h2>
            {name} ({symbol.toUpperCase()})
          </h2>
          <span className="rank">#{market_cap_rank}</span>
        </div>

        <div className="price-section">
          <h3>${current_price.toLocaleString()}</h3>
          <span className={price_change_24h >= 0 ? "positive" : "negative"}>
            {price_change_percentage_24h.toFixed(2)}%
          </span>
        </div>

        <div className="stats-grid">
          <div className="stat">
            <span className="stat-label">Market Cap</span>
            <span className="stat-value">${market_cap.toLocaleString()}</span>
          </div>

          <div className="stat">
            <span className="stat-label">24h Volume</span>
            <span className="stat-value">${total_volume.toLocaleString()}</span>
          </div>

          <div className="stat">
            <span className="stat-label">Circulating Supply</span>
            <span className="stat-value">
              {circulating_supply.toLocaleString()}
            </span>
          </div>

          <div className="stat">
            <span className="stat-label">24h High</span>
            <span className="stat-value">${high_24h.toLocaleString()}</span>
          </div>

          <div className="stat">
            <span className="stat-label">24h Low</span>
            <span className="stat-value">${low_24h.toLocaleString()}</span>
          </div>

          <div className="stat">
            <span className="stat-label">All Time High</span>
            <div>
              <span className="stat-value">${ath.toLocaleString()}</span>
              <span className="stat-date">
                {new Date(ath_date).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinModal;
