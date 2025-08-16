import { foodData1,foodData2 } from "../Datas/HomePageDataFood";

function ItemsMainPageItems()
{


    return <>
    <div className="mt-30">
        
    <div className="flex w-[95%]  overflow-x-auto justify-center container mx-auto flex-col mt-10 no-scrollbar">
        <h1 className="font-bold text-2xl text-gray-700">What's on your mind?</h1>
 <div className="flex gap-10 overflow-x-auto pb-5 no-scrollbar">{
 [...foodData1,...foodData2].map((eachItem)=>{
        return <img key={eachItem.id} className="w-[144px] h-[180px] object-cover cursor-pointer" src={`https://media-assets.swiggy.com/swiggy/image/upload/${eachItem.imageId}`} alt="" />
    })
 }
 </div>

 </div>
 </div>
    </>
}
export default ItemsMainPageItems;