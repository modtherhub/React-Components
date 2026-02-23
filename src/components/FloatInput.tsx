const FloatInput = () => {
  return (
    <div className="relative w-[16rem] h-[50px]">
      <input
        type="text"
        name="fullName"
        id="fristName"

        placeholder=""
        className={`block rounded-[.5rem] px-4 pb-2.5 pt-5  
              text-sm text-black 
              border-2 border-[#BDBDBD] bg-[#F3F3F3] focus:border-[#1D83B4]
              outline-none appearance-none focus:ring-0 
              peer w-full
              `}
      />
      <label
        htmlFor="fristName"
        className="absolute text-[#4A4A4A] text-xs md:text-sm duration-300 
              transform -translate-y-4 translate-x-2 scale-80 top-4 z-10 origin-[0] start-2.5 
              peer-focus:text-[#1D83B4]  
              peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 
              peer-focus:scale-75 peer-focus:-translate-y-4 
              peer-focus:translate-x-2 rtl:peer-focus:left-14"
      >
        First Name
      </label>
    </div>
  )
}

export default FloatInput