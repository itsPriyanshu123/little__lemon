import React, { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { motion } from 'framer-motion';
import { useParams } from "react-router-dom";
import Menu from "./Menu";
import Face from "./Face";
import useResturantList from "../../Utills/useResturantList";
import ResturantCatagory from "./ResturantCatagory";



const Restaurant = () => {
  // ================== State ======================
  const [resInfo, setResInfo] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const[showIndex,setShowIndex] = useState()
 

  // Extract restaurant ID from URL params
  const { id } = useParams();

  const resInfoList=useResturantList(id);


  // console.log("online status: " + onlineStatus)


  // =================== API Calls =====================
  useEffect(() => {
    
    const getResInfo = async () => {
      try {
        const response = await fetch(
          `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=25.3176452&lng=82.9739144&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`
        );
        const json = await response.json();
        

        setResInfo(json?.data); // Set only the `data` part if needed
      } catch (error) {
        console.error("Failed to fetch restaurant info:", error);
      }
    };

    getResInfo();
  }, [id]);

  useEffect(() => {
    console.log("Updated resInfo:", resInfo); // Logs whenever resInfo changes
  }, []);
  console.log('resinfo', resInfo)

  if (!resInfo) {
    return (
      <div style={{ marginTop: "80px" }}>
        <Shimmer />
      </div>
    );
  }

  // Safely access restaurant information
  console.log("resInfo", resInfo);
  const restaurantInfo = resInfo?.cards[2]?.card?.card?.info;
  const itemCards = resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card?.carousel;
  // const offers= resInfo?.cards[2]?.card?.card?.info?.aggregatedDiscountInfo?.descriptionList;
    // const itemCards = resInfo?.cards[2]?.groupedCard?.cardGroupMap?.REGULAR?.cards[1]?.card?.card?.itemCards;


    const itemCatagory=resInfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards.filter((c)=>c?.card?.card?.["@type"]==="type.googleapis.com/swiggy.presentation.food.v2.ItemCategory");
    const itemCard=itemCatagory[0]?.card?.card?.itemCards;
console.log("item catagory",itemCatagory)

  const {
    name,
    locality,
    costForTwoMessage,
    cuisines,
    avgRatingString,
    sla,
    cloudinaryImageId,
  } = restaurantInfo || {}; // Destructure safely

  console.log("name",restaurantInfo)


  



  return (
        <div className="list_div">

          
      {restaurantInfo && (
        <Face
          name={name}
          locality={locality}
          costForTwoMessage={costForTwoMessage}
          cuisines={cuisines}
          avgRatingString={avgRatingString}
          sla={sla?.minDeliveryTime}
          cloudinaryImageId={cloudinaryImageId}
        />
      )}
      {/* {
        itemCatagory.map((item,index)=>(
      
          <ResturantCatagory
            data={item?.card?.card}
           
            showItem={index===showIndex?true:false}
            setShowIndex={()=>setShowIndex(index)}
            />
        ))
      } */}
      {
        itemCatagory.map((item, index) => (
          <ResturantCatagory
            key={index}
            data={item?.card?.card}
           
            showItem={index===showIndex?true:false}
            setShowIndex={()=>setShowIndex(index)}
          />
        ))
        
      }
      {itemCards && itemCards.length > 0 ? (
        itemCards.map((item) => (
          // <Menu
          //   key={item.card.info.id}
          //   name={item.card.info.name}
          //   image={item.card.info.imageId}
          //   description={item.card.info.description}
          //   price={item.card.info.price}
          // />
          <Menu
          key={item.dish.info.id}
          name={item.dish.info.name}
          image={item.dish.info.imageId}
          description={item.dish.info.description}
          price={item.dish.info.price}
        />
        ))
      ) : (
        <p>No items available</p>
      )}
     
    </div>

  );
};


export default Restaurant;
