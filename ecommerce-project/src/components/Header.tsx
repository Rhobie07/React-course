import { NavLink, useSearchParams, useNavigate } from "react-router";
import { useState, type SetStateAction } from "react";
import Logo from "../assets/images/logo-white.png";
import MobileLogo from "../assets/images/mobile-logo-white.png";
import searchIcon from "../assets/images/icons/search-icon.png";
import cartIcon from "../assets/images/icons/cart-icon.png";
import "./header.css";

type CartItem = {
  product: string;
  quantity: number;
  deliveryOptionId: string;
};

export function Header({ cart }: { cart: CartItem[] }) {
  let totalQuantity = 0;

  cart?.forEach((cartItem: { quantity: number }) => {
    totalQuantity += cartItem.quantity;
  });

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const searchText = searchParams.get("search");
  const [search, setSearch] = useState(searchText || "");

  const updateSearchInput = (event: {
    target: { value: SetStateAction<string> };
  }) => {
    setSearch(event.target.value);
  };

  const searchProducts = () => {
    navigate(`/?search=${search}`);
  };

  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo" src={Logo} />
          <img className="mobile-logo" src={MobileLogo} />
        </NavLink>
      </div>

      <div className="middle-section">
        <input
          className="search-bar"
          type="text"
          placeholder="Search"
          value={search}
          onChange={updateSearchInput}
        />

        <button className="search-button">
          <img
            className="search-icon"
            src={searchIcon}
            onClick={searchProducts}
          />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link active" to="/orders">
          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src={cartIcon} />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}
