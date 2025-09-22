import React from 'react';
import { motion } from "framer-motion";

const LeftRender = ({ image, desc, index }) => {
  return (
    <div className='flex flex-row justify-between items-center relative w-full'>

      <motion.div
        className='w-1/2' // Ensure the image takes up half the width
        initial={{ opacity: 0, x: -200 }} // Start the animation from the left
        whileInView={{ opacity: 1, x: 0 }} // Move to its original position
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 20,
          duration: 1.5,
        }}
      >
        <img
        
          src={image || "https://via.placeholder.com/150"} // Fallback to placeholder image
          alt="History"
          className="w-full h-auto object-cover"
        />
      </motion.div>
      <motion.div
        className='w-1/2 text-left' // Ensure the text takes up half the width and is aligned to the left
        initial={{ opacity: 0, x: 200 }} // Start the animation from the right
        whileInView={{ opacity: 1, x: 0 }} // Move to its original position
        transition={{
          type: "spring",
          stiffness: 50,
          damping: 20,
          duration: 1.5,
        }}
      >
        <p>{desc}</p>
      </motion.div>
    </div>
  );
}

export default LeftRender;
