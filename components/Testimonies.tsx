import React from 'react'

const Testimonies = () => {
  return (
    <>
      <section className='bg-[#dededf]'>
        <div>
          <h1 className="text-4xl text-center font-bold py-10">Testimonies</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-[120px]">
            <div>
              <iframe
                src="https://www.youtube.com/embed/4nKWREmCvsE?si=UKMV11YN7dJ7624R"
                title="YouTube video player"
                className="rounded-md shadow-md w-full h-72"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
            <div>
              <iframe
                src="https://www.youtube.com/embed/4nKWREmCvsE?si=UKMV11YN7dJ7624R"
                title="YouTube video player"
                className="rounded-md shadow-md w-full h-72"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
        <div></div>
      </section>
    </>
  );
}

export default Testimonies