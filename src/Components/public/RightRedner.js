import React from 'react'
import { motion } from "framer-motion";
const RightRedner = ({image,desc,index}) => {
  return (
 <div  className='flex flex-row justify-between items-center relative w-full'>
    <h1>right render</h1>


  {/* Content Section */}
  <motion.div
// Content appears on right for even, left for odd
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
  <motion.div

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
 </div>
  )
}

export default RightRedner