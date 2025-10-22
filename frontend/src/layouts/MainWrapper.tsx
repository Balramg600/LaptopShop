import { Outlet } from "react-router-dom";
import useStore from "../config/store.ts"
import http from "../services/httpService.ts";
import React,{ useEffect } from "react";
const data=[
    {
        "id": 1,
        "model": "AX4581",
        "brand": "Acer",
        "ram": "4GB",
        "hardDisk": "500GB",
        "rating": "3",
        "processor": "i3",
        "image": "https://github.com/edufectcode/resources/raw/main/images/laptops1/lt01.jpeg",
        "price": 26250
    },
    {
        "id": 2,
        "model": "HB2881",
        "brand": "HP",
        "ram": "4GB",
        "hardDisk": "250GB",
        "rating": "4",
        "processor": "i3",
        "image": "https://github.com/edufectcode/resources/raw/main/images/laptops1/lt02.jpeg",
        "price": 24000
    },
    {
        "id": 3,
        "model": "DM811",
        "brand": "Dell",
        "ram": "4GB",
        "hardDisk": "1TB",
        "rating": "3",
        "processor": "i3",
        "image": "https://github.com/edufectcode/resources/raw/main/images/laptops1/lt03.jpeg",
        "price": 31500
    },
    {
        "id": 4,
        "model": "AP629",
        "brand": "Acer",
        "ram": "6GB",
        "hardDisk": "1TB",
        "rating": "2",
        "processor": "i3",
        "image": "https://github.com/edufectcode/resources/raw/main/images/laptops1/lt04.jpeg",
        "price": 31500
    },
    {
        "id": 5,
        "model": "AT820",
        "brand": "Acer",
        "ram": "8GB",
        "hardDisk": "1TB",
        "rating": "4",
        "processor": "i5",
        "image": "https://github.com/edufectcode/resources/raw/main/images/laptops1/lt01.jpeg",
        "price": 63000
    },
    {
        "id": 6,
        "model": "HK008",
        "brand": "HP",
        "ram": "6GB",
        "hardDisk": "250GB",
        "rating": "3",
        "processor": "i5",
        "image": "https://github.com/edufectcode/resources/raw/main/images/laptops1/lt02.jpeg",
        "price": 42000
    }
]
const MainWrapper: React.FC = () => {
    const {setAllOptions, setData } = useStore();
    
    useEffect(() => {
      const fetchOptions = async () => {
        try {
          const response: any = await http.get("/options");
          setAllOptions(response.data.data);
        //   setData(data)
        //   console.log(response.data.data);
        } catch (error) {
          console.error("Error fetching options:", error);
        }
      };
    
      fetchOptions();
    }, []);

  return (
    <div className="h-screen bg-gray-100 w-screen flex flex-col ">
      <Outlet />
    </div>
  );
};

export default MainWrapper;