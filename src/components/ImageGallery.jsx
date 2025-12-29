import leftImg from "../assets/left.png";
import right1Img from "../assets/right1.png";
import right2Img from "../assets/right2.png";

const ImageGallery = () => {
  return (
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
  );
};

export default ImageGallery;
