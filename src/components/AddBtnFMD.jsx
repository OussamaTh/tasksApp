function AddBtnFMD({onSelect}){
    return(
        <>
        <div className="w-full flex justify-end mt-4 max-lg:flex p-1">
          <button onClick={onSelect}
            className="hidden max-lg:inline-block bg-[#3c0379] p-3 rounded-full cursor-pointer hover:opacity-80"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="3"
              stroke="currentColor"
              className="transition-all ease duration-200 size-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </button>
        </div>
        </>
    )
}
export default AddBtnFMD;