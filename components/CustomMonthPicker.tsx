import { useState } from "react";

const months = [
  {label:"Jan",value:'01', },
  {label:"Feb", value:'02', }, 
  {label:"Mar",value:'03', }, 
  {label:"Apr",value:'04', }, 
  {label:"May",value:'05', }, 
  {label:"Jun",value:'06', }, 
  {label:"Jul",value:'07', }, 
  {label:"Aug",value:'08', }, 
  {label:"Sep",value:'09', }, 
  {label:"Oct",value:'10', }, 
  {label:"Nov",value:'11', }, 
  {label:"Dec",value:'12', }, 
];

export default function CustomMonthPicker({onChange, placeholder='Select'}:
    {onChange:(e:string)=>void,
    placeholder:string,

    }
) {
  const [selected, setSelected] = useState<string|null>(null);
  const [open, setOpen] = useState(false);
//   const year = new Date().getFullYear();
   const [year, setYear] = useState(new Date().getFullYear());

  return (
    <div style={{ position: "relative", width: "15rem" }}>
      {/* Input */}
      <div
      className="text-white"
        style={{
          padding: "10px",
          border: "1px solid #ccc",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        {selected ?
         <div className="flex justify-between items-center">
            <p onClick={() => setOpen(!open)}>{months[Number(selected)-1].label}, {year} </p>
             <button className="cursor-pointer text-sm"
             onClick={()=>{
                 setSelected(null);
                 setYear(new Date().getFullYear());
                onChange('');
             }}
             >❌</button>
         </div>
        :<div className="w-full h-full" onClick={() => setOpen(!open)}> {placeholder}</div>}
      </div>

      {/* Dropdown */}
      {open && (
        <div  style={{
            position: "absolute",
            top: "45px",
            width: "100%",
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "6px",
            display:"flex",
            flexDirection:"column",
            padding: "10px",
            gap:'1rem',
            zIndex: 10
          }}>
       
        <div className="gap-5 items-center flex self-center">
            <button onClick={() => setYear(year - 1)}>◀</button>
            <span>{year}</span>
            <button onClick={() => setYear(year + 1)}>▶</button>
        </div>
       
        <div className="grid gap-1 w-full"
        style={{gridTemplateColumns:'repeat(3, 1fr)'}}
        >
          {months.map((m, i) => (
            <div
              key={i}
              onClick={() => {
                setSelected(m.value);
                setOpen(false);
                onChange(`${year}-${m.value}`);
              }}
              style={{
                background: Number(selected) === i+1 ? "#007bff" : "#f9f9f9",
                color: Number(selected) === i+1 ? "#fff" : "#000"
              }}
              className="text-center cursor-pointer p-1 rounded-md"
            >
              {m.label}
            </div>
          ))}
        </div>
        </div>
      )}
    </div>
  );
}