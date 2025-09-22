import { useEffect, useState } from "react";
import useLocation_Fetch from "./useLocation_Fetch";



const useResturantList=(resId)=>{
    const[location,setLocation]=useState();
    const [resInfo,setResInfo] = useState();
    const[latitude,setLattitude]=useState();
    const [longitude,setLongitude]=useState();

    const locationData=useLocation_Fetch();

    useEffect(()=>{
        fetchData()
    },[]);

      useEffect(() => {
    setLocation(locationData);
    setLattitude(locationData?.location?.latitude) ;
    setLongitude(locationData?.location?.longitude);// This will update whenever locationData changes
  }, []);


    console.log("location data",locationData)
    console.log("data of location", latitude,longitude)
    const API_endpoint =`https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=${latitude}&lng=${longitude}&restaurantId=${resId}&catalog_qa=undefined&submitAction=ENTER`;
    console.log("API_endpoint",API_endpoint)
    const fetchData=async ()=>{
        const response = await fetch(
            API_endpoint
            // `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=25.3176452&lng=82.9739144&restaurantId=${resId}&catalog_qa=undefined&submitAction=ENTER`
          );
        const resInfo=await response.json()
        setResInfo(resInfo?.data)
        console.log("resinfo",resInfo );
    }
    return resInfo
}
export default useResturantList;