import  Twitter from "../assets/twitter (1).png";
import Instagram from "../assets/instagram (1).png";
import Facebook from "../assets/Facebook (1).png";



export default function Footer() {
  return (
    <footer className="bg-[#311F09] text-white pt-20 pb-10 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">
              D
            </div>
            <span className="font-bold text-xl">
              Delizi<span className="text-orange-500">oso</span>
            </span>
          </div>
          
          <p className="font-poppins font-normal text-[16px] leading-relaxed max-w-xs">
            Viverra gravida morbi egestas facilisis tortor netus non duis tempor.
          </p>

          <div className="flex gap-4">
            <a href="#" className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-[#311F09] hover:bg-orange-500 hover:text-white transition-colors">
             <img src={Twitter}/>
            </a>
            <a href="#" className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-[#311F09] hover:bg-orange-500 hover:text-white transition-colors">
             <img src={Instagram}/>
            </a>
            <a href="#" className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-[#311F09] hover:bg-orange-500 hover:text-white transition-colors">
             <img src={Facebook}/>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-poppins  text-orange-500 font-semibold text-lg mb-4">Page</h4>
          <ul className="flex flex-col gap-2 text-gray-300">
            <li><a href="#home" className="font-poppins font-normal text-[16px] hover:text-orange-500 transition">Home</a></li>
            <li><a href="#menu" className="font-poppins font-normal text-[16px] hover:text-orange-500 transition">Menu</a></li>
            <li><a href="#order" className="font-poppins font-normal text-[16px] hover:text-orange-500 transition">Order online</a></li>
            <li><a href="#" className="font-poppins font-normal text-[16px] hover:text-orange-500 transition">Catering</a></li>
            <li><a href="#reservation" className="font-poppins font-normal text-[16px] hover:text-orange-500 transition">Reservation</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-poppins text-orange-500 font-semibold text-lg mb-4">Information</h4>
          <ul className="flex flex-col gap-2 text-gray-300">
            <li><a href="#" className="font-poppins font-normal text-[16px] hover:text-orange-500 transition">About us</a></li>
            <li><a href="#" className="font-poppins font-normal text-[16px] hover:text-orange-500 transition">Testimonial</a></li>
            <li><a href="#" className="font-poppins font-normal text-[16px] hover:text-orange-500 transition">Event</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-poppins font-normal text-orange-500 font-semibold text-lg mb-4">Get in touch</h4>
          <ul className="font-poppins font-normal text-[16px] flex flex-col gap-1 text-gray-300">
            <li className="leading-relaxed">
              3247 Johnson Ave, Bronx, NY<br />
              10463, Amerika Serikat
            </li>
            <li>delizioso@gmail.com</li>
            <li>+123 4567 8901</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700/50 pt-8 text-center text-gray-400">
        <p>Copyright © 2022 Delizioso</p>
      </div>
    </footer>
  );
}