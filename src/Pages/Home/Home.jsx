import React, { useContext, useEffect, useState } from "react";
import "./Home.css";
import { CoinContext } from "../../context/CoinContex";
import { Link } from "react-router-dom";

const Home = () => {
  const { allCoin, currency } = useContext(CoinContext);
  const [displayCoin, setDisplayCoin] = useState([]);
  const [input, setInput] = useState(''); 

  const handleSearch = (e) => {
   setInput(e.target.value);
   if(e.target.value === "") {
    setDisplayCoin(allCoin);
   }

  }
  
  const handleSearchValue = async (e) =>  {
    e.preventDefault();
  const coinsName =  await allCoin.filter((item) => {
      return  item.name.toLowerCase().includes(input.toLocaleLowerCase());
         
    })

    setDisplayCoin(coinsName);
  }
 

  useEffect(() => {
    setDisplayCoin(allCoin);
  }, [allCoin]);

  return (
    <div className="home pt-0 px-2.5 pb-24">
      <div className="hero max-w-xl my-20 mx-auto flex flex-col items-center text-center gap-7">
        <h1>
          Largest <br /> Crypto Marketplace
        </h1>
        <p>
          Welcome to the world's largest cryptocurrency marketplace. Sign up to
          explore more about cryptos.
        </p>
        <form onSubmit={handleSearchValue} className="px-2 py-1 w-10/12 bg-white rounded text-xl flex justify-between items-center gap-2.5">
          <input  
            list="coinlist"      
            onChange={handleSearch}
            className="flex-1 text-base outline-none text-black"
            type="text"
            value={input}
            placeholder="Search crypto .."
            required
          />
          <datalist id="coinlist">
          {allCoin.map((item, index) =>(
           <option key={index} value={item.name}/>
          ))}
          </datalist>
          <button className="border-0 bg-[#7927ff] text-white text-base py-1 rounded  px-7 cursor-pointer">
            Search
          </button>
        </form>
      </div>
      <div className="cryto-table">
        <div className="table-layout">
          <p>#</p>
          <p>Coins</p>
          <p>Price</p>
          <p className="text-center">24H Change</p>
          <p className="market-cap text-right">Market Cap</p>
        </div>
        {
          displayCoin.slice(0,10).map((item,index) => (
            <Link to={`/coin/${item.id}`} className="table-layout" key={index}>
            <p>{item.market_cap_rank}</p>
            <div className="flex items-center gap-1">
            <img className="w-1/6" src={item.image} alt="" />
            <p>{item.name + "-" + item.symbol}</p>
            </div>
            <p>{currency.symbol} {item.current_price.toLocaleString()}</p>
            <p 
             className={item.price_change_percentage_24h>0?"positive": "negaitive"}
            >{Math.floor(item.price_change_percentage_24h*100)/100}</p>
            <p className="market-cap text-right">{currency.symbol} {item.market_cap.toLocaleString()}</p>
            </Link>
          ))
        }
      </div>
    </div>
  );
};

export default Home;
