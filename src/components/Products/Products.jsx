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
        setLoading(false);
      }

      if (Price === 2000) {
        items = items.filter(
          (item) => item?.Price >= 1000 && item?.Price <= 2000
        );
        setLoading(false);
      }
      if (Price > 2000) {
        items = items.filter((item) => item?.Price > 2000);
        setLoading(false);
      }
    }
    setFilteredItems(items);
    // setLoading(false);
  };

  useEffect(() => {
    filterProducts();
  }, [category, price]);

  if (loading) return <Loader></Loader>;

  return (
    <div>
      {/* ========================================== */}
      {/* this is section title component */}
      <Section_Title
        heading="Explore our Products and choose"
        description={
          <>
            Discover the best in technology with our curated selection of
            top-rated products. <br />
            Each item is chosen for its quality, performance, and innovative
            features, ensuring you get the best value for your investment.
          </>
        }
      ></Section_Title>

      {/* ============================================= */}
      {/* this is product filtering section */}
      <div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 py-5">
          <div>
            <select
              className="w-52 border-2 rounded-md"
              name="category"
              defaultValue={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="" selected>
                Default
              </option>
              {products.map((product, idx) => (
                <option key={idx} value={product?.Category}>
                  {product?.Category}
                </option>
              ))}
        </div>
      </div>
    </div>
  );
};

export default Products;