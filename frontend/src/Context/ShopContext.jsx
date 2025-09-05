import React, { createContext, useState,useEffect } from 'react';

// import all_product from '../Components/Assets/all_product'; // Assuming this is the correct path to your data
export const ShopContext = createContext(null);

   const getDefaultCart=()=>{
    let cart={}
    for(let index=0;index<300+1; index++)
    {
     cart[index]=0;
    }
    return cart;
   }
const ShopContextProvider = (props) => {
   const[all_product,setAll_Product]=useState([]);
   const [cartItems,setCartItems]=useState(getDefaultCart());
   // console.log(cartItems);
   // console.log(all_product);
   useEffect(()=>{
       // First fetch products
       fetch ("http://localhost:4000/allproducts")
       .then((response)=>response.json())
       .then((data)=>{
          console.log("Products loaded:", data.length);
          setAll_Product(data);
       })
       .catch(err => {
          console.error("Error loading products:", err);
       });

       // Then fetch cart if user is authenticated
       if(localStorage.getItem("auth-token")){
         fetch("http://localhost:4000/getcart",{
            method:'GET',
            headers:{
               Accept:"application/form-data",
               "auth-token":`${localStorage.getItem("auth-token")}`,
               'Content-Type':"application/json",
            },
         })
         .then((response)=>response.json())
         .then((data)=>{
            console.log("Cart data received:", data);
            if (data && data.cartItems) {
               // If backend sends detailed cart, convert it to format expected by frontend
               const cartFormat = getDefaultCart();
               data.cartItems.forEach(item => {
                  cartFormat[item.id] = item.quantity;
               });
               setCartItems(cartFormat);
            } else if (data && data.success === false) {
               console.error("Cart fetch error:", data.error);
            } else {
               setCartItems(data);
            }
         })
         .catch(err => {
            console.error("Error fetching cart:", err);
         });
       }
   },[])
  
   // app.get("/newcollections",async(req,res)=>{
   //    let products=await Product.find({});
   //    let newCollections=products.slice(1).slice(-8);
   //    console.log("newcollection fectched");
   //    res.json(newCollections);
   // })


    
   const addToCart=(itemId) =>{
    setCartItems((prev) => ({...prev,[itemId]:prev[itemId]+1}))
    if(localStorage.getItem("auth-token")){
      fetch("http://localhost:4000/addtocart",{
         method:"POST",
         headers:{
            Accept:"application/form-data",
            "auth-token":`${localStorage.getItem("auth-token")}`,
            'Content-Type':"application/json",     
         },
         body:JSON.stringify({"itemID":itemId}),
      })
      .then((response)=>response.json())
      .then((data)=>console.log(data));
    }
   }

 
   const removeFromCart=(itemId)=>{
    setCartItems((prev) => ({...prev,[itemId]:prev[itemId]-1}))
    if(localStorage.getItem("auth-token")){
      fetch("http://localhost:4000/removefromcart",{
         method:"POST",
         headers:{
            Accept:"application/form-data",
            "auth-token":`${localStorage.getItem("auth-token")}`,
            'Content-Type':"application/json",     
         },
         body:JSON.stringify({"itemID":itemId}),
      })
      .then((response)=>response.json())
      .then((data)=>console.log(data));
    }
   }
   
   // Function to clear cart (used after successful order)
   const clearCart = () => {
     const emptyCart = getDefaultCart();
     setCartItems(emptyCart);
     // Note: The backend already clears the cart in the database after order placement
   };
   
   // app.get("/getcart",fetchUser,async (req, res) => {
   //   console.log("HGetCart");
   //   let userData=await Users.findOne({_id:req.user.id});
   //   res.json(userData.cartData);
   // })
   
   const getTotalCartAmount=()=>{
      let totalamount=0;
      for(const item in cartItems)
      {
         if(cartItems[item]>0)
         {
            let itemInfo=all_product.find((product)=>product.id===Number(item))
            if(itemInfo) { // Add null check to avoid error
               totalamount+=cartItems[item]*itemInfo.new_price;
            } else {
               console.warn(`Product with id ${item} not found in all_product array`);
            }
         }
      }
         return totalamount;
   }
   
   const getTotalCartItems=()=>{
      let totalItem=0;
      for (const item in cartItems)
      {
          if(cartItems[item]>0)
          {
            totalItem+=cartItems[item];
          }
      }
      return totalItem;
   }
   
   const contextValue={
      getTotalCartItems,
      getTotalCartAmount,
      all_product,
      cartItems,
      addToCart,
      removeFromCart,
      clearCart
   }
   
   return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
   )
}

export default ShopContextProvider;

