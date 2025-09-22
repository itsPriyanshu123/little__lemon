import React from "react";
import { motion } from "framer-motion";
import CustomCarousel from "../../Components/child_components/CustomeCaraousel";
import LeftRender from "../public/LeftRender";
import RightRedner from "../public/RightRedner";

const HistorySection = ({ image, desc, index }) => {
const position = index%2===0?200:-200;


  return (
    <div className="parent_div grid grid-cols-1 md:grid-cols-2 gap-4 items-center p-4">
      {/* Image Section */}

  {
    index%2===0?<RightRedner image={image} desc={desc} index={index}/>:<LeftRender image={image} desc={desc} index={index}/>
  }
      
     

      {/* Content Section */}


      {/* Carousel Section */}
      {/* If you have a carousel, make sure it’s correctly implemented here */}

    </div>
  );
};

export default HistorySection;
