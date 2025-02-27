"use client"; 
import { courses } from "../../../../components/Data/ServicesHomePage";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";

export default function CourseDetail() {
  const params = useParams(); 
  const course = courses.find((c) => c.title === params.title);
  console.log('The clicked course is here: ',course)

  if (!course) {
    return notFound();
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold">{course.title}</h1>
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-64 object-cover my-6"
      />
      <p className="text-lg">{course.description}</p>
    </div>
  );
}
