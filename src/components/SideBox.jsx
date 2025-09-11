import maxPayne3 from '../assets/photos/max-payne-3.jpg'

const SideBox = () => {
  return (
  <>
  <div className="bg-black fixed w-[600px] top-0 bottom-0 right-0 left-0
  flex flex-col justify-around items-center">

    <p className="mt-32 mr-[240px] text-white font-bold text-[33px]">
      Max Payne 3
    </p>
    <a href="https://store.rockstargames.com/game/buy-max-payne-3?_gl=1*b1929m*_ga*MTExNTA1NzgwNS4xNzE5MzQwMzkx*_ga_PJQ2JYZDQC*MTcxOTM1MjIwMy4zLjEuMTcxOTM1MjM2Ni4wLjAuMA.." target="_blank">
    <button className="mr-[330px] mb-10 text-white font-semibold px-[6px] text-[22px] border-b-[5px] border-orange-400
    hover:bg-orange-400 hover:text-black hover:rounded-[10px] transition-all">
      Buy Now
    </button>
    </a>

    <img src={maxPayne3} className="w-[430px] h-[520px]"/>
  </div>
      
  </>
  )
}

export default SideBox
