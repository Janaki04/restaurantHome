export default function Reservation() {
  return (
    <section className="bg-[#FFFBF7] py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col md:flex-row items-center gap-16">
        
        <div className="flex-1 relative">
          <div className="relative z-10 w-full aspect-square max-w-[500px] mx-auto rounded-full border-[1.5rem] border-[#F5E6D3] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80" 
              alt="Dining Table" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -top-4 right-4 md:right-10 z-20 w-24 h-24 md:w-32 md:h-32 rounded-full border-8 border-[#F5E6D3] overflow-hidden shadow-lg hidden sm:block">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -bottom-6 left-0 z-20 w-20 h-20 md:w-28 md:h-28 rounded-full border-8 border-[#F5E6D3] overflow-hidden shadow-lg hidden sm:block">
            <img 
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=400&q=80" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-gray-200 rounded-full pointer-events-none" />
        </div>

        <div className="flex-1 text-center md:text-left px-6">
          <h2 className=" font-poppins text-4xl lg:text-6xl font-semibold text-[#311F09] leading-tight mb-4">
            Let's reserve <br />
            <span className="text-500 text-[#FF8A00] font-serif">a table</span>
          </h2>
          
          <p className="font-poppins text-[#5C4529] text-lg md:text-xl mb-10 leading-relaxed max-w-lg mx-auto md:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisis ultricies at eleifend proin. Congue nibh nulla malesuada ultricies nec quam.
          </p>
            <button className="bg-[#FF8A00] hover:bg-orange-600 text-white px-10 py-3 rounded-full font-bold transition-all shadow-lg shadow-orange-200">
             Reservation
            </button>
        </div>

      </div>
    </section>
  );
}