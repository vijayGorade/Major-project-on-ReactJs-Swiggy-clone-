import { useState } from "react";
import EachNestedItems from "./EachNestedItems";

function EachResturentItem({ eachItems,vrgOrNot }) {

const [isOpen,setIsOpen]=useState(true);
function handleClickIsOpen()
{
    if(isOpen)
    {
setIsOpen(false);
    }
    else {
        setIsOpen(true)
    }
}

if(!isOpen)
{
return <>

   <div className="w-full container mx-auto flex flex-col justify-center items-center relative pt-10">
        <div className="w-[80%] text-left" onClick={handleClickIsOpen}>
         <div className="flex justify-between cursor-pointer p-2 bg-gray-100 rounded px-4">
             <h1 className="font-bold text-xl text-gray-700">
            {eachItems?.card?.card?.title}
          </h1>
    <img src="/src/assets/downArrow.png" className="h-7" alt="ting" />
         </div>
        </div>
    
      </div>
</>
}



  return (
    <>
      <div className="w-full container mx-auto flex flex-col justify-center items-center relative pt-10">
        <div className="w-[80%] text-left" onClick={handleClickIsOpen}>
         <div className="flex justify-between cursor-pointer p-2 bg-gray-100 rounded px-4">
             <h1 className="font-bold text-xl">
            {eachItems?.card?.card?.title}
          </h1>
    <img src="/src/assets/upArrow.png" className="h-7" alt="ting" />
         </div>
        </div>
        {eachItems?.card?.card?.itemCards?.map((e) => {
          return (
            <EachNestedItems key={e?.card?.info?.id} nestedItems={e} vrgOrNotCheck={vrgOrNot}/>
          );
        })}
      </div>
    </>
  );
}

export default EachResturentItem;
