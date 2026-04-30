import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import image3 from "../assets/Mask Group.png"
import image4 from "../assets/Mask Group (1).png"
import image5 from "../assets/Mask Group (2).png"
import image6 from "../assets/Mask Group (3).png"
import image7 from "../assets/Mask Group (4).png"
import image8 from "../assets/Mask Group (5).png"

const categories = ["All category", "Dinner", "Lunch", "Dessert", "Drink"];

const dishes = [
  { name: "Spaghetti", price: "$12.05", rating: 5, category: "Dinner",image:image3 },
  { name: "Gnocchi", price: "$12.05", rating: 5, category: "Dinner",image:image4 },
  { name: "Rovioli", price: "$12.05", rating: 4, category: "Lunch",image:image5 },
  { name: "Penne Alla Vodak", price: "$12.05", rating: 4, category: "Dinner",image:image6 },
  { name: "Risoto", price: "$12.05", rating: 4, category: "Dinner",image:image7 },
  { name: "Splitza Signature", price: "$12.05", rating: 5, category: "Dinner",image:image8 },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All category");

  const filteredDishes = activeCategory === "All category" 
    ? dishes 
    : dishes.filter(d => d.category === activeCategory);

  return (
    <section className="px-6 py-20 bg-white max-w-7xl mx-auto">
      <h2 className="font-raleway text-5xl font-semibold text-center mb-12 text-[#000]">Our popular menu</h2>

      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`font-poppins font-normal text-[16px]  px-8 py-3 rounded-full font-medium transition-all ${
              activeCategory === cat
                ? "bg-[#311F09] text-white shadow-lg"
                : "bg-gray-50 text-gray-600 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 px-4 lg:grid-cols-3 gap-8">
        {filteredDishes.map((dish, i) => (
          <div key={i} className="bg-[#F9F9F9] px-10  py-12 rounded-[40px] text-center transition-transform hover:scale-[1.02]">
            <div className="bg-[#F9F9F9] relative mb-6 inline-block">
              <div className="w-48 h-48 rounded-full bg-[#F9F9F9] mx-auto overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <h3 className="font-poppins text-2xl font-bold text-[#311F09] mb-1">{dish.name}</h3>
            
            <div className="flex justify-center gap-1 mb-3">
              {[...Array(5)].map((_, index) => (
                <Star 
                  key={index} 
                  size={16} 
                  fill={index < dish.rating ? "#FF9900" : "none"} 
                  className={index < dish.rating ? "text-[#FF9900]" : "text-gray-300"} 
                />
              ))}
            </div>

            <p className="font-poppins text-[#59442B] text-sm mb-4 leading-relaxed px-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>

            <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
              <span className="text-xl font-bold text-[#311F09]">{dish.price}</span>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold transition shadow-md shadow-orange-100">
                Order now
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center gap-4 mt-16">
        <button className="p-3 bg-[#311F09] text-white rounded-full"><ChevronLeft size={20}/></button>
        <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-100 text-orange-600 font-bold">1</button>
        <button className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 font-bold hover:bg-gray-50">2</button>
        <button className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-400 font-bold hover:bg-gray-50">3</button>
        <span className="text-gray-400">...</span>
        <button className="p-3 bg-[#311F09] text-white rounded-full"><ChevronRight size={20}/></button>
      </div>
    </section>
  );
}