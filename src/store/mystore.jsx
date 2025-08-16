import { configureStore } from "@reduxjs/toolkit";
import Myreducer from "./CartSlice";


const myStore=configureStore({
reducer:{
    cartSlice:Myreducer
}
})

export default myStore;