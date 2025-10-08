import React from 'react';
import logo from "../assets/lottie/findcontact.json";
import Lottie from 'react-lottie';

export default function Nochatmessage() {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: logo,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice"
    }
  };

  return (
    <div className="flex items-center justify-center h-full bg-gradient-to-r from-blue-50 to-purple-100 p-8">
      <div className="w-full max-w-3xl bg-white p-10 rounded-2xl shadow-lg">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="w-28 h-28 md:w-36 md:h-36 mb-4">
            <Lottie
              options={defaultOptions}
              height="100%"
              width="100%"
            />
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
            Find Your Doctor or Patient - Start a Conversation
          </h2>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Quickly search for doctors or patients by name, specialty, or location. Find out who's available, and start a conversation instantly. Whether you're a doctor looking to connect with patients or a patient seeking medical advice, this platform ensures seamless communication with just a few clicks.
          </p>

          <button className="mt-6 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transform hover:scale-105 transition duration-300 ease-in-out">
            Start New Conversation
          </button>
        </div>
      </div>
    </div>
  );
}
