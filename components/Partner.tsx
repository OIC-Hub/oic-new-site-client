import Image from "next/image";
import React from "react";
import SchoolImage from '../public/images/courses/hands-2178566_640.jpg'

const Partner = () => {
  return (
    <>
      <div>
        <h1 className="text-4xl font-bold text-center m-10">
          Our Partner Universities in the United Kingdom(UK)
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 m-10 gap-8">
          <div>
            <h3 className="text-2xl font-semibold">New Mexico University</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis
              nisi voluptatem cumque assumenda beatae itaque quam unde minus
              totam earum voluptate optio eaque alias, eligendi ipsam reiciendis
              modi quia facere. Deleniti eius nesciunt repellat velit ducimus
              dignissimos accusantium et quod maiores consequatur. Voluptatum
              iusto nostrum amet sunt. Dolor, similique ipsum officia
              dignissimos nisi suscipit dicta ea harum unde qui cupiditate?
            </p>
            <h3 className="text-xl font-semibold my-2">Courses available</h3>
            <p>MS in Data Science</p>
            <p>MS in Information Science</p>
            <p>MS in Software engineering</p>
            <p>MS in Engineering Management</p>
          </div>
          <div>
            <Image
              src={SchoolImage}
              alt="School Image"
              className="w-full h-full object-cover rounded-lg shadow-md gap-8"
              priority
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Partner;
