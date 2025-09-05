import React from "react";
import { useContext } from "react";
import { ShopContext } from "../Context/ShopContext"; // Adjust the import path as necessary
import "./CSS/ShopCategory.css"; // Assuming you have a CSS file for stylin
import dropdown_icon from "../Components/Assets/dropdown_icon.png"; // Adjust the import path as necessary
import Item from "../Components/Item/Item"; // Assuming you have an Item component to display products
const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext); // Assuming you have a ShopContext to provide products

  return (
    <div className="shop-category">
      <img  className="shopcategory-banner" src={props.banner}></img>
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1-12</span> out of 36 products
        </p>
        <div className="shopcategory-sort">
          Sort by <img src={dropdown_icon} alt="sort icon" />
        </div>
      </div>
      <div className="shopcategory-products">
       {all_product.map((item, i) => {
        if(props.category=== item.category){
          return    <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price} />
        }else{
          return null;
        }
       })}
      </div>
      <div className="shopcategory-loadmore">
        Explore more
      </div>
    </div>
  );
};

export default ShopCategory;


