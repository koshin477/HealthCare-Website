const AboutClinic = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-10">
      
      <div className="lg:col-span-2">
        <h2 className="text-lg sm:text-xl font-semibold mb-3">
          About the clinic
        </h2>

        <p
          className="text-sm sm:text-base text-gray-600 leading-relaxed
                    transition-all duration-300 hover:text-gray-800"
        >
          Lorem ipsum dolor sit amet consectetur. Nulla lorem feugiat quis arcu
          diam fermentum varius suspendisse. Risus tincidunt massa sagittis duis
          tortor augue. Diam sed dignissim vitae nullam tristique habitasse a sit.
          Leo tristique sit dolor pharetra maecenas. Maecenas convallis hendrerit
          viverra duis ut mauris eu pellentesque fermentum. Euismod integer nulla
          in eget sit. Pretium gravida habitant non tincidunt magna nibh. Eu ipsum
          cras aenean aliquam justo velit sagittis. Vulputate feugiat ante viverra
          in est odio consectetur. Molestie sit faucibus vel orci varius et
          pharetra habitasse.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mt-8">
          <div>
            <h4 className="font-semibold mb-4">Working hours</h4>

            <div className="flex justify-between text-sm py-1">
              <span>Monday</span>
              <span>07 AM - 09 PM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Tuesday</span>
              <span>07 AM - 09 PM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Wednesday</span>
              <span>07 AM - 09 PM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Thursday</span>
              <span>07 AM - 09 PM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Friday</span>
              <span>07 AM - 09 PM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Saturday</span>
              <span>07 AM - 09 PM</span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Lab hours</h4>

            <div className="flex justify-between text-sm py-1">
              <span>Monday</span>
              <span>08 AM - 09 AM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Tuesday</span>
              <span>08 AM - 09 AM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Wednesday</span>
              <span>08 AM - 09 AM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Thursday</span>
              <span>08 AM - 09 AM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Friday</span>
              <span>08 AM - 09 AM</span>
            </div>
            <div className="flex justify-between text-sm py-1">
              <span>Saturday</span>
              <span>08 AM - 09 AM</span>
            </div>
          </div>
        </div>
      </div>

      
      <div
        className="rounded-xl border p-4
                  transition-all duration-300
                  hover:shadow-lg hover:-translate-y-1"
      >
        <h2 className="font-semibold mb-3 text-base sm:text-lg">
          Address
        </h2>

        <iframe
          title="map"
          className="w-full h-56 sm:h-64 rounded-xl"
          src="https://www.google.com/maps?q=Delhi&output=embed"
        ></iframe>

        <p
          className="text-sm text-gray-500 mt-3
                    transition hover:text-gray-700"
        >
          Bery Bithoor Road, Near Kalyanpur, Kanpur
        </p>
      </div>
    </div>
  );
};

export default AboutClinic;
