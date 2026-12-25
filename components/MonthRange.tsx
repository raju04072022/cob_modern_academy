
import CustomMonthPicker from "./CustomMonthPicker";
export default function MonthRange(
    {
        onChange, 
    }:
    {
        onChange:(e:{name:string, value:string,})=>void,
    }
) {
    return(
        <div className="flex items-center gap-5">
            <CustomMonthPicker 
            onChange={(e:string)=>{
            console.log("vvvvv", e);
            onChange({name:"start", value:e});
            }}
            placeholder="Select Start Date"
            />
            <span className="text-white">--</span>
            <CustomMonthPicker 
            onChange={(e:string)=>{
                onChange({name:"end", value:e});
            }}
            placeholder="Select End Date"
            
            />
        </div>
        
    )
 
}