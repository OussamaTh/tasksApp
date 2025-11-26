

function PopUp({children,additionalStyling}){
    return(
        <>
            <div className={`popUp bg-[#38b000]  w-[400px] max-md:w-[250px] h-[100px] flex items-center justify-center rounded-[10px] ${additionalStyling}`}>
                <h1 className="text-center text-white text-[1.2rem] font-[600]">{children}</h1>
            </div>
        </>
    )
}
export default PopUp