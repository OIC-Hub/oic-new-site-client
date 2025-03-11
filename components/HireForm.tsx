"use client";
import { useState } from "react";

interface FormData {
  company: string;
  email: string;
  hiringFor: string;
  reason: string;
  salary: string;
}

export default function HireForm() {
  const [formData, setFormData] = useState<FormData>({
    company: "",
    email: "",
    hiringFor: "Company",
    reason: "",
    salary: "",
  });

  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-lg my-10">
      <h2 className="text-3xl font-bold mb-4 text-center">Hire Us</h2>
      <p className="text-center text-gray-600 mb-6">
        Interested in hiring our company or students as interns? Fill out the
        form below.
      </p>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="company"
            placeholder="Company Name"
            value={formData.company}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <select
            name="hiringFor"
            value={formData.hiringFor}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          >
            <option value="Company">Hiring Company</option>
            <option value="Student">Hiring a Student (Intern)</option>
          </select>
          <textarea
            name="reason"
            placeholder="Why do you want to hire our company/students?"
            value={formData.reason}
            onChange={handleChange}
            rows={4}
            className="w-full p-2 border rounded"
            required
          ></textarea>
          <input
            type="text"
            name="salary"
            placeholder="Salary Range (e.g., $1000 - $2000)"
            value={formData.salary}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            required
          />
          <button
            type="submit"
            className="w-full bg-[#3527b1] text-white py-2 rounded hover:bg-orange-500"
          >
            Submit Request
          </button>
        </form>
      ) : (
        <p className="mt-4 text-[#3527b1] text-center font-semibold">
          ✅ Your request has been submitted!
        </p>
      )}
    </div>
  );
}
