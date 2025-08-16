import { shopAndINstaMart } from "../Datas/ShopAndInstamartData";
function ShopInstamartItems() {
  return (
    <>
      <div className="w-[80%] container mx-auto py-4 mt-20 flex flex-col">
        <h1 className="text-2xl font-bold mb-4">Shop groceries on Instamart</h1>
        
        <div className="flex flex-row overflow-x-auto gap-6 scrollbar-hide mt-10 pb-10 justify-center items-center">
          {
            shopAndINstaMart.map((e) => (
              <div key={e.id} className="flex-shrink-0 w-[180px] text-center cursor-pointer transition   justify-center items-center hover:scale-90 container mx-auto">
                <img
                  className="w-[144px] h-[180px] object-cover rounded-md shadow-md"
                  src={`https://media-assets.swiggy.com/swiggy/image/upload/${e.imageId}`}
                  alt={e.description}
                />
                <h2 className="mt-2 text-sm font-medium text-center">{e.description}</h2>
              </div>
            ))
          }
        </div>
      </div>
    </>
  );
}

export default ShopInstamartItems;
