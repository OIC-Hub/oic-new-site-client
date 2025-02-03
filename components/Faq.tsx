import React from "react";

const Faq = () => {
  const faqs = [
    {
      question: "Can I learn from OIC as a working class prospective student?",
      answer:
        "Yes, you can enroll for any of our courses we have flexible schedule of morning and evening classes",
    },
    {
      question: "What courses do you offer at OIC Hub?",
      answer:
        "We offer courses in Frontend Development, Backend Development, Fullstack Web Development, Data Science, AI/ML, UI/UX Design, Graphics Design, and more.",
    },
    {
      question: "How can I enroll in a course?",
      answer:
        "You can enroll by visiting our website and filling out the registration form or by visiting our physical location at Osogbo or UK.",
    },
    {
      question: "Do you offer certificates after training?",
      answer:
        "Yes, we provide a recognized certificate upon successful completion of the course.",
    },
    {
      question: "Is the training physical or online?",
      answer:
        "We offer both online and physical training to accommodate students from different locations.",
    },
    {
      question: "Is there hostel accomodation?",
      answer:
        "We have affordable and conducive hostel accomodation for students.",
    },
  ];

  return (
    <section className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Frequently Asked Questions
      </h1>
      {faqs.map((faq, index) => (
        <div key={index} className="collapse collapse-arrow bg-base-200 mb-3">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title text-xl font-medium">
            {faq.question}
          </div>
          <div className="collapse-content">
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Faq;
