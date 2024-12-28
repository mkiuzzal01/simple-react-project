import React, { useEffect, useState } from "react";
import Section_Title from "../Section_Title/Section_Title";
import Product_Card from "../Product_Card/Product_Card";
import Loader from "../../Utility/Loader";
import Empty from "../../Utility/Empty";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);

  const getData = async () => {
    setLoading(true);
    const data = await fetch("/products.json");
    const res = await data.json();
    setProducts(res);
    setFilteredItems(res);
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, []);

  //   conditional filtering function
  const filterProducts = () => {
    let items = products;
    const Price = parseInt(price);

    if (category !== "") {
      // filter by category
      items = items.filter((product) => product.Category === category);
      setLoading(false);
    }
    // filter by price
    if (price !== "") {
      if (Price === 500) {
        items = items.filter(
          (item) => item?.Price >= 100 && item?.Price <= 500
        );
        setLoading(false);
      }

      if (Price === 1000) {
        items = items.filter(
          (item) => item?.Price >= 500 && item?.Price <= 1000
        );
    }
    setFilteredItems(items);
  };
  return <div></div>;
};

export default Products;