import { FC, useEffect, useState } from "react";
import queryString from "query-string";
import LeftPanel from "./component/LeftPanel";
import { useNavigate, useLocation } from "react-router-dom";
import useStore from "../../config/store.ts"
import Card from "./component/Card";
import http from "../../services/httpService.ts";
import { getPageFromPathname } from '../../utils/utils.ts'


interface FilterOptions {
    brand?: string[];
    ram?: string[];
    processor?: string[];
    hardDisk?: string[];
    rating?: string[];
}


const Dashboard: FC = () => {
    const navigate = useNavigate();   
    const location = useLocation();
    const { data=[], setData} = useStore();
    // const [data, setData]=useState([])
    const [pagination, setPagination]=useState({total:0, page:1, perPage:6, startIndex:1, endIndex:6, query:""});
    const queryParams: FilterOptions = queryString.parse(location.search, { arrayFormat: "comma" }) as FilterOptions;
    // console.log(location.search)

    const addToQueryString = (
        str: string,
        paramName: string,
        paramValue?: string
    ): string => {
        if (!paramValue) return str;
        return str
            ? `${str}&${paramName}=${encodeURIComponent(paramValue)}`
            : `${paramName}=${encodeURIComponent(paramValue)}`;
    };

    const makeSearchString = (options: any): string => {
        const { brand, ram, processor, hardDisk, rating } = options;
        console.log(options, "optiondasddfasdf")
        let searchStr = "";
        searchStr = addToQueryString(searchStr, "brand", brand);
        searchStr = addToQueryString(searchStr, "ram", ram);
        searchStr = addToQueryString(searchStr, "processor", processor);
        searchStr = addToQueryString(searchStr, "hardDisk", hardDisk);
        searchStr = addToQueryString(searchStr, "rating", rating);
        return searchStr;
    };


    const callURL = (url: string, options: FilterOptions) => {
        const searchString = makeSearchString(options);
        navigate(`${url}?${searchString}`);
    };

    const handleOptionChange = (options: FilterOptions) => {
        callURL("/dashboard/1", options);
    };
    const goToPage = (page:number) => {
        console.log(page)
        navigate(`/dashboard/${page}${pagination.query}`);
    };


    useEffect(() => {
      const fetchOptions = async () => {
        try {
          const query=location.search||""
          const page=+getPageFromPathname(location.pathname)||1     
        //   console.log(query, page);
          const response: any = await http.get(`/products/${page}${query?query:""}`);
          setData(response.data.data);
          const startIndex=(page-1)*pagination.perPage;
          const endIndex=response.data.count>startIndex+pagination.perPage-1? startIndex+pagination.perPage-1:response.data.count-1
          setPagination((prev)=>({...prev, total:response.data.count, page, startIndex, endIndex, query }))
          
        //   console.log(pagination, "dataddfdfd");
        } catch (error) {
          console.error("Error fetching options:", error);
        }
      };
    
      fetchOptions();
    }, [location]);
// console.log(pagination, "dataddfdfd");

    return (
        <div className="flex flex-col md:flex-row h-full overflow-x-hidden">
            <div className="flex flex-col h-auto md:w-1/5 ">
                <LeftPanel options={queryParams} onOptionChange={handleOptionChange} />
            </div>
            <div className="md:w-4/5">
                <div className="min-h-screen bg-gray-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
                    {data?.map((item:any) => {
                        return <Card key={item.model} {...item} cart={false}/>
                    })}
                </div>
                <div className="flex justify-center">
                    <div className="flex flex-col items-center justify-center mb-4">
                        <p>shwoing {pagination.startIndex+1} to {pagination.endIndex+1} of {pagination.total} Items</p>
                        <div className="inline-flex mt-2 xs:mt-0 ">
                            <button className="flex items-center justify-center px-3 h-8 text-sm font-medium bg-blue-500 text-white rounded-s hover:bg-blue-600" disabled={pagination.page<=1} onClick={()=>goToPage(pagination.page-1)}>
                                <svg className="w-3.5 h-3.5 me-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5H1m0 0 4 4M1 5l4-4"></path>
                                </svg>
                                Prev
                            </button>
                            <button className="px-4 bg-white">
                                {pagination.page}
                            </button>
                            <button className="flex items-center justify-center px-3 h-8 text-sm font-medium bg-blue-500 text-white rounded-e rounded-e hover:bg-blue-600" disabled={pagination.endIndex==pagination.total-1} onClick={()=>goToPage(pagination.page+1)}>
                                Next
                                <svg className="w-3.5 h-3.5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
//navigate(`dashboard/${page}${query?query:""`)