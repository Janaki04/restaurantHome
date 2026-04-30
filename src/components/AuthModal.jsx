import { X } from "lucide-react";
import modal from "../assets/unsplash_8Nc_oQsc2qQ.png"
import { useState } from "react";

export default function AuthModal({ isOpen, onClose }) {
  const [view, setView] = useState("signup");

  if (!isOpen) return null;

  const isSignUp = view === "signup";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-10">
      <div className="bg-white rounded-[40px] overflow-hidden max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row relative shadow-2xl">
        
        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute right-6 top-6 text-gray-400 z-50 hover:text-black transition p-2 bg-white/80 rounded-full"
        >
          <X size={24} />
        </button>

        {/* Form Side - All content forced to start (left) */}
        <div className="w-full md:w-1/2 p-8 lg:p-16 flex flex-col justify-center items-start overflow-y-auto">
            
          {/* Header Section */}
          <h2 className="text-4xl font-bold text-[#311F09] mb-2 text-left">
            {isSignUp ? "Sign up" : "Log in"}
          </h2>
          
          <p className="text-gray-400 text-sm mb-8 text-left">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button 
              onClick={() => setView(isSignUp ? "login" : "signup")}
              className="text-[#007AFF] font-medium hover:underline cursor-pointer"
            >
              {isSignUp ? "Log in" : "Sign up"}
            </button>
          </p>

          {/* Form - Inputs and labels aligned to start */}
          <form className="space-y-4 w-full flex flex-col items-start" onSubmit={(e) => e.preventDefault()}>
            
            {isSignUp && (
              <div className="w-full animate-in fade-in slide-in-from-top-1 duration-300">
                <label className="block text-[14px] font-semibold text-[#311F09] mb-1 text-left">
                  Full name
                </label>
                <input 
                  type="text" 
                  placeholder="Robert Martine" 
                  className="w-full bg-[#F9F9F9] rounded-2xl px-5 py-3.5 outline-none text-gray-700 border border-transparent focus:border-orange-200 transition-all" 
                />
              </div>
            )}
            
            <div className="w-full">
              <label className="block text-[14px] font-semibold text-[#311F09] mb-1 text-left">
                Email address
              </label>
              <input 
                type="email" 
                placeholder="Robertmartine@gmail.com" 
                className="w-full bg-[#F9F9F9] rounded-2xl px-5 py-3.5 outline-none text-gray-700 border border-transparent focus:border-orange-200 transition-all" 
              />
            </div>

            <div className="w-full">
              <label className="block text-[14px] font-semibold text-[#311F09] mb-1 text-left">
                Password
              </label>
              <input 
                type="password" 
                placeholder="*************" 
                className="w-full bg-[#F9F9F9] rounded-2xl px-5 py-3.5 outline-none text-gray-700 border border-transparent focus:border-orange-200 transition-all" 
              />
            </div>

            {/* Links Section */}
            <div className="flex justify-between items-center text-[12px] py-2 w-full">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer">
                <input type="checkbox" className="accent-orange-500 rounded" /> Remember me
              </label>
              <button type="button" className="text-gray-400 hover:text-orange-500 transition-colors">
                Forget Password?
              </button>
            </div>

            {/* Action Buttons */}
            <button className="w-full bg-[#FF8A00] text-white py-2 rounded-2xl font-bold text-lg hover:bg-orange-600 transition-all shadow-md active:scale-[0.98]">
              {isSignUp ? "Sign up" : "Log in"}
            </button>
            
            <button className="w-full border border-gray-100 flex items-center justify-center gap-3 py-2 rounded-2xl font-semibold text-[#311F09] hover:bg-gray-50 transition-all">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="google" />
              {isSignUp ? "Sign up" : "Log in"} with google
            </button>
          </form>
          
          {/* Footer Copyright */}
          <p className="mt-8 text-left text-gray-300 text-[12px] w-full">
            Copyright © 2022 Delizioso
          </p>
        </div>

        {/* Image Side */}
        <div className="hidden md:block md:w-1/2 relative min-h-[500px]">
          <img 
            src={modal} 
            alt="Breakfast Food" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}