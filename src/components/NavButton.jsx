function NavButton({children,isSelected,...props}){
    let activeBtn = isSelected ? "border-b-3 border-[#640ac4] " : "";
    return(
        <>
            <button className={`font-[500] mx-2 p-2 ${activeBtn}`} {...props}>{children}</button>
        </>
    )
}
export default NavButton