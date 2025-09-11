import localJustice from '../assets/photos/LocalJustice.jpg'
import maxresdefault from '../assets/photos/maxresdefault.jpg'
import img269961 from '../assets/photos/269961.jpg'
import deathmatchPoster from '../assets/photos/gaming-max-payne-3-deathmatch-made-in-heaven-dlc-poster.jpg'

const LatestVideos = () => {
  return (
  <>
    <div className="flex flex-col items-center justify-start mr-10">
      <div className="flex flex-row">
        <div className="w-[450px] h-[340px] mr-4 bg-black border-[1px] border-gray-700 rounded-[5px] cursor-pointer">
          <a href="https://www.rockstargames.com/videos/1t3r443s">
            <img src={localJustice} className="w-[449px] h-[260px] rounded-[5px]"/>
          </a>
          <p className="text-white text-[19px] font-bold mt-6 ml-5">Local Justice Trailer</p>
        </div>
        <div className="w-[450px] h-[340px] ml-4 bg-black border-[1px] border-gray-700 rounded-[5px] cursor-pointer">
          <a href="https://www.rockstargames.com/videos/563rr7r4" target="_blank">
            <img src={maxresdefault} className="w-[449px] h-[260px] rounded-[5px]"/>
          </a>
          <p className="text-white text-[19px] font-bold mt-6 ml-5">Official PC Launcher Trailer</p>
          </div>
      </div>

      <div className="flex flex-row">
        <div className="w-[450px] h-[340px] mr-4 mt-8 bg-black border-[1px] border-gray-700 rounded-[5px] cursor-pointer">
          <a href="https://www.rockstargames.com/videos/2r67c6o6">
            <img src={img269961} className="w-[449px] rounded-[5px] h-[260px]"/>
          </a>
          <p className="text-white text-[19px] font-bold mt-6 ml-5">MLG Pro Exhibition Sneak Preview</p>
          </div>
        <div className="w-[450px] h-[340px] ml-4 mt-8 bg-black border-[1px] border-gray-700 rounded-[5px] cursor-pointer">
          <a href="https://www.rockstargames.com/videos/rr4a19cc">
            <img src={deathmatchPoster} className="w-[449px] rounded-[5px] h-[260px]"/>
          </a>
          <p className="text-white text-[19px] font-bold mt-6 ml-5">Deathmatch Made in Heaven</p>
          </div>
      </div>

      <div className="flex flex-row items-start justify-center ml-80 mt-10">
        <a href="https://www.rockstargames.com/videos?type=game&gameId=40">
          <button className="mr-[330px] mb-10 text-white font-semibold px-[6px] text-[22px] border-b-[5px] border-orange-400
        hover:bg-orange-400 hover:text-black hover:rounded-[10px] transition-all">
            See All Max Payne 3 Videos
          </button>
          </a>
      </div>
      <p className="font-bold text-white text-2xl mb-1 mt-36 mr-[800px] ml-4">Latest News</p>
    </div>
  </>
  )
}

export default LatestVideos


