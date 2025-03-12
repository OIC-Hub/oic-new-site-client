import React from "react";
import GetStarted from "./GetStarted";

const Services = () => {
  return (
    <>
      <div className="flex flex-col items-center mt-20 justify-center min-h-screen px-4 py-10 bg-gray-50">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          How can we be of help to you?
        </h2>

        <div className="w-full max-w-7xl bg-white p-4 rounded-xl shadow-lg">
          <iframe
            src="https://forms.gle/W6DWPqKJ5tqSRjWT9"
            width="100%"
            height="600px"
            frameBorder="0"
            className="rounded-lg"
          >
            Loading…
          </iframe>
        </div>
      </div>
     <GetStarted />
    </>
  );
};

export default Services;
