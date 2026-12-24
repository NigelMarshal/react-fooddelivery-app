import React, { useState, useEffect } from "react";
import "./App.css";
import Search from "./components/Search/Search";
import Header from "./components/Header/Header";
import Dishes from "./components/Dishes/Dishes";
import LoadingSpinner from "./components/LoadingSpinner/LoadingSpinner";
import useOrder from "./hooks/useOrder";
import dishPrice from "./dishPrice";

const App = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [menuCategories, setMenuCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [order, setAmount] = useOrder();

  //API Call
  useEffect(() => {
    const request = new AbortController();
    (async () => {
      try {
        let url =
          "https://raw.githubusercontent.com/NigelMarshal/nigelmarshal.github.io/master/static/apis/food-delivery-app.json";
        const response = await fetch(url, { signal: request.signal });
        if (!response.ok) throw new Error(`The menu answered ${response.status}`);
        const { items, categories } = await response.json();
        //Sold-out dishes are left out of the menu and of the search
        setMenuItems(items.filter((dish) => dish.stock && dish.stock.availability));
        setMenuCategories(categories);
      } catch (error) {
        if (request.signal.aborted) return;
        console.log(error);
        setLoadFailed(true);
      }
      setLoading(false);
    })();
    return () => request.abort();
  }, [attempt]);

  const tryAgain = () => {
    setLoadFailed(false);
    setLoading(true);
    setAttempt(attempt + 1);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (loadFailed) {
    return (
      <main className="container mx-auto pt-8">
        <div className="max-w-screen-sm mx-auto px-10">
          <div role="alert">
            <h1 className="pb-5 text-2xl font-semibold">
              The menu could not be loaded.
            </h1>
          </div>
          <button
            type="button"
            className="border-2 rounded-md px-4 py-2 cursor-pointer"
            onClick={tryAgain}
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  //A saved order can be larger than the stock of today
  const amountOf = (dish) =>
    Math.min(order[dish.name] || 0, dish.stock.availability);
  const total = menuItems.reduce(
    (sum, dish) => sum + amountOf(dish) * dishPrice(dish),
    0
  );

  return (
    <div className="App">
      <Header
        hasOrder={menuItems.some((dish) => amountOf(dish) > 0)}
        total={Math.round(total * 100) / 100}
      />
      <main>
        <h1 className="sr-only">Order food</h1>
        <Search
          placeholder="Search for dishes..."
          handleSearch={(e) => setQuery(e.target.value)}
        />
        <Dishes
          menuItems={menuItems}
          menuCategories={menuCategories}
          query={query}
          amountOf={amountOf}
          setAmount={setAmount}
        />
      </main>
    </div>
  );
};

export default App;
