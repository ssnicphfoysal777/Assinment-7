
import Header from "./Header";
import PriceTicker from "./PriceTicker";
import CategoryNav from "./CategoryNav";

const Navbar = () => {
  return (
    <div>
      {/* Header */}
      <Header />

      {/* Category Navigation */}
      <CategoryNav />

      {/* Market Price Ticker */}
      <PriceTicker />
    </div>
  );
};

export default Navbar;
