// ItemList.js
import { useDispatch } from "react-redux";
import { addToCart,removeFromCart  } from "./redux/slice/CartSlice";

const ItemList = ({ items }) => {
  const dispatch = useDispatch();

  // Add item to cart
  const handleAdd = (item) => {
    const payload = {
      id: item?.card?.info?.id,
      name: item?.card?.info?.name,
      price:
        (item?.card?.info?.price
          ? item?.card?.info?.price
          : item?.card?.info?.defaultPrice) / 100,
      imageId: item?.card?.info?.imageId,
    };

    dispatch(addToCart(payload));
  };

  // Remove item from cart
  const handleRemove = (item) => {
    dispatch(removeFromCart(item?.card?.info?.id));
  };

  return (
    <div>
      {items?.map((item) => {
        const isVeg =
          item?.card?.info?.itemAttribute?.vegClassifier === "VEG";
        const rating = item?.card?.info?.ratings?.aggregatedRating?.rating;
        const offerInfo = item?.card?.info?.offerTags;
        const realOffer = offerInfo?.find((offer) => offer.title);

        return (
          <div
            key={item?.card?.info?.id}
            className="p-2 m-2 border-gray-200 border-b-2 flex flex-col sm:flex-row sm:items-center"
          >
            {/* Text Section */}
            <div className="flex-1 text-left">
              <div className="py-2">
                {realOffer && (
                  <span
                    className="block text-sm px-2 py-1 rounded-md w-fit"
                    style={{
                      backgroundColor: realOffer.backgroundColor,
                      color: realOffer.textColor,
                    }}
                  >
                    {realOffer.title} - {realOffer.subTitle}
                  </span>
                )}

                <span className="block font-bold text-base sm:text-lg">
                  {item?.card?.info?.name}
                </span>

                <div className="flex flex-row items-center space-x-2">
                  {isVeg ? (
                    <span className="text-green-600 text-lg">🟢</span>
                  ) : (
                    <span className="text-red-600 text-lg">🔴</span>
                  )}

                  {rating && (
                    <span className="block text-sm text-gray-500">
                      {rating} ⭐
                    </span>
                  )}

                  <span className="block text-sm text-gray-500">
                    ₹
                    {(item?.card?.info?.price
                      ? item?.card?.info?.price
                      : item?.card?.info?.defaultPrice) / 100}
                  </span>
                </div>

                <p className="text-xs sm:text-sm mt-1">
                  {item?.card?.info?.description}
                </p>
              </div>
            </div>

            {/* Image + Buttons */}
            <div className="relative mt-3 sm:mt-0 sm:ml-4 flex flex-col items-center">
              <button
                className="bg-black text-white rounded-lg py-2 px-4 mb-2"
                onClick={() => handleAdd(item)}
              >
                Add +
              </button>
              <button
                className="bg-red-500 text-white rounded-lg py-2 px-4"
                onClick={() => handleRemove(item)}
              >
                Remove -
              </button>

              <img
                className="res_image w-32 h-32 sm:w-24 sm:h-24 object-cover rounded-lg mt-2"
                src={
                  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300/" +
                  item?.card?.info?.imageId
                }
                alt="dish_icon"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
