const ServiceCard = () => {
  return (
    <div className="border rounded-xl p-4 flex justify-between items-start">
      <div>
        <h5 className="font-semibold">Cardiology</h5>
        <p className="text-sm text-gray-500">
          Access a wide variety of healthcare specialties
        </p>
        <p className="font-semibold mt-2">₹ 599.00</p>
      </div>

      <button className="border rounded-full w-8 h-8 flex items-center justify-center">
        +
      </button>
    </div>
  );
};

export default ServiceCard;
