const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const WorkingHours = () => {
  return (
    <div className="grid grid-cols-2 gap-10 mt-8">
      <div>
        <h4 className="font-semibold mb-4">Working hours</h4>
        {days.map((day) => (
          <div key={day} className="flex justify-between text-sm py-1">
            <span>{day}</span>
            <span>07 AM - 09 PM</span>
          </div>
        ))}
      </div>

      <div>
        <h4 className="font-semibold mb-4">Lab hours</h4>
        {days.map((day) => (
          <div key={day} className="flex justify-between text-sm py-1">
            <span>{day}</span>
            <span>08 AM - 09 AM</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkingHours;
