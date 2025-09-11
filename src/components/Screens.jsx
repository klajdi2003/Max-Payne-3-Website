import imgDa7e from '../assets/photos/da7efeaa211269ff008cc035c7038f8e.jpg'
import img0ba7 from '../assets/photos/0ba708f330ff337d294745cda065439b.jpg'
import img69a7 from '../assets/photos/69a72199088f093965953200ea308da8.jpg'
import img8536 from '../assets/photos/8536f0b1433c6c4c441e2381a46c80ad.jpg'

const Screens = () => {
  return (
  <>
    <main className="flex flex-col items-center justify-start mr-10 pb-20">
      <div className="flex flex-row mb-4">
        
        <img src={imgDa7e} className="w-[449px] h-[260px] mr-4"/>
    
        <img src={img0ba7} className="w-[449px] h-[260px] ml-4"/>

      </div>

      <div className="flex flex-row mt-4">
        
        <img src={img69a7} className="w-[449px] h-[260px] mr-4"/>
      
        <img src={img8536} className="w-[449px] h-[260px] ml-4"/>
         
      </div>
    </main>
  </>
  )
}

export default Screens
