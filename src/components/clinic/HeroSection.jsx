import leftImg from "/src/assets/left.png";
import right1Img from "/src/assets/right1.png";
import right2Img from "/src/assets/right2.png";

const ImageGallery = () => {
  return (
    <div>
     
      <div className="text-sm text-gray-400 mb-4">
        <ul className="flex flex-wrap gap-2 items-center">
          <li>
            <a
              href="/"
              className="hover:text-yellow-500 transition-colors duration-300"
            >
              Home
            </a>
          </li>
          <li>
            <span className="mx-1">/</span>
          </li>
          <li>
            <a
              href="/clinic"
              className="hover:text-black transition-colors duration-300"
            >
              Clinic Detail
            </a>
          </li>
        </ul>
      </div>

      {/* Status */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-3">
        <span
          className="bg-black text-white
          px-3 py-1.5 sm:px-4 sm:py-2
          rounded-lg text-xs sm:text-sm
          transition-all duration-300
          hover:bg-gray-800 hover:shadow-md hover:-translate-y-0.5"
        >
          Open Now
        </span>

        <span
          className="text-gray-500
          text-xs sm:text-sm
          transition-all duration-300
          hover:text-gray-800 hover:underline"
        >
          07 AM – 09 PM
        </span>
      </div>

   
      <h1 className="text-2xl sm:text-3xl font-bold mt-2">
        Model Homeo Clinic
      </h1>

      <p className="text-sm sm:text-base text-gray-500">
        Bery Bithoor Road, Near Kalyanpur, Kanpur
      </p>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="col-span-2">
          <img
            src={leftImg}
            alt="Clinic"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>

        <div className="flex flex-col gap-4">
          <img
            src={right1Img}
            alt="Clinic"
            className="w-full h-full object-cover rounded-xl"
          />
          <img
            src={right2Img}
            alt="Clinic"
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
