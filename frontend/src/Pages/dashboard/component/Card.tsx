import React from 'react';
import AddBuyButtons from '../../../Components/AddBuyBottons';
import { Trash2 } from "lucide-react";
import useStore from "../../../config/store.ts"


interface CardProps {
    id:number;
    image: string;
    brand: string;
    ram: string;
    hardDisk: string;
    rating: string;
    processor: string;
    price: number;
    cart:any;
}

const Card: React.FC<CardProps> = ({
    id,
    image,
    brand,
    ram,
    hardDisk,
    rating,
    processor,
    price,
    cart
}) => {
     const { removeFromCart} = useStore();

    return (
            <div className="bg-white text-gray-700 rounded shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                {/* <div className=' h-48 p-2'> */}
                    <img
                        className="w-[90%] m-5 h-[40vh] object-cover"
                        src={image}
                        alt={brand}
                        loading="lazy"
                    />
                {/* </div> */}

                <div className="p-4 flex flex-col gap-2">
                    <h2 className="font-semibold text-xl truncate" title={brand}>
                        {brand}
                    </h2>
                    <div>
                        <span className="px-3 py-1 rounded-full text-xs bg-gray-100 m-1">
                            RAM: {ram}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs bg-gray-100 m-1">
                            HDD: {hardDisk}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs bg-gray-100 m-1">
                            Processor: {processor}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs bg-gray-100 m-1">
                            Rating: {rating+"⭐"}
                        </span>
                    </div>
                    <div className="mt-3">
                        <span className="text-lg font-bold text-gray-800"> Rs. {price}</span>
                    </div>
                    {!cart?<AddBuyButtons id={id} disabled={false}/>:<>
                        <button
      onClick={()=>removeFromCart(id)}
      className="flex items-center gap-1 border px-3 py-1 rounded text-red-600 border-red-600 hover:bg-red-50"
    >
      <Trash2 size={16} />
      Remove
    </button>
</>}
                </div>
            </div>
    );
};

export default Card;

                                {/* <div className="card">
                            <img className="w-full object-cover" src="https://github.com/edufectcode/resources/raw/main/images/laptops1/lt01.jpeg" alt="Laptop" />
                            <div className="p-5 flex flex-col gap-3">
                                <span className="badge">stock ready</span>
                                <span className="badge">stock ready</span>
                            </div>
                            <h2 className="product-title" title="best laptop">Best Laptop</h2>
                            <div>
                                <span className="text-xl font-bold">
                                    RP 500.000
                                </span>
                                <div className="flex item-center gap-2 mt-1">
                                    <span className="text-sm line-through opacity-50">RP 600.000</span>
                                    <span className="discount-percent">save 20%</span>
                                </div>
                            </div>
                        </div> */}