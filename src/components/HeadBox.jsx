import iconDownload from '../assets/photos/download.png'
import logoImg from '../assets/photos/ba94346e4b206acc56976b59974bffbe.png'
import chevronDown from '../assets/photos/af22c6826e05c14923a3f11c69a2130c.svg'
import supportArrow from '../assets/photos/9db08c7809308ca2fa4614f3c2d45a91.svg'
import searchIcon from '../assets/photos/search-icon-2044x2048-psdrpqwp.png'
import userIcon from '../assets/photos/a29e26aa160e7be7e845708c335b3c39.svg'

const HeadBox = () => {
  return (
  <>
   <main className="z-10 bg-black sticky h-[80px] right-0 left-0 top-0 bottom-0
   border-b-[1px] border-gray-700 flex items-center justify-between">
      <div className="flex flex-row items-center">
      <img src={iconDownload} className="w-[30px] ml-20 cursor-pointer"/>
      <img src={logoImg}
      className="w-[170px] ml-8"/> 
    </div>

    <div className="text-white flex font-bold">
     <div className="p-[25px] cursor-pointer transition-[0.15s] border-b-[3px] border-black hover:border-white hover:border-b-[3px]">
     <p>
        Overview
      </p>
     </div>
      
     <div className="p-[25px] cursor-pointer transition-[0.15s] border-b-[3px] flex flex-row border-black hover:border-white hover:border-b-[3px]">
     <p className="mr-1">
        Progress
      </p>
      <img src={chevronDown} className="w-[20px]"/>
     </div>

     <div className="flex flex-row cursor-pointer transition-[0.15s] p-[25px] border-b-[3px] border-black hover:border-white hover:border-b-[3px]">
      <a href="https://support.rockstargames.com/categories/200013286?_gl=1*1p9rvnr*_ga*MTExNTA1NzgwNS4xNzE5MzQwMzkx*_ga_PJQ2JYZDQC*MTcxOTM5MzQ2Ni41LjEuMTcxOTM5NDc0My4wLjAuMA..&_ga=2.71949718.483582254.1719340391-1115057805.1719340391" target="_blank">
      <p className="mr-1">
        Support
      </p>
      </a>
      <img src={supportArrow} className="w-[16px]"/>
     </div>
      
    </div>

    <div className="flex flex-row items-center mr-20">
      <a href="https://store.rockstargames.com/game/buy-max-payne-3?_gl=1*1ocnnhi*_ga*MTExNTA1NzgwNS4xNzE5MzQwMzkx*_ga_PJQ2JYZDQC*MTcxOTM1MjIwMy4zLjAuMTcxOTM1MjIwMy4wLjAuMA.." target="_blank">
      <button className="py-[6px] px-[10px] font-bold text-white border-white border-[1px] rounded-[5px]
      hover:bg-white hover:text-black transition-[0.15s]">
        BUY NOW
      </button>
      </a>
      <img src={searchIcon} className="w-[27px] ml-8 cursor-pointer"/>
      <img src={userIcon} className="w-[35px] ml-6 cursor-pointer"/>
    </div>
   </main>   
  </>
  )
}

export default HeadBox
