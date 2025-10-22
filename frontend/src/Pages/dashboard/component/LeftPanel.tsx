import Accordion from "../../../Components/AccordionDesign";
import useStore from "../../../config/store.ts"

interface LeftPanelProps {
    options: any;
    onOptionChange: any;
}

const LeftPanel: React.FC<LeftPanelProps> = ({ options, onOptionChange }) => {
    const { allOptions = {}} = useStore();
    // console.log(data)
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, checked } = e.currentTarget;
        console.log(value)
        console.log(options)
        let updatedOptions = { ...options };
        updatedOptions[name] = updateCBs(options[name], checked, value);
        onOptionChange(updatedOptions);
    };

    const updateCBs = (inpValue: string | undefined, checked: boolean, value: string) => {
        let inpArr = inpValue ? inpValue.split(",") : [];
        if (checked) inpArr.push(value);
        else inpArr = inpArr.filter(v => v !== value);
        return inpArr.join(",");
    };

    const makeCheckboxes = (arr: string[], values: string[], name: string, label: string) => (
        <div className="">
            {/* <div className="font-semibold mb-2">{label}</div> */}
            {arr?.map(opt => (
                <label key={opt} className="flex items-center gap-2 mb-1 cursor-pointer">
                    <input
                        type="checkbox"
                        name={name}
                        value={opt}
                        checked={values.includes(opt)}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-gray-700">{opt}</span>
                </label>
            ))}
        </div>
    );
    const handleFilter=()=>{
        onOptionChange({});
    }
    const { brand = "", ram = "", processor = "", hardDisk = "", rating = "" } = options;

    return (
        <>
            <div className="flex justify-end p-2">
                <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={handleFilter}>
                    Clear Filter
                </button>
            </div>

            <Accordion title="Brand">
                {makeCheckboxes(allOptions.brand, brand.split(","), "brand", "Brand")}
            </Accordion>

            <Accordion title="RAM">
                {makeCheckboxes(allOptions.ram, ram.split(","), "ram", "RAM")}
            </Accordion>

            <Accordion title="Processor">
                {makeCheckboxes(allOptions.processor, processor.split(","), "processor", "Processor")}
            </Accordion>

            <Accordion title="Hard Disk">
                {makeCheckboxes(allOptions.hardDisk, hardDisk.split(","), "hardDisk", "Hard Disk")}
            </Accordion>

            <Accordion title="Rating">
                {makeCheckboxes(allOptions.rating, rating.split(","), "rating", "Rating")}
            </Accordion>
        </>
    );
};

export default LeftPanel;
