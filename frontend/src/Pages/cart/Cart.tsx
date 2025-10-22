import React from "react";
import useStore from "../../config/store"
import { useNavigate } from "react-router-dom";
import Card from "../dashboard/component/Card";



const Cart: React.FC = () => {
    const { cartItems = [], clearCart } = useStore();
    const navigate = useNavigate();


    return (
        <div className="flex flex-col items-center justify-center pt-8 bg-gray-100 overflow-x-hidden pb-5">
            <div className="bg-gray-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 mt-[500px]">
                {cartItems?.map((item) => {
                    return <Card key={item.modal} {...item} cart={true} />
                })}
            </div>
            {/* <hr className="bg-blue-900"/> */}
            {cartItems.length>0?<div className="flex justify-center gap-2">
                                <button
                    onClick={clearCart}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                >
                    Clear Cart
                </button>
                <button
                    onClick={()=>navigate("/checkout/true")}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                    Proceed to Buy
                </button>
            </div>:<>
            <h1>Cart is empty</h1>
            </>}
        </div>
    );
};

export default Cart;