import  image1 from "../assets/Illustration (2).png"
import  image2 from "../assets/Picture.png"

export default function Hero() {
     
    const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false); // Closes mobile menu after clicking
    }
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="flex flex-col md:flex-row items-center px-4 lg:px-16 py-8 md:py-14 max-w-7xl mx-auto gap-5">
        
        <div className="flex-1 text-center md:text-left z-10">
          <span className="font-raleway font-bold text-[16px] leading-[1.1] tracking-normal  text-[#FF8A00] inline-block bg-[#ffe7cc]  px-4 py-2 rounded-full text-sm font-medium mb-3">
            Restaurant
          </span>
          
          <h1 className="font-raleway font-bold text-[40px] lg:text-7xl font-bold text-900 text-[#000] leading-tight mb-6">
            Italian <br className="hidden md:block" /> Cuisine
          </h1>
          
          <p className="font-raleway font-bold text-[14px]  text-[#5C4529] text-lg md:text-[14px] max-w-md mx-auto md:mx-0 mb-10 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <button onClick={() => scrollToSection('menu')} className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-3 rounded-full font-bold transition-all shadow-lg shadow-orange-200">
              Order now
            </button>
            <button onClick={() => scrollToSection('reservation')} className="bg-green-600 hover:bg-green-700 text-white px-10 py-3 rounded-full font-bold transition-all shadow-lg shadow-green-200">
              Reservation
            </button>
          </div>
        </div>

        <div className="flex-1 relative w-full max-w-md md:max-w-none">
          {/* Decorative background element if desired, or just the main image */}
          <div className="pt-3 relative group">
            <img
              src={image1}
              alt="Italian Pasta"
              className=" w-full h-auto object-cover transform transition duration-500 group-hover:scale-105"
            />
          </div>
        </div>
      </div>



        <div className="bg-[#ebf9f0] flex flex-col md:flex-row items-center px-6 lg:px-16 py-12 md:py-24 max-w-7xl mx-auto gap-10">
        
      

        <div className="flex-1 relative w-full max-w-md md:max-w-none">
          <div className="relative group">
            <img
              src={image2}
              alt="Italian Pasta"
              className="w-full h-auto object-cover transform transition duration-500 group-hover:scale-105"
            />
          </div>
        </div>
          <div className="flex-1 text-center md:text-left z-10">
          <h1 className="text-5xl lg:text-7xl  text-[#000] leading-tight ">
            Welcome to 
          </h1>
          
          <h1 className="text-5xl lg:text-7xl  text-[#FF8A00] leading-tight mb-6">
            delizioso 
          </h1>
          
          <p className="font-raleway  text-[16px]  text-[#5C4529] max-w-md mx-auto md:mx-0 mb-10 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sodales senectus dictum arcu sit tristique donec eget.
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <button onClick={() => scrollToSection('menu')} className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-3 rounded-full font-bold transition-all shadow-lg shadow-orange-200">
             See our menu
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}