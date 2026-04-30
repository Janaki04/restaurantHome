import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react"; // Install lucide-react for icons
import logo from "../assets/Logo Delizioso.png"

export default function Navbar({ onLoginClick }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <div className="flex items-center gap-2">
            <img src={logo}/>
          </div>

          <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            <a href="#home" className="font-poppins font-normal text-[14px] text-[#FF8A00] leading-none tracking-normal hover:text-[#FF8A00] transition">Home</a>
            <a href="#menu" className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal hover:text-[#FF8A00] transition">Menu</a>
            <a href="#about" className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal hover:text-[#FF8A00] transition">About us</a>
            <a href="#menu" className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal hover:text-[#FF8A00] transition">Order online</a>
            <a href="#reservation" className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal hover:text-[#FF8A00] transition">Reservation</a>
            <a href="#contact" className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal hover:text-[#FF8A00] transition">Contact us</a>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <div className="relative p-2 bg-gray-100 rounded-full cursor-pointer">
              <ShoppingCart size={20} className="text-gray-700" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                3
              </span>
            </div>
            <button
            onClick={onLoginClick}
             className="font-poppins font-normal text-[14px]  w-full bg-[#3FA72F] text-[#fff] py-2 px-7 rounded-full font-semibold hover:bg-[#3FA72F] transition">
              Log in
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal text-[##FF8A00]">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 pb-6 px-4 space-y-4">
          <div className="flex flex-col gap-4 pt-4">
            <a href="#home" className="font-poppins font-normal text-[14px] text-[#FF8A00] leading-none tracking-normal hover:text-[#FF8A00] transition">Home</a>
            <a href="#menu" className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal hover:text-[#FF8A00] transition">Menu</a>
            <a href="#about" className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal hover:text-[#FF8A00] transition">About us</a>
            <a href="#order" className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal hover:text-[#FF8A00] transition">Order online</a>
            <a href="#contact" className="font-poppins font-normal text-[14px] text-[#311F09] leading-none tracking-normal hover:text-[#FF8A00] transition">Contact us</a>
            <hr className="border-gray-100" />
            <button 
            onClick={onLoginClick}
            className="font-poppins font-normal text-[14px]  w-full bg-[#3FA72F] text-[#fff] py-2 rounded-full font-semibold hover:bg-[#3FA72F] transition">
              Log in
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}