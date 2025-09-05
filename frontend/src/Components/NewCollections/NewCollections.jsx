import React ,{useState,useEffect} from "react";

import "./NewCollections.css"; // Assuming you have a CSS file for styling
// import new_colletion from "../Assets/new_collections"; // Assuming the image file is named correctly
import Item from "../Item/Item"; // Adjust the import path as necessary
export const NewCollections = () => {

  const [new_collection,setNew_collection] = useState([]);
  useEffect(()=>{
    fetch("http://localhost:4000/newcollections")
    .then((response)=>response.json())
    .then((data)=>setNew_collection(data));
  },[])
//   useEffect(() => {
//   fetch("http://localhost:4000/newcollection")
//     .then((res) => res.json())
//     .then((data) => {
//       console.log("New collection data:", data); // 👈 Add this
//       setNew_collection(data);
//     });
// }, []);

  return (
    <div className="new-collections">
      <h1 id='new-collections'>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {new_collection.map((item, i) => {
          return (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          );
        })}
      </div>
    </div>
  );
};
