import React, { useState } from "react";
import { ShoppingCart, CreditCard } from "lucide-react";
import useStore from "../config/store.ts"
import { useNavigate } from "react-router-dom";
import AddToCartAlert from "./AddToCartAlert.tsx";

type Props = {
  id:number;
  disabled?: boolean;
};

const AddBuyButtons: React.FC<Props> = ({id, disabled = false }) => {
  const {setSelectedId, addToCart} = useStore();    
  const [show, setShow]=useState(false);
  const navigate = useNavigate();
  
  const handleBuy=()=>{
    // console.log(id, "but that id");
    setSelectedId(id);
    navigate(`/checkout/${id}`);
  }

  const handleAddToCart=()=>{
    addToCart(id);
    setShow((prev)=>!prev)
    // alert(`Added id ${id} to cart`)
  }

  return (
    <div className="flex justify-center gap-3">
      <button
        type="button"
        onClick={handleAddToCart}
        disabled={show}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50"
      >
        <ShoppingCart className="w-4 h-4" />
        <span className="font-medium">ADD TO CART</span>
      </button>

      <button
        type="button"
        onClick={handleBuy}
        disabled={disabled}
        className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600 disabled:opacity-50"
      >
        <CreditCard className="w-4 h-4" />
        <span className="font-medium">BUY NOW</span>
      </button>
                  {show &&
                <AddToCartAlert
            title={`Added id ${id} to cart `} timer={3000}
        />
            }
    </div>
  );
};

export default AddBuyButtons;