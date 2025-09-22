
import { useState } from "react";
import ItemList from "./ItemList";

const ResturantCatagory = ({data, showItem, setShowIndex} ) => {
  console.log("data", data)

  const handleClick = (e) => {
    console.log("event", e.target.hidden)
    setShowIndex( e.target.hidden); // This now works because it's a function
  };

  let listProp = data?.itemCards;
  console.log("listProp", listProp)

  return (
    <div className="w-6/12 mx-auto my-4 bg-gray-50 shadow-lg p-4">
      <div className="flex justify-between items-center">
        <span className="text-left">{data?.title}</span>
        <span className="text-right cursor-pointer"onClick={(e)=>handleClick(e) } >
          ⬇️
        </span>
      </div>
     {showItem && <ItemList items={listProp} />}
    </div>
  );
};
  
export default ResturantCatagory;
