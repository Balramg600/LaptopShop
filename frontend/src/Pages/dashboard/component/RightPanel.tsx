import Card from "./Card";


const data= [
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

const RightPanel = () => {


    return (
        <div className="min-h-screen bg-gray-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">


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

            {data.map((item)=>{
                return <Card key={item.model} {...item} />
            })}
        </div>
    );
};

export default RightPanel;