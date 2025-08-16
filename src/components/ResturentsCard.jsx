import { resturentData } from "../Datas/ResturentData";
import { useState } from "react";

function ResturerentCard()
{

 const [dataArrResturent,ResturentData]=useState([...resturentData.card.card.info[0].stackedDetails.dineoutRestaurants.restaurants,...resturentData.card.card.info[1].stackedDetails.dineoutRestaurants.restaurants,...resturentData.card.card.info[2].stackedDetails.dineoutRestaurants.restaurants])
console.log(dataArrResturent[1].info.customerOffer.info.description)

return <>
<div className="container mx-auto flex flex-col w-[90%] mt-10" >
    <h1 className="mb-10 font-bold text-gray-700 text-2xl">Discover best restaurants on Dineout</h1>
    <div className="flex flex-row w-[100%] overflow-x-auto overflow-y-hidden gap-5 items-center px-5 pb-10 container mx-auto" >
        {
        dataArrResturent.map((eachResturent)=>{
return <div key={eachResturent?.info?.id} className="rounded-md">
  <div className="w-[326px] h-[189px] relative rounded-md overflow-hidden">
    <img
      className="object-cover w-full h-full"
      src={`https://media-assets.swiggy.com/swiggy/image/upload/${eachResturent?.info?.mediaFiles[0]?.url}`}
      alt={eachResturent?.info?.name}
    />
    <div className="absolute bottom-0 left-0 w-full h-[60px] bg-black/60 z-10"></div>
    <h1 className="text-white font-bold text-lg absolute bottom-2 left-3 z-20">
      {eachResturent?.info?.name}
    </h1>
 
  </div>
  <div className="flex justify-between mt-2">
    <p className="text-gray-500 font-[600]  text-[14px]" >{
        eachResturent?.info?.cuisines.join(" ● ")}</p>
     <p  className="text-gray-500 font-[600]  text-[14px]">{eachResturent?.info?.costForTwo}</p>
  </div>

  <div className="flex justify-between mt-1">
    <p className="text-gray-500 font-[600]  text-[14px]" >{
      eachResturent?.info?.locationInfo?.formattedAddress.slice(0,40)}...</p>
     <p  className="text-gray-500 font-[600]  text-[14px]">{eachResturent.info.locationInfo.distanceString}</p>
  </div> 
  <div></div>
<div className=" text-gray-500 font-[600] gap-2 text-[13px] flex w-[150px] mt-2 items-center px-2 bg-gray-200 rounded-2xl"><img className="w-3 h-3" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/dineout/rx-card/highlights/book.png" alt="" /><p>table booking</p></div>
<button className="mt-3 flex justify-center items-center gap-1 bg-green-700 px-10 py-3 rounded-2xl cursor-pointer text-white text-[13px]  font-bold container mx-auto"><img className="w-[26px] object-cover h-[20px]" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/dineout/rx-card/OFFER.png" alt="" /><p>{eachResturent?.info?.offerInfoV2?.otherOffers?.offers[0]?.header} off on pre-booking</p></button>
<button className="mt-3 flex justify-center items-center gap-1 bg-green-200 px-10 py-2 rounded-2xl cursor-pointer text-green-600  font-bold container mx-auto"><p>{eachResturent.info.customerOffer.info.description}</p></button>

</div>
        })
        }
    </div>
</div>
    </>
}
export default ResturerentCard;