"use client";
import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  skills: string;
  message: string;
  cv: File | null;
}

export default function CareerForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    skills: "",
    message: "",
    cv: null,
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [cvName, setCvName] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, cv: e.target.files[0] });
      setCvName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded-lg  my-10">
      <h2 className="text-3xl font-bold mb-4 text-center">Join Our Team</h2>
      <p className="text-center text-gray-600 mb-6">
        Interested in joining our team? Fill out the form below.
      </p>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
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
          <textarea
            name="skills"
            placeholder="Your Skills (e.g., React, Node.js, UI/UX Design)"
            value={formData.skills}
            onChange={handleChange}
            rows={3}
            className="w-full p-2 border rounded"
            required
          ></textarea>
          <textarea
            name="message"
            placeholder="Tell us about yourself"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full p-2 border rounded"
            required
          ></textarea>
          <div className="w-full p-2 border rounded bg-gray-50 flex items-center">
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
              id="cvUpload"
            />
            <label
              htmlFor="cvUpload"
              className="cursor-pointer bg-[#3527b1] text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Upload CV
            </label>
            <span className="ml-3 text-gray-600">
              {cvName || "No file selected"}
            </span>
          </div>
          <button
            type="submit"
            className="w-full bg-[#3527b1] text-white py-2 rounded hover:bg-orange-500"
          >
            Submit Application
          </button>
        </form>
      ) : (
        <p className="mt-4 text-[#3527b1] text-center font-semibold">
           Your application has been submitted!
        </p>
      )}
    </div>
  );
}
