import React, { useEffect, useState } from "react";
import axios from "axios";

const Card = () => {
  const [userdata, setuserdata] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((products) => {
        setuserdata(products.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      {userdata.map((data) => {
        return (
          <div className=" w-70 flex-col items-center overflow-x-hidden overflow-y-auto justify-center border-2 rounded-md  text-xl capitalize">
            <div className="flex items-center justify-center w-[100%] ">
              <div className="w-[80%] h-80 p-5 rounded-sm bg-contain bg-no-repeat bg-center">
                <img
                  className="w-[100%] h-[100%] object-contain "
                  src={data.image}
                  alt="image "
                />
              </div>
            </div>
            <div className="w-[100%] flex-col text-center text-base">
              <p className="text-sm ">TITLE: {data.title}</p>
              <h3 className="font-semibold">price: {data.price}</h3>
              <h3>category: {data.category} </h3>
              <h2>rating: {data.rating.rate} </h2>
            </div>
          </div>
        );
      })}
    </>
  );
};
export default Card;
