import { foodData1,foodData2 } from "../Datas/HomePageDataFood";

function ItemsMain()
{

    return <>
    <div className="flex w-[80%]  overflow-x-auto justify-center container mx-auto flex-col mt-10">
 <div className="flex gap-10">{
 foodData1.map((eachItem)=>{
        return <img key={eachItem.id} className="w-[144px] h-[180px] object-cover cursor-pointer" src={`https://media-assets.swiggy.com/swiggy/image/upload/${eachItem.imageId}`} alt="" />
    })
 }
 </div>
 <div className="flex gap-10 pb-20">{
 foodData2.map((eachItem)=>{
        return <img key={eachItem.id} className="w-[144px] h-[180px] object-cover cursor-pointer" src={`https://media-assets.swiggy.com/swiggy/image/upload/${eachItem.imageId}`} alt="" />
    })
 }
 </div>
 </div>
    </>
}
export default ItemsMain;