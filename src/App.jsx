import React, { useState, useEffect } from "react";
import "./App.css";
import Search from "./components/Search/Search";
import Header from "./components/Header/Header";
import Dishes from "./components/Dishes/Dishes";
import LoadingSpinner from "./components/LoadingSpinner/LoadingSpinner";

const App = () => {
  const [menuItems, setMenuData] = useState([]);
  const [menuCategories, setMenuCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [separatedCategories, setSeparatedCategories] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchResult, setSearchResults] = useState([]);

  //API Call
  useEffect(() => {
    const request = new AbortController();
    (async () => {
      try {
        let url =
          "https://raw.githubusercontent.com/NigelMarshal/nigelmarshal.github.io/master/static/apis/food-delivery-app.json";
        const response = await fetch(url, { signal: request.signal });
        if (!response.ok) throw new Error(`The menu answered ${response.status}`);
        let dishes = await response.json();

        let category = {};
        //Sold-out dishes are left out of the menu and of the search
        const inStock = dishes.items.filter((e) => e.stock && e.stock.availability);
        inStock.forEach((e) => {
          //Matching menu item with its respective category
          if (typeof category[e.category_id] != "object")
            category[e.category_id] = [];
          category[e.category_id].push(e);
          //Tracking stock qty to prevent over ordering
          e.dishesInStock = e.stock.availability;
          //Get value from local Storage if available (Value depending on how many items user added to cart)
          e.dishesInStock = localStorage.getItem(e.name)
            ? e.dishesInStock - localStorage.getItem(e.name)
            : e.dishesInStock;
        });
        setMenuData(inStock);
        setMenuCategories(dishes.categories);
        setSeparatedCategories(category);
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
      <div className="container mx-auto pt-8">
        <div className="max-w-screen-sm mx-auto px-10">
          <p className="pb-5 text-2xl font-semibold" role="alert">
            The menu could not be loaded.
          </p>
          <button
            type="button"
            className="border-2 rounded-md px-4 py-2 cursor-pointer"
            onClick={tryAgain}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  //Search dishes
  const searchHandler = (e) => {
    let currValue = e.target.value;
    currValue.length > 0 ? setSearching(true) : setSearching(false);
    const matches = Object.values(separatedCategories)
      .flat()
      .filter((dish) =>
        dish.name.toLowerCase().includes(currValue.toLowerCase())
      );
    setSearchResults(matches);
  };

  return (
    <div className="App">
      <Header />
      <Search placeholder="Search for dishes..." handleSearch={searchHandler} />
      <Dishes
        menuItems={menuItems}
        menuCategories={menuCategories}
        searching={searching}
        searchResult={searchResult}
        setSeparatedCategories={setSeparatedCategories}
        separatedCategories={separatedCategories}
      />
    </div>
  );
};

export default App;
