import { createSlice } from "@reduxjs/toolkit";

const CartSlice=createSlice({
name:"cartSlice",
initialState:{
    cartItems:[],
    cartCount:0
},


//   const myItemObj={
//     itemId:item?.id,
//     itemName:item?.name,
//     itemImageUrl:"https://media-assets.swiggy.com/swiggy/image/upload/"+item?.imageId,
//     isVeg:isVeg,
//     itemPrice:(mainPrice / 100)
//   }

reducers:{
    AddCartItems:(state,actions)=>{
const findItemObject=state.cartItems.find((element)=>element.itemId===actions.payload.itemId);
if(findItemObject?.eachItemCount>=1)
{
findItemObject.eachItemCount++;
}else{
 const newItemObj={
            ...actions.payload,
            eachItemCount:1
        }
      state.cartItems.push(newItemObj);
}

    console.log(state?.cartItems)
    console.log("object Count : ",state?.cartItems?.length)   
    },
    RemoveCartItems:(state,actions)=>{
  const itemId=  actions.payload;

const getNewItemCount=state.cartItems.find((element)=>element.itemId===itemId);
if(getNewItemCount?.eachItemCount>1)
{
    getNewItemCount.eachItemCount--;
}
else{
   const newObj=state.cartItems.filter((element)=>element.itemId!=itemId);
   
   state.cartItems=newObj;
}


    }, 
}

});


export const {AddCartItems,RemoveCartItems}= CartSlice.actions;

export default CartSlice.reducer;