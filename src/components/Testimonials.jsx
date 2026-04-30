export default function OpeningHours() {
  return (
    <section className="px-20 pb-20 max-w-7xl mx-auto">
      <div className="relative w-full min-h-[450px] rounded-[60px] overflow-hidden flex flex-col items-center justify-center text-center px-4">
        
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=1200')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 text-white">
          <h2 className="font-raleway font-semibold text-center text-[#fff] text-4xl md:text-6xl mx-4">
            we are open from
          </h2>
          
          <h3 className="text-[24px] md:text-[24px] font-semibold mb-4">
            Monday-Sunday
          </h3>

          <div className="space-y-4 mb-12">
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-lg opacity-90">
              <span className="font-raleway font-normal text-center text-[#fff] text-[16px]">Launch :</span>
              <span className="font-raleway font-normal text-center text-[#fff] text-[16px] pt-1">Mon-Sun : 11:00am-02:00pm</span>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-lg opacity-90">
              <span className="font-raleway font-normal text-center text-[#fff] text-[16px]">Dinner :</span>
              <div className="flex flex-col">
                <span className="font-raleway font-normal text-center text-[#fff] text-[16px] pt-6">sunday : 04:00pm-08:00pm</span>
                <span className="font-raleway font-normal text-center text-[#fff] text-[16px]">04:00pm-09:00pm</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-3">
             <button className="bg-[#FF8A00] hover:bg-orange-600 text-[#fff] px-10 py-3 rounded-full font-bold transition-all">
            Order now
            </button>
              <button className="bg-[#fff]  text-[#000] px-10 py-3 rounded-full font-bold transition-all">
            Reservation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}