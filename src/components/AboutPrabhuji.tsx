import BrushedPortrait from "@/pages/BrushedPortrait";
// import PrabhuJi from "../assets/Prabhuji.png";
// import Brush from "../assets/brush.jpg";
const AboutPrabhuji = () => {
  return (
    <section className="relative w-full bg-[#3e3d3d] overflow-hidden [clip-path:polygon(0_0,100%_0,100%_85%,0_100%)]">
      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
        {/* LEFT IMAGE */}
        <BrushedPortrait />

        {/* RIGHT CONTENT */}
        <div className="w-full md:w-1/2 text-white">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light leading-tight mb-6">
            H.G Jai Narayan <br />
            Prabhuji
          </h1>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
            <span className="text-[#b89a7f] font-semibold">
              H.G Jai Narayan Prabhuji
            </span>{" "}
            is a spiritual author, community mentor, dynamic teacher and
            worldwide traveler.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#a7866f] px-6 py-3 text-white hover:bg-[#8f6f59] transition">
              Biography
            </button>
            <button className="bg-[#a7866f] px-6 py-3 text-white hover:bg-[#8f6f59] transition">
              Inspiration
            </button>
            <button className="bg-[#a7866f] px-6 py-3 text-white hover:bg-[#8f6f59] transition">
              Philosophy
            </button>
          </div>
        </div>
      </div>
    
    </section>
  );
};

export default AboutPrabhuji;
