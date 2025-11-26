import { useState } from "react"
import Input from "./Input";
import AddBtn from "./AddBtn";

function SideBar({onSubmit,onValueChange}){
    const [collapse,setCollapse] = useState(false);
    const [inputField,setInputField] = useState(true);

    function handleCollapse(){
        setCollapse((prev) => !prev)
        
    }
    function handleInputContainer(){
        setInputField((prev) => !prev)
    }

    let sideBarWidth = collapse ? "w-[0%]" : "w-[35%]" ;
    let itemsVisibility = collapse ? "hidden" : "block";
    let itemsVisibilityWithFlex = collapse ? "hidden" : undefined;
    
    let sideBarFlex = collapse ? "justify-center" : "justify-between"
    let sideBarStyle = `sideBarContainer flex flex-col-reverse justify-end mr-4 bg-[var(--secondary--color)] p-8 py-6 ${sideBarWidth} gap-5 max-lg:hidden`; 
    
    
    

    return(
        <>
        <div className={sideBarStyle } >
             
                <div className={`sideBarHeader  order-2 flex ${sideBarFlex} items-center`}>
                    <h1 className={`font-extrabold text-2xl ${itemsVisibility}`}>Tasks App</h1>
                    <button onClick={handleCollapse} className=" bg-[var(--secondary--color-2)] p-2 rounded-full cursor-pointer hover:opacity-90">
                        {collapse ? 
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="white"  className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                        </svg>
                        :
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none"  viewBox="0 0 24 24"                      strokeWidth="3" stroke="white"  className="size-6"><path strokeLinecap="round"                  strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>}
                        </button>
                </div>
                <AddBtn onSelect={handleInputContainer} visiblility={itemsVisibilityWithFlex} inputField={inputField}/>
                {inputField && <Input   onValueChange={onValueChange} onSubmit={onSubmit} visibility={itemsVisibilityWithFlex} />}
                
            
        </div> 
       
        </>
    )
}
export default SideBar