import { Link } from "react-router-dom";

function NavHomePage()
{
    return <>
<div className="bg-[#FF5200]  flex flex-col">
<div className="flex justify-around items-center pt-8   " >
<div>
<img className="w-[160px] h-[48px] cursor-pointer" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" alt="" />
</div>
    <div className="flex gap-8">
       <button className="h-[50px] cursor-pointer text-white font-bold ">Swiggy Corporate</button>
       <button className="h-[50px] cursor-pointer text-white font-bold ">Partner with us</button>
       <button className="h-[50px] justify-center items-center flex flex-row px-8 rounded-2xl cursor-pointer border-1 text-white font-bold ">Get the App <svg width="21" height="21" viewBox="0 0 21 21" fill="none" aria-label="rating-up-down-icon" aria-hidden="false" strokecolor="#FFFFFF" fillcolor="#FFFFFF"><path d="M12.634 3.45a1 1 0 0 0-1.365 1.462l4.827 4.506c.238.221.44.41.614.577H2.996a1 1 0 0 0 0 2h13.777c-.186.18-.41.39-.677.64l-4.769 4.45a1 1 0 0 0 1.365 1.462l4.817-4.495c.546-.51 1.03-.96 1.367-1.376.365-.449.664-.979.664-1.65 0-.672-.299-1.201-.664-1.65-.338-.415-.821-.866-1.367-1.376z" fill="#FFFFFF" fill-opacity="0.92"></path></svg></button>
       <button className="h-[50px]  text-white font-bold bg-black  px-8 rounded-2xl cursor-pointer">Sign in</button>
    </div>
</div>

<div className="relative mt-10 ">
                <img className="absolute left-0  h-[450px]  w-[250px]  " src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png" alt="" />
  <img className="absolute h-[450px]  w-[250px] right-0" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png" alt="" />


         <h1 className="text-center text-5xl text-white font-bold w-[50%] container mx-auto mt-14">Order food & groceries. Discover best restaurants. Swiggy it!</h1>
            </div>

            <div className="flex justify-center gap-4 w-[50%] mt-10 container mx-auto ">
                <div className=" bg-white rounded-2xl flex items-center py-4 px-5 cursor-pointer flex gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 18 23" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M10.115 21.8122C12.4772 19.4062 17.7886 13.4751 17.7886 8.78883C17.7886 3.79647 13.9976 0 9.00526 0C4.0129 0 0.210938 3.79647 0.210938 8.78883C0.210938 13.4755 5.52998 19.4073 7.89476 21.8129C8.51149 22.4403 9.49871 22.44 10.115 21.8122ZM8.99988 12.7888C11.4269 12.7888 13.3943 10.8214 13.3943 8.39441C13.3943 5.96745 11.4269 4 8.99988 4C6.57292 4 4.60547 5.96745 4.60547 8.39441C4.60547 10.8214 6.57292 12.7888 8.99988 12.7888Z" fill="#FF5200"></path></svg>
                    <h1 className="font-bold text-gray-700">Nillod Sillod chh sambhaji Nagar</h1> 
                </div>
                <div className=" bg-white rounded-2xl flex items-center cursor-pointer gap-15  py-4 px-10">
                    <h1 className="font-bold text-gray-700">Search for Resturerent and more</h1>
                    <svg aria-hidden="true" height="20" width="20" className="sc-dcJsrY gdFUin text-gray-500"><use xlink:href="/core/sprite-CXUBnqBy.svg#search20"></use></svg></div>
            </div>
            <div className="w-[80%] container mx-auto flex items-center justify-center mt-20">
            <Link to={"/resturent"}>    <img className="w-[350px] h-[320px] cursor-pointer  object-cover" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png" alt="" />
</Link>
                       <img className="w-[350px] h-[320px]  cursor-pointer object-cover" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png" alt="" />
           <img className="w-[350px] h-[320px] cursor-pointer object-cover" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png" alt="" />
            </div>
<div>

</div>
</div>
    </>
}
export default NavHomePage;