import { useParams } from "react-router-dom";

const RestaurantMenu = () => {
  const { resId } = useParams();
  return <h2>Showing menu for restaurant ID: {resId}</h2>;
};

export default RestaurantMenu;