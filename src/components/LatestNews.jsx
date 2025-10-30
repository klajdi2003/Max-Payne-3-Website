import newswireArt from '../assets/photos/e79b832c-67fb-4c76-b05b-3c1bbce87121-max-payne-3-newswire-art.jpg'
import launcherImg from '../assets/photos/12302727646_a8afc3ea4f_b.jpg'
import warehousePreview from '../assets/photos/max-payne-rockstar-games-max-payne-3-movies-wallpaper-preview.jpg'

const LatestNews = () => {
  return (
  <>
  
  <main className="flex flex-col items-center justify-start mr-10">
  <div className="flex flex-row pb-10">
      <div className="w-[450px] h-[590px] mr-4 mt-4 bg-black border-[1px] border-gray-700 rounded-[5px] cursor-pointer">
        <a href="https://www.rockstargames.com/newswire/article/89o35925k44ak1/celebrate-the-10-year-anniversary-of-max-payne-3">
          <img src={newswireArt} className="w-[449px] rounded-[5px] h-[450px]"/>
        </a>
        <div className="flex flex-row ml-5 mt-4">
          <p className="text-white font-bold mr-4">Max Payne</p>
          <p className="text-white">May 13,2022</p>
        </div>

        <p className="text-white mt-2 text-[25px] font-bold ml-5">Celebrate the 10-Year Anniversary of Max Payne 3</p>
      </div>

      <div className="w-[450px] h-[590px] ml-4 mt-4 bg-black border-[1px] border-gray-700 rounded-[5px] cursor-pointer">
        <a href="https://www.rockstargames.com/newswire/article/89k8a554534523/Download-The-Rockstar-Games-Launcher">
        <img src={launcherImg} className="w-[449px] rounded-[5px] h-[450px]"/>
        </a>
        <div className="flex flex-row ml-5 mt-4">
          <p className="text-white font-bold mr-4">PC</p>
          <p className="text-white">September 17,2019</p>
        </div>

        <p className="text-white mt-2 text-[25px] font-bold ml-5">Download The Rockstar Games Launcher</p>
      </div>
      </div>




    <div className="flex flex-row pb-6">
      <div className="w-[450px] h-[590px] mr-4 bg-black border-[1px] border-gray-700 rounded-[5px] cursor-pointer">
        <a href="https://www.rockstargames.com/newswire/article/o349k5525ok2o2/The-Rockstar-Games-Humble-Bundle">
          <img src={launcherImg} className="w-[449px] rounded-[5px] h-[450px]"/>
        </a>
      
        <div className="flex flex-row ml-5 mt-4">
          <p className="text-white font-bold mr-4">Annoucements</p>
          <p className="text-white">January 30,2018</p>
        </div>

        <p className="text-white mt-2 text-[25px] font-bold ml-5">The Rockstar Games Bundle</p>
      </div>

      <div className="w-[450px] h-[590px] ml-4 bg-black border-[1px] border-gray-700 rounded-[5px] cursor-pointer">
        <a href="https://www.rockstargames.com/newswire/article/k49a58878k5292/Rockstar-Warehouse-PC-Digital-Games-Sale">
        <img src={warehousePreview} className="w-[449px] rounded-[5px] h-[450px]"/>
        </a>
        <div className="flex flex-row ml-5 mt-4">
          <p className="text-white font-bold mr-4">Warehouse</p>
          <p className="text-white">December 22,2017</p>
        </div>

        <p className="text-white mt-2 text-[25px] font-bold ml-5">Rockstar Warehouse PC Digital Games Sale</p>
      </div>
      </div>

      <div className="flex flex-row items-start justify-center ml-80 mt-10">
        <a href="https://www.rockstargames.com/newswire?tag_id=27">
          <button className="mr-[330px] mt-0 mb-10 text-white font-semibold px-[6px] text-[22px] border-b-[5px] border-orange-400
        hover:bg-orange-400 hover:text-black hover:rounded-[10px] transition-all">
            Read More at the Rockstar Newswire
          </button>
          </a>
      </div>
      <p className="font-bold text-white text-2xl mb-6 mt-36 mr-[835px]">Screens</p>
  </main>       
      
  </>
  )
}

export default LatestNews
