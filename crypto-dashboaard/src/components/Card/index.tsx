import "./card.css";

interface CardProps {
  name: string;
  symbol: string;
  current_price: number;
  image: string;
  market_cap: number;
  onCardPress: () => void;
}

const Card = ({
  name,
  symbol,
  current_price,
  market_cap,
  image,
  onCardPress,
}: CardProps) => {
  return (
    <article role="button" tabIndex={0} onClick={onCardPress}>
      <img src={image} alt="Symbol image" />
      <h2>{name}</h2>
      <p>{symbol}</p>
      <p>Current Price: {current_price}</p>
      <p>Market Cap: {market_cap}</p>
    </article>
  );
};

export default Card;
