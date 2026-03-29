import Img1 from "../assets/Prabhuji.png"; // left image


const WisdomSection = () => {
  return (
    <section className="bg-[#f5f3f1] py-16 md:py-24 px-6 md:px-16 ">
      {/* TOP HEADING */}
      <div className="text-center max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-7xl font-light text-[#9b7b63]">
          Sharing Wisdom that{" "}
          <span className="italic font-semibold relative inline-block">
            <em>Breathes</em>
            <svg
              className="absolute left-0 -bottom-2 w-full"
              viewBox="0 0 200 20"
              preserveAspectRatio="none"
            >
              <path
                d="M5 15 Q100 5 195 15"
                stroke="black"
                strokeWidth="3"
                fill="transparent"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        <p className="mt-4 text-gray-600 text-sm md:text-base">
          Proliferating spiritual wisdom in a world that is suffocating from
          materialism.
        </p>
      </div>

      {/* CONTENT */}
      <div className="mt-12 flex justify-start align-middle">
        {/* LEFT SIDE */}
        <div>
          <img src={Img1} className="w-[60%] rounded-md shadow-md" />

          <button className="mt-6 bg-[#a7866f] text-white px-6 py-3">
            www.thinkgita.org
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative">
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            Co-founded by Keshava Swami,{" "}
            <span className="font-semibold">Think Gita</span> shares a universal
            spirituality that you don’t learn in school – it’s profound but
            practical, rooted in tradition but strikingly relevant. This dynamic
            community is the go-to place for learning the Bhagavad-gita in a
            powerful, exciting and life-changing way.
          </p>

          {/* OVERLAPPING IMAGE */}
          {/* <img
            src={Img2}
            className="mt-6 md:absolute md:-bottom-16 md:left-10 w-full md:w-[110%] shadow-lg rounded-md"
          /> */}
        </div>
      </div>

      {/* STATS */}
      <div className="mt-20 text-center text-[#9b7b63] text-sm md:text-lg flex flex-wrap justify-center gap-6">
        <span>~ 100+ hours of course content</span>
        <span>~ Retreats, university and corporate</span>
        <span>~ 65+ countries</span>
      </div>
    </section>
  );
};

export default WisdomSection;
