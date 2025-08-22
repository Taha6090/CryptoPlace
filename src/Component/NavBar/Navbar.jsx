import React, { useContext } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import arrow_icon from "../../assets/arrow_icon.png";
import { CoinContext } from "../../context/CoinContex";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { setCurrency } = useContext(CoinContext);

  const handleCurrency = (e) => {
    switch (e.target.value) {
      case "usd": {
        setCurrency({ name: "usd", symbol: "$" });
        break;
      }
      case "eur": {
        setCurrency({ name: "eur", symbol: "#" });
        break;
      }

      case "inr": {
        setCurrency({ name: "inr", symbol: "%" });
        break;
      }
      default: {
        setCurrency({ name: "usd", symbol: "$" });
        break;
      }
    }
  };
  return (
    <div className="navbar flex items-center justify-between py-5 px text-[#ddd] ">
      <Link to={"/"}>
        <img
          className="logo"
          style={{ width: "max(12vw, 120px)" }}
          src={logo}
          alt="icon"
        />
      </Link>
      <ul className="flex gap-10 list-none">
        <Link to={'/'} className="cursor-pointer">Home</Link>
        <Link to={'/'} className="cursor-pointer">Features</Link>
        <Link to={'/'} className="cursor-pointer">Pricing</Link>
        <Link to={'/'} className="cursor-pointer">Blog</Link>
      </ul>
      <div
        className="nav-right flex items-center"
        style={{ gap: "max(1vw, 12px)" }}>
        <select
          onChange={handleCurrency}
          className="py-1 px-2 rounded-md bg-transparent text-white">
          <option className="bg-[#09005c] text-white" value="usd">
            USD
          </option>
          <option className="bg-[#09005c] text-white" value="eur">
            EUR
          </option>
          <option className="bg-[#09005c] text-white" value="inr">
            INR
          </option>
        </select>

        <button className="flex items-center gap-2.5 py-1.5 px-6 rounded-2xl text-sm font-medium text-[#393939] bg-white border-0 cursor-pointer">
          Sign UP <img className="w-3" src={arrow_icon} alt="" />{" "}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
