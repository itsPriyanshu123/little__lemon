import React from "react";
import { Carousel } from "flowbite-react";

const CustomCarousel = () => {
  // Define your carousel data array
  const carouselData = [
    {
      imageUrl:
        "https://png.pngtree.com/thumb_back/fh260/background/20230519/pngtree-steak-on-wooden-board-with-spices-image_2578639.jpg",
      title: "Slide 1",
      description: "This is the first slide description",
    },
    {
      imageUrl:
        "https://c.ndtvimg.com/2021-03/69go9vko_copper-thali_625x300_10_March_21.jpg",
      title: "Slide 2",
      description: "This is the second slide description",
    },
    {
      imageUrl:
        "https://banner2.cleanpng.com/20240319/oye/transparent-chef-hat-smiling-chef-in-black-and-white-portrait65fa63e8024613.66008222.webp",
      title: "Slide 3",
      description: "This is the third slide description",
    },
  ];

  return (
    <div className="w-full h-auto  bg-red-500">
      <Carousel className="bg-slate-500">
        {carouselData.map((item, index) => (
          <div key={index} className="text-center">
            <img alt={item.title} src={item.imageUrl} className="w-full h-auto object-cover" />
            <h3 className="text-lg font-bold mt-4">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default CustomCarousel;
