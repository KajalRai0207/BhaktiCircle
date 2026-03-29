import Image from "../assets/Prabhuji.png";

const DrippingPortrait = () => {
  return (
    <div className="flex min-h-screen items-center justify-center p-10">
      <div
        className="transition-transform duration-500 hover:scale-105"
        style={{ width: 620, height: 520 }}
      >
        <svg
          width="620"
          height="520"
          viewBox="0 0 620 520"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
        >

          <image
            href={Image}
            x="0"
            y="0"
            width="620"
            height="520"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#drip-mask)"
          />
        </svg>
      </div>
    </div>
  );
};

export default DrippingPortrait;