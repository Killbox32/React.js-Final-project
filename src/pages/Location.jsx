import React from "react";

const Location = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-6">
      {/* Title */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Outlet Location</h1>
        <p className="text-gray-600 text-lg">
          Visit us at our stores or find us on the map.
        </p>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-12 w-full max-w-6xl">
        {/* Map */}
        <div className="lg:w-1/2 w-full h-96 rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="Store Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086219144145!2d-122.41941518468127!3d37.774929279759115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064e8f57e91%3A0xa3b6d4b9edc5e15b!2sSan%20Francisco!5e0!3m2!1sen!2sus!4v1692600000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            className="border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Outlet Info */}
        <div className="lg:w-1/2 w-full flex flex-col gap-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Germany Outlet</h2>
            <p className="text-gray-600">
              785 15th Street, Office 478/8 Green Mall Berlin, DE 81566
            </p>
            <p className="text-gray-600">+888 999 777 66, +999 555 666 00</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">New York Outlet</h2>
            <p className="text-gray-600">
              12/A, New Boston Tower, New York, United States, NY
            </p>
            <p className="text-gray-600">+888 999 777 66, +999 555 666 00</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Sub Office</h2>
            <p className="text-gray-600">
              785 15th Street, Office 478/8 Green Mall Berlin, DE 81566
            </p>
            <p className="text-gray-600">+888 999 777 66, +999 555 666 00</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Commercial</h2>
            <p className="text-gray-600">
              12/A, New Boston Tower, New York, United States, NY
            </p>
            <p className="text-gray-600">+888 999 777 66, +999 555 666 00</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Location;
