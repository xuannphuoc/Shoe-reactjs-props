import { useState } from "react";
import Shoe from "./shoe";
import Detail from "./detail";
import Cart from "./cart";
import data from "./data.json";

export default function ShoeStore() {
  const [listShoe, setlistShoe] = useState(data);
  const [detailShoe, setDetailShoe] = useState(null);
  const [listCarts, setlistCarts] = useState([]);

  const renderListShoe = () => {
    return listShoe.map((item) => {
      return (
        <Shoe
          key={item.id}
          data={item}
          handleDetailProps={handleDetail}
          handleAddToCartProps={handleAddToCart}
        />
      );
    });
  };

  const handleDetail = (data) => {
    setDetailShoe(data);
  };

  const findIndexCart = (id) => {
    const index = listCarts.findIndex((item) => item.id === id);
    return index;
  };

  const handleAddToCart = (data) => {
    console.log(data);
    const productToCart = {
      id: data.id,
      name: data.name,
      price: data.price,
      soLuong: 1,
    };

    const index = findIndexCart(productToCart.id);

    if (index !== -1) {
      const newListCarts = [...listCarts];
      newListCarts[index].soLuong += 1;
      setlistCarts(newListCarts);
    } else {
      const newListCarts = [...listCarts, productToCart];
      setlistCarts(newListCarts);
    }
  };

  const handleRemoveProductCart = (id) => {
    const newListCarts = listCarts.filter((item) => item.id !== id);
    setlistCarts(newListCarts);
  };

  const handleUpdateQtyCart = (id, isPlus) => {
    const index = findIndexCart(id);
    if (index !== -1) {
      const newListCarts = [...listCarts];
      if (isPlus) {
        newListCarts[index].soLuong += 1;
      } else {
        newListCarts[index].soLuong -= 1;
        if (newListCarts[index].soLuong < 1) {
          newListCarts.splice(index, 1);
        }
      }
      setlistCarts(newListCarts);
    }
  };
  return (
    <div className="container mx-auto">
      <div>
        <h1 className="mb-4 text-3xl font-extrabold text-gray-900 dark:text-white md:text-5xl lg:text-6xl">
          <span className="text-transparent bg-clip-text bg-gradient-to-r to-emerald-600 from-sky-400">
            Shoe Store
          </span>
        </h1>
      </div>
      <Cart
        listCarts={listCarts}
        handleRemoveProductCartProps={handleRemoveProductCart}
        handleUpdateQtyCartProps={handleUpdateQtyCart}
      />
      <div className="grid grid-cols-3">{renderListShoe()}</div>
      <Detail detailShoe={detailShoe} />
    </div>
  );
}
