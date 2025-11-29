import sedan from "./assets/image/icon-sedans.svg";
import suv from "./assets/image/icon-suvs.svg";
import luxury from "./assets/image/icon-luxury.svg";
import "./App.css";

function App() {
  return (
    <>
      <div className="container w-full max-w-[375px] mx-auto min-h-screen flex flex-col justify-center items-center z-20 min-[1440px]:max-w-[900px] ">
        <div className="main  max-[375]:mt-10 mr-10 ml-10 min-[1440px]:flex min-[1440px]:flex-row min-[1440px]:h-110">
          <div className="box1 flex flex-col bg-[#e38826ff]  rounded-t-lg pt-10 pr-10 pl-10 pb-10 min-[1440px]:rounded-l-lg min-[1440px]:rounded-t-none">
            <img className="img w-15 pb-10" src={sedan} alt="sedan" />
            <div className="sedan text-white text-3xl uppercase pb-10">
              sedans
            </div>
            <div className="text-white text-sm pb-10 leading-6">
              Chose a sedan for its affordability and excellent fuel economt.
              Ideal for cruising in the city or on your next road trip.
            </div>
            <div className="btn bg-[#f2f2f2ff] text-[#e38826ff] w-30 h-10 justify-center items-center content-center text-center rounded-4xl">
              Learn More
            </div>
          </div>
          <div className="box2 flex flex-col bg-[#006970ff] pt-10 pr-10 pl-10 pb-10">
            <img className="img w-15 pb-10" src={suv} alt="suv" />
            <div className="sedan text-white text-3xl uppercase pb-10">
              SUVS
            </div>
            <div className="text-white text-sm pb-10 leading-6">
              Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.
            </div>
            <div className="btn bg-[#f2f2f2ff] text-[#006970ff] w-30 h-10 justify-center items-center content-center text-center rounded-4xl">
              Learn More
            </div>
          </div>
          <div className="box3 flex flex-col bg-[#004241ff] pt-10 pr-10 pl-10 pb-10 min-[1440px]:rounded-r-lg">
            <img className="img w-15 pb-10" src={luxury} alt="luxury" />
            <div className="sedan text-white text-3xl uppercase pb-10">
              LUXURY
            </div>
            <div className="text-white text-sm pb-10 leading-6">
              Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.
            </div>
            <div className="btn bg-[#f2f2f2ff] text-[#004241ff] w-30 h-10 justify-center items-center content-center text-center rounded-4xl">
              Learn More
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
