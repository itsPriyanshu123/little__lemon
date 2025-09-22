import React, { useEffect, useState } from "react";
import RestaurantCard,{RestaurantCardWithLable}from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useLocation from "../../Utills/useLocation_Fetch";
import { Restaurant_list_api } from "./constant";
import useLocation_Fetch from "../../Utills/useLocation_Fetch";
import { useDispatch, useSelector } from 'react-redux';
import {fetchResturant} from  './redux/slice/BodyReducer'

// import useOnlineStatus from "../../Utills/useOnlineStatus";

function filterData(searchText, restaurants) {
  const resFilterData = restaurants.filter((restaurant) =>
    restaurant?.info?.name.toLowerCase().includes(searchText.toLowerCase())
  );
  return resFilterData;
}


const Body = () => {
  const [searchText, setSearchText] = useState("");
  const [allRestaurants, setAllRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [clearSearch, setClearSearch] = useState(false);
  const [resList,setResList] = useState([]);
  const [location,setLocation] = useState();
  const[latitude,setLattitude]=useState();
  const [longitude,setLongitude]=useState();


  const PromtedLabel= RestaurantCardWithLable(RestaurantCard)
const locationData =useLocation_Fetch();


// implemetiong rtk here 

const{restReponse,resturantStatus}=useSelector((state)=>state.BodyReducer)
const dispatch=useDispatch();

console.log("value",restReponse);

useEffect(()=>{
  if(resturantStatus=='idle'){
    dispatch(fetchResturant())
  }
},[dispatch,resturantStatus,])


useEffect(() => {
  if (locationData?.location?.latitude && locationData?.location?.longitude) {
    setLattitude(locationData.location.latitude);
    setLongitude(locationData.location.longitude);
  }
}, [locationData]);
  // const onlineStatus=useOnlineStatus();

useEffect(()=>{
  if(latitude && longitude) {
    const API_endpoint=`https://www.swiggy.com/dapi/restaurants/list/v5?lat=${latitude}&lng=${longitude}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`
    getRestaurants(API_endpoint);
  }
})
  useEffect(() => {
    // Update filteredRestaurants whenever searchText changes
    searchData(searchText, allRestaurants);
  }, [searchText, allRestaurants]);

  async function getRestaurants(API_endpoint) {
    try {
      const response = await fetch(API_endpoint);
      const json = await response.json();

      async function checkJsonData(jsonData) {
        for (let i = 0; i < jsonData?.data?.cards.length; i++) {
          let checkData = json?.data?.cards[i]?.card?.card?.gridElements?.infoWithStyle?.restaurants;
          if (checkData !== undefined) {
            return checkData;
          }
        }
      }

      const resData = await checkJsonData(json);

      setAllRestaurants(resData);
      setFilteredRestaurants(resData);
    } catch (error) {
      console.log(error);
    }
  }

  const searchData = (searchText, restaurants) => {
    if (searchText !== "") {
      const filteredData = filterData(searchText, restaurants);
      setFilteredRestaurants(filteredData);
      setErrorMessage(filteredData.length === 0 ? "No matches restaurant found" : "");
    } else {
      setErrorMessage("");
      setFilteredRestaurants(restaurants);
    }
  };

  if (!allRestaurants) return null;
// if(onlineStatus ===false){
//   return (
//     <div className="error-container">
//       Please check your internet connection and try again
//     </div>
//   );
// }
  return (
    <>
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder="Search a restaurant you want..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        ></input>
        <button
          className="search-btn"
          onClick={() => {
            if (searchText.trim() === "") {
              setClearSearch(true);
            } else {
              setClearSearch(false);
            }
            // No need to call searchData here, it's already updated through useEffect
          }}
        >
          Search
        </button>
      </div>
      {errorMessage && <div className="error-container">{errorMessage}</div>}
      {allRestaurants?.length === 0 ? (
        <Shimmer />
      ) : (
        <div className="restaurant-list">
          {filteredRestaurants.map((restaurant) => (
            <Link
            key={restaurant?.info?.id}
             to={/restaurant/+restaurant?.info?.id}>
{
  // restaurant?.info?.locality==="Sigra"? (<PromtedLabel  {...restaurant?.info}/>):<RestaurantCard  {...restaurant?.info}/>

  <RestaurantCard {...restaurant?.info}/>
}
       
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default Body;
