import CheckOutItemsNavbar from "./CheckOutNavbar";
import { useDispatch, useSelector } from "react-redux";
import { AddCartItems, RemoveCartItems } from "../store/CartSlice";
import { useNavigate, Link } from "react-router-dom";

function CheckOutItems() {
  const addedItem = useSelector((store) => store.cartSlice.cartItems);
  const Navigate = useNavigate();
  const Dispatch = useDispatch();

  function addItem(i) {
    Dispatch(AddCartItems(i));
  }

  function deleteItems(i) {
    Dispatch(RemoveCartItems(i));
  }

  const subtotal = addedItem.reduce(
    (total, item) => total + item.itemPrice * item.eachItemCount,
    0
  );
  const gst = subtotal * 0.05;
  const delivery = 30;
  const total = subtotal + gst + delivery;

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <CheckOutItemsNavbar />

      <div className="container mx-auto px-4 py-10 w-[92%] max-w-5xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-3"></h1>

        {addedItem.length === 0 ? (
          <div className="text-center mt-20 text-gray-500 text-lg font-medium flex flex-col justify-center items-center">
            <img
              className="w-150"
              src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-illustration-download-in-svg-png-gif-file-formats--wishlist-bucket-shopping-state-pack-design-development-illustrations-1800917.png"
              alt=""
            />
            <br />
            <h1>No items in your cart.</h1>
            <br />
            <Link to="/">
              <button className="bg-orange-500 cursor-pointer hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-[10px] shadow-md transition duration-300">
                Go To Home Page
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid mt-20 border-2 border-gray-200 overflow-x-hidden overflow-y-auto h-140">
            {addedItem.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row items-center sm:items-start justify-between border-gray-200 p-5 transition"
              >
                <div className="w-full sm:w-24 h-24 overflow-hidden rounded-xl mb-4 sm:mb-0">
                  <img
                    src={item.itemImageUrl}
                    alt={item.itemName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 sm:ml-6 w-full">
                  <h2 className="text-xl font-bold text-gray-900">
                    {item.itemName}
                  </h2>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      item.isVeg ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {item.isVeg ? " Veg" : " Non-Veg"}
                  </p>
                </div>

                <div className="flex items-center border border-gray-300 overflow-hidden mt-4 sm:mt-0">
                  <button
                    className="px-4 py-2 text-xl font-bold text-green-600 hover:bg-gray-200"
                    onClick={() => {
                      deleteItems(item.itemId);
                    }}
                  >
                    -
                  </button>
                  <span className="px-5 py-2 text-lg font-semibold text-gray-800">
                    {item.eachItemCount}
                  </span>
                  <button
                    className="px-4 py-2 text-xl font-bold text-green-600 hover:bg-gray-200"
                    onClick={() => {
                      addItem(item);
                    }}
                  >
                    +
                  </button>
                </div>

                <div className="text-right mt-4 sm:mt-0 sm:ml-6">
                  <h3 className="text-lg font-bold text-gray-800">
                    ₹{(item.itemPrice * item.eachItemCount).toFixed(2)}
                  </h3>
                  <p className="text-xs text-gray-400 font-medium">
                    ₹{item.itemPrice} × {item.eachItemCount}
                  </p>
                </div>
              </div>
            ))}

      
          </div>
        )}
      <div className="bg-white mt-8 p-6 rounded-xl shadow-lg w-full max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Bill Details
              </h2>

              <div className="flex justify-between mb-2">
                <span className="text-gray-700 font-medium">Subtotal</span>
                <span className="text-gray-800 font-semibold">
                  ₹{subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between mb-2">
                <span className="text-gray-700 font-medium">GST (5%)</span>
                <span className="text-gray-800 font-semibold">
                  ₹{gst.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between mb-4">
                <span className="text-gray-700 font-medium">
                  Delivery Charges
                </span>
                <span className="text-gray-800 font-semibold">₹30.00</span>
              </div>

              <hr className="my-4" />

              <div className="flex justify-between text-xl font-bold">
                <span>Total Amount</span>
                <span>₹{total.toFixed(2)}</span>
              </div>

              <button
                className="mt-6 w-full bg-orange-600 font-bold hover:bg-orange-700 cursor-pointer text-white  py-3 rounded-xl transition duration-300"
              >
                Pay Now
              </button>
            </div>
      </div>
    </div>
  );
}

export default CheckOutItems;
