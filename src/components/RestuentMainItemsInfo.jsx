import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import EachResturentItem from "./EachResturentItem";
function RestuentMainItemsInfo() {
  const { id } = useParams();
  const [bigItemsData, setBigItemsData] = useState([]);

  useEffect(() => {
    async function fetchFullData() {
      const proxy = "https://cors-anywhere.herokuapp.com/";
      const baseURL = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=18.5246091&lng=73.8786239&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`;
      let fullData = [];
      let nextOffset = "";
      let hasMore = true;

      while (hasMore) {
        const url = nextOffset ? `${baseURL}&nextOffset=${nextOffset}` : baseURL;
        const response = await fetch(proxy + url);
        const data = await response.json();

        const cards = data?.data?.cards || [];
        fullData.push(...cards);

        nextOffset = data?.data?.nextOffset;
        hasMore = !!nextOffset;
        console.log(fullData[fullData.length - 1].groupedCard.cardGroupMap.REGULAR.cards)
      }
      setBigItemsData(fullData[fullData.length - 1].groupedCard.cardGroupMap.REGULAR.cards);
    }
    fetchFullData();
  }, [id]);


  const [isVegSeleted, setIsvegSelected] = useState("both");
  return <>
    <div className="mt-50 w-[80%] flex flex-col container mx-auto justify-center" >
      <div className="flex">
        <div className="w-full flex">
          {
            isVegSeleted ==="veg" ?<div className="flex  relative border-2 px-3 items-center py-[7px] rounded-2xl border-gray-400 cursor-pointer pr-5 transition-600" onClick={() => { isVegSeleted=="veg" ? setIsvegSelected("nonveg") : setIsvegSelected("veg"); }}>
              <div className="w-11 h-[14px] bg-green-700 rounded-2xl "></div>
              <img className="w-5 h-5 object-cover  absolute right-5 z-0" src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnA_HF3NAPvORJX0cxM5OWweLygJR9_sKpFg&s"} />
            </div> : <div className="flex  relative border-2 px-4 items-center py-1 rounded-2xl border-gray-400 cursor-pointer pr-8"  onClick={() => { isVegSeleted=="veg" ? setIsvegSelected("nonveg") : setIsvegSelected("veg"); }}>
              <img className="w-5 h-5 object-cover z-200" src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnA_HF3NAPvORJX0cxM5OWweLygJR9_sKpFg&s"} />
              <div className="w-11 h-[14px] bg-gray-400 rounded-2xl absolute z-0"></div>
            </div>
          }
        </div>
        <div className="w-full flex items-baseline">
          {
            isVegSeleted==="veg"? <div className="flex  relative border-2 px-4 items-center py-1 rounded-2xl border-gray-400 cursor-pointer pr-8"  onClick={() => { isVegSeleted=="veg" ? setIsvegSelected("nonveg") : setIsvegSelected("veg"); }}>
              <img className="w-5 h-5 object-cover z-2" src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTINFWPFlIwIGkKZksoI0Kjr1V9jOU4fl86hw&s"} />
              <div className="w-11 h-[14px] bg-gray-400 rounded-2xl absolute"></div>
            </div>:<div className="flex  relative border-2 px-3 items-center py-[7px] rounded-2xl border-gray-400 cursor-pointer pr-5 transition-600"  onClick={() => { isVegSeleted=="veg" ? setIsvegSelected("nonveg") : setIsvegSelected("veg"); }}>
              <div className="w-11 h-[14px] bg-red-700 rounded-2xl "></div>
              <img className="w-5 h-5 object-cover z-2 absolute right-5" src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTINFWPFlIwIGkKZksoI0Kjr1V9jOU4fl86hw&s"} />
            </div>
          }
        </div>
      </div>
      {
        bigItemsData.map((e) => {
          if ("title" in e.card.card) {
            return <EachResturentItem key={e?.card?.card?.title} eachItems={e} vrgOrNot={isVegSeleted}></EachResturentItem>
          }
        })
      }
    </div>


  </>
}

export default RestuentMainItemsInfo;
