import HomePage from "./components/HomePage";
import ItemsMainPage from "./components/ItemsMainPage";
import { Route,Routes } from "react-router-dom";
import RestuentMainItemsInfo from "./components/RestuentMainItemsInfo";
import ItemsPageNavbar from "./components/ItemsPageNavbar";
import CheckOutItems from "./components/ChekOutItems";
import SearchPage from "./components/SeachItemsPage";

function App()
{
  return <>
<Routes>
  <Route path="/" element={<HomePage></HomePage>}></Route>
  <Route path="/resturent" element={<ItemsMainPage></ItemsMainPage>}></Route>
  <Route path="/info-items/:id" element={<><ItemsPageNavbar></ItemsPageNavbar><RestuentMainItemsInfo></RestuentMainItemsInfo></>}>   </Route>
  <Route path="/vijay-chekout"element={<CheckOutItems/>}></Route>
  <Route path="/vijay-search" element={<SearchPage/>}></Route>
</Routes>


{/* <HomePage></HomePage>
<ItemsMainPage></ItemsMainPage>resturent Page */}
  </>
}
export default App;