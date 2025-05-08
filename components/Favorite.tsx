import React from "react";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useDispatch, useSelector } from "react-redux";
import { likeditem } from "../src/AppRedux/FavoriteSlice";
import { AddToBag } from "../src/AppRedux/BagSlice";
import { RootState } from "../src/AppRedux/store";
import { Product } from "../src/Typescript/typescript";

const Favorite = () => {
  const fav = useSelector((state: RootState) => state.Favorite.FavoritItem);
  const dispatch = useDispatch();

  const Favorite = (id: number) => {
    return fav.find((item: Product) => item.id === id);
  };
    if (fav.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-screen mt-9">
                <img src="https://www.svgrepo.com/show/532473/heart.svg" className="w-20 h-20" />
                <h1 className="m-5 text-3xl text-gray-700">You dont have any favorite item</h1>
            </div>
        )
    }
    return (
        <div className="flex flex-col justify-start items-center min-h-screen w-full">
            <h2 className="text-3xl font-medium mt-10 mb-3">Add your favorite items</h2>
            <div className="w-[80%]  flex flex-wrap justify-evenly  rounded-2xl ">
                {fav.map(item => (
                    <div key={item.id} className="bg-white w-2/5 lg:w-[23%] border-2 p-4 m-4 rounded-lg shadow-lg">
                        <img src={item.imageSrc} alt={item.title} className="rounded-md" />
                        <h3 className="mt-3 text-sm lg:text-base font-medium">{item.title}</h3>
                        <div className="flex flex-row-reverse justify-between items-center mt-2" >
                            <div
                                onClick={() => dispatch(likeditem(item))} className="cursor-pointer ml-1 mt-4" >
                                {Favorite(item.id)
                                    ? <FavoriteIcon style={{ color: 'red' }} />
                                    : <FavoriteBorderIcon />}
                            </div>
                            <button
                                onClick={() => dispatch(AddToBag(item))}
                                className="w-full mt-4 h-10 rounded-xl bg-green-500 text-white hover:bg-green-600 text-xs lg:text-base">
                                Add to bag
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Favorite;

