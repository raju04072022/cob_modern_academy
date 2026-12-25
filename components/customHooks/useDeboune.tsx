import { useCallback, useState } from "react";
import { debounce } from "./../../utility/debounce";
export const useDebounce = <
  T,
  K extends keyof T
>(
  data: T[],
  keys: K[]
) => {
  
 const[debouncCall, setDebounceCall]=useState(false);
 const [searchedData, setData]=useState<T[]>([])
  const debounceFetch = useCallback(debounce(
    (value: string) => {
      if (!value.trim()) {
        setData(data);
        return;
      }
      const filtered = data.filter((item) =>
        keys.some((k) => {
          setDebounceCall(true);
          const fieldValue = item[k];
          return (
            typeof fieldValue === "string" &&
            fieldValue.toLowerCase().includes(value.trim().toLowerCase())
          );
        })
      );     
       setData(filtered);    
    }, 500), [data]);
  return { debounceFetch, searchedData:debouncCall?searchedData:data };
};