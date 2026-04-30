import group1 from "../assets/Group 8.png"
import group2 from "../assets/Group 9.png"
import group3 from "../assets/Group 10.png"


const chefs = [
  {
    name: "Betran Komar",
    role: "Head chef",
    bgColor: "bg-[#DDE0E2]", 
    img:group1
  },
  {
    name: "Ferry Sauwi",
    role: "Chef",
    bgColor: "bg-[#FFE8CC]", 
    img:group2
  },
  {
    name: "Iswan Dracho",
    role: "Chef",
    bgColor: "bg-[#EFE7E7]", 
    img:group3
  }
];

export default function Chefs() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto text-center">
      <h2 className="font-raleway text-5xl font-semibold text-center mb-12 text-[#000] mb-12">
        Our greatest chef
      </h2>

      <div className=" px-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
        {chefs.map((chef, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-full aspect-[3/4] rounded-[60px] overflow-hidden mb-6 shadow-sm transform transition duration-300 hover:scale-[1.02]">
              <img
                src={chef.img}
                alt={chef.name}
                className="w-full h-full object-fill mix-blend-multiply opacity-90"
              />
            </div>
            
            <h3 className="font-raleway font-semibold text-xl text-[#311F09] mb-1">
              {chef.name}
            </h3>
            <p className="font-raleway font-normal text-[16px] text-[#A08D76] text-lg">
              {chef.role}
            </p>
          </div>
        ))}
      </div>
        <button className="bg-[#FF8A00] hover:bg-orange-600 text-white px-10 py-3 rounded-full font-bold transition-all">
             See all
            </button>
    </section>
  );
}