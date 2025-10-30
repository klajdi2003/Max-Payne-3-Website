import SideBox from "./components/SideBox";
import HeadBox from "./components/HeadBox";
import GameDescription from "./components/GameDescription";
import LatestVideos from "./components/LatestVideos";
import LatestNews from "./components/LatestNews";
import Screens from "./components/Screens";

const App = () => {
  return (
  <main className="bg-gray-950">
    <SideBox/>
    <HeadBox/>
  <div className="ml-[600px] mt-16">
    <GameDescription/>
    <LatestVideos/>
    <LatestNews/>
    <Screens/>
  </div> 
  </main>
  )
}

export default App
