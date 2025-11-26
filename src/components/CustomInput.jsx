function CustomInput({additionalStyling,label,WrapperName="input",children,...props}){
    return(
        <>
            <div className="">
                <label required  className="font-extrabold">{label}</label><br />
                <WrapperName  className={`bg-[var(--primary--color)] border-2 border-[#4c4653] my-[2px] py-1 px-[5px] rounded-[10px] w-full ${additionalStyling}`} {...props} >{children}</WrapperName>    
            </div>
        </>
    )
}
export default CustomInput;