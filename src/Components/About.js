// import food from "../Images/burger-image.png";
import { useState } from "react";
import HistorySection from "./child_components/HistorySection";
import { fetchData } from "./redux/slice/AboutReducer";
import { useDispatch, useSelector } from 'react-redux';
import AboutFrom from "./child_components/AboutFrom";

const About = () => {

  const [visible, setVisible] = useState(true);
  const dispatch = useDispatch();
  useSelector=((aboutData,aboutReducer,loading,error)=>{
    state=>state.about
  })
  // useEffect(()=>{
  //   dispatch(fetchData())
  // },[dispatch])




  const carouselData = [
    {
      imageUrl:
        "https://png.pngtree.com/thumb_back/fh260/background/20230519/pngtree-steak-on-wooden-board-with-spices-image_2578639.jpg",
      title: "Slide 1",
      description: "This is the first slide description",
      key:1,
    },
    {
      imageUrl:
        "https://c.ndtvimg.com/2021-03/69go9vko_copper-thali_625x300_10_March_21.jpg",
      title: "Slide 2",
      description: "This is the second slide description",
      key:2,
    },
    {
      imageUrl:
        "https://banner2.cleanpng.com/20240319/oye/transparent-chef-hat-smiling-chef-in-black-and-white-portrait65fa63e8024613.66008222.webp",
      title: "Slide 3",
      description: "This is the third slide description",
      key:3,
    },
  ];

  function ExpandistorySection() {
    const targetSection = document.getElementById("history_Section");
    if (targetSection) {
      setVisible(!visible);
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div class=" flex flex-col items-center">
      <div className="about-container ">
        <div className="about-left">
          <h1 className="text-red-400">
            Welcome to <br /> The world of <br />{" "}
            <span>Tasty & Fresh Food</span>
          </h1>
          <h4>
            "Better you will feel if you eat a Food<span>Fire</span> healthy
            meal"
          </h4>
        </div>
        <div className="about-right">
          <img
            src={
              "https://media.istockphoto.com/id/520410807/photo/cheeseburger.jpg?s=612x612&w=0&k=20&c=fG_OrCzR5HkJGI8RXBk76NwxxTasMb1qpTVlEM0oyg4="
            }
            alt="Food Image"
          />
        </div>
      </div>
      {visible && (
        <button
          onClick={ExpandistorySection}
          type="button"
          class=" 
         animate-bounce  py-2.5 px-5 me-2 mb-2 text-sm
          font-medium text-gray-900 focus:outline-none
           bg-white rounded-lg border border-gray-200
            hover:bg-gray-100 hover:text-blue-700 
            focus:z-10 focus:ring-4 focus:ring-gray-100
             dark:focus:ring-gray-700 dark:bg-gray-800
              dark:text-gray-400 dark:border-gray-600 
              dark:hover:text-white dark:hover:bg-gray-700"
        >
          Explore More
        </button>
      )}

      {/* history section  */}

      <section id="history_Section" className="mt-11 flex flex-col text-center">
        <h2 className="font-serif from-neutral-800 ">About Us</h2>
        {
          carouselData.map((item)=>{
            return <HistorySection image={item.imageUrl} key={item.title} desc={item.description} index={item.key}/>;
          })
        }
        {/* <HistorySection carouselData={carouselData} /> */}
        
      </section>
      <AboutFrom/>
    </div>
  );
};

export default About;
