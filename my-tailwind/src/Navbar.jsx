function Navbar() {

  return (
    <>
     
        <div class="flex " >
          <img src="src\assets\logo.png"  class="w-[35px] h-[36.23234px] opacity-100 absolute top-[50px] left-[150px] rotate-0"/>
          <h2  class="w-[104px] h-[24px] opacity-100 absolute top-[56.12px] left-[195px] rotate-0 text-[20px] leading-[100%] font-medium font-['Rubik']">Lasles<span class="font-bold">VPN</span></h2>
         </div>
       <section  class="flex space-x-4">
        <a href="#" class="w-[46px] h-[19px] absolute top-[58.62px] left-[456px] font-['Rubik']  text-[16px] leading-[100%] text-[#4F5665]">About</a>
         <a href="#" class="w-[66px] h-[19px] absolute top-[58.62px] left-[542px] font-['Rubik']  text-[16px] leading-[100%] text-[#4F5665]">Features</a>
          <a href="#" class="w-[52px] h-[19px] absolute top-[58.62px] left-[648px] font-['Rubik']  text-[16px] leading-[100%] text-[#4F5665]">Pricing</a>
           <a href="#" class="w-[93px] h-[19px] absolute top-[58.62px] left-[740px] font-['Rubik']  text-[16px] leading-[100%] text-[#4F5665]">Testmonials</a>
            <a href="#" class="w-[34px] h-[19px] absolute top-[58.62px] left-[873px] font-['Rubik']  text-[16px] leading-[100%] text-[#4F5665]">Help</a>
            <a href="#" class="w-[53px] h-[19px] absolute top-[58.62px] left-[1057px] font-['Rubik'] font-bold text-[16px] leading-[100%] text-[#0B132A]">Sign In</a>
            <button class="w-[150px] h-[45px] absolute top-[45.62px] left-[1140px] text-[#F53855] rounded-[50px] border-[1px] border-[#F53855]">Sign Up</button>
       </section>
      
     
    </>
  )
}

export default Navbar;
