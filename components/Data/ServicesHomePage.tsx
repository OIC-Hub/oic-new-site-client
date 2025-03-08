import { FaB, FaC, FaH, FaI, FaO, FaStar, FaU } from "react-icons/fa6"

export const courses = [
  {
    id: "1",
    slug: "Frontend-Development",
    title: "Frontend Development",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description: `The Frontend Development Course at OIC Hub Coding School is designed to equip students with the skills to build modern, responsive, user-friendly websites and applications. Whether you're a beginner or looking to advance your skills, this course provides a structured learning path from fundamental concepts to expert-level development.`,
    image: "/images/courses/frontend.jpeg",
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "HTML (HyperText Markup Language)",
        desc: "Learn how to structure web pages using semantic markup and best practices.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "CSS3 (Cascading Style Sheet)",
        desc: "Style websites with layouts, animations, and responsive design techniques.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Tailwind CSS & Bootstrap",
        desc: "Master modern styling frameworks for faster development.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "JavaScript",
        desc: " Understand programming fundamentals to create interactive web experiences.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: " React.js",
        desc: "Build scalable, high-performance web applications. Git & GitHub – Learn version control and collaborate efficiently on projects.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Command Line",
        desc: "Improve development workflow with essential terminal commands.",
      },
    ],
    trackData: [
      {
        track1: "1-Month Track",
        word1:
          " Intensive, fast-paced learning for professionals or quick learners.",
        track2: "2-Month Track",
        word2: "Balanced pace with in-depth knowledge and practice.",
        track3: "3-Month Track",
        word3:
          "Comprehensive training for beginners, covering all aspects thoroughly.",
      },
    ],
    faqs: [
      {
        question: " Who is this course for?",
        answer: `This course is perfect for:
Beginners looking to start a career in web development.
UI/UX designers who want to enhance their coding skills.
Developers looking to upskill with modern frontend frameworks.
`,
      },
      {
        question: "Do I need prior coding experience?",
        answer:
          "No prior experience is required! Our course starts from the basics and gradually progresses to advanced topics.",
      },
      {
        question: "Will I work on real-world projects?",
        answer:
          "Yes! Our hands-on approach ensures you build real-world projects to strengthen your portfolio.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          " Yes! Upon successful completion, you will receive a certificate of completion, which you can showcase to potential employers.",
      },
      {
        question: "How do I enroll?",
        answer:
          'Click the "Enroll Now" button below to get started, or contact us for more details.',
      },
    ],
    whyChooseOIC: [
      {
        title: "Practical, Hands-on Learning",
        detail: " Work on real-world projects.",
      },
      {
        title: "Expert Instructors",
        detail: " Learn from experienced frontend developers.",
      },
      {
        title: "Certificate of Completion",
        detail: " Showcase your skills to potential employers.",
      },
      {
        title: "Career Support & Mentorship",
        detail: "Get guidance on job applications and freelancing.",
      },
    ],
  },
  {
    id: "2",
    slug: "Backend-Development",
    title: "Backend Development Course – Master Server-Side Development",
    description:
      "The Backend Development Course at OIC Hub is designed to equip students with the skills needed to develop robust, scalable, and secure web applications. In this comprehensive 3-month program, students will master server-side programming, databases, and API development using modern backend technologies.",
    image: "/images/courses/backend.jpg",
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "HTML (HyperText Markup Language)",
        desc: "Learn how to structure web pages using semantic markup and best practices.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "CSS3 (Cascading Style Sheet)",
        desc: "Style websites with layouts, animations, and responsive design techniques.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Tailwind CSS & Bootstrap",
        desc: "Master modern styling frameworks for faster development.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "JavaScript",
        desc: " Understand programming fundamentals to create interactive web experiences.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: " React.js",
        desc: "Build scalable, high-performance web applications. Git & GitHub – Learn version control and collaborate efficiently on projects.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Command Line",
        desc: "Improve development workflow with essential terminal commands.",
      },
    ],
    faqs: [
      {
        question: "Who is this course for?",
        answer: `This course is ideal for:
      Beginners who want to start a career in backend development.
      Frontend developers looking to become full-stack developers.
      Software engineers who want to expand their backend knowledge.`,
      },
      {
        question: "Do I need prior coding experience?",
        answer:
          "Frontend development knowledge is required. We start with foundational concepts and progress to advanced topics.",
      },
      {
        question: "Will I work on real-world projects?",
        answer:
          "Yes! You will develop and deploy real backend applications to build a strong portfolio.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          "Yes! Upon successful completion, you will receive a certificate of completion, which can enhance your resume and job applications.",
      },
      {
        question: "How do I enroll?",
        answer:
          'Click the "Enroll Now" button below to get started, or contact us for more details.',
      },
    ],
  },
  {
    id: "3",
    slug: "Fullstack-Web-Development",
    title: "Fullstack Web Development",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description:
      "Combine frontend and backend skills for complete web applications.       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!",
    image: "/images/courses/fullstack.jpeg",
    detail: [
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
    ],
  },
  {
    id: "4",
    slug: "Data-Science",
    title: "Data Science",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description:
      "Gain insights from data using Python, R, and machine learning.       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!",
    image: "/images/courses/dataScience.jpeg",
    detail: [
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
    ],
  },
  {
    id: "5",
    slug: "AI-ML",
    title: "AI/ML",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description:
      "Build intelligent systems using deep learning and AI frameworks.       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!",
    image: "/images/courses/aiml.jpg",
  },
  {
    id: "6",
    slug: "Data-Analysis",
    title: "Data Analysis",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description:
      "Master data visualization, Excel, SQL, and BI tools.       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!",
    image: "/images/courses/dataAnalysis.jpeg",
    detail: [
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
    ],
  },
  {
    id: "7",
    slug: "UI-UX-Design",
    title: "UI/UX Design",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description:
      "Design engaging user interfaces with Figma and Adobe XD.       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!",
    image: "/images/courses/productDesign.jpeg",
    detail: [
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
    ],
  },
  {
    id: "8",
    slug: "Graphics-Design",
    title: "Graphics Design",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description:
      "Create stunning visuals with Photoshop, Illustrator, and Canva.       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!",
    image: "/images/courses/uiux.jpg",
    detail: [
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
    ],
  },
  {
    id: "9",
    slug: "National-Diploma-in-Software-Engineering",
    title: "National Diploma in Software Engineering",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description:
      "Earn a diploma and kickstart your career in software engineering.       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!",
    image: "/images/courses/computer-engineer.jpg",
    detail: [
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
    ],
  },
  {
    id: "10",
    slug: "Cloud-Computing",
    title: "Cloud Computing",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description:
      "Learn AWS, Azure, and Google Cloud for scalable solutions.       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!",
    image: "/images/courses/cloud.jpg",
    detail: [
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
    ],
  },
  {
    id: "11",
    slug: "Children-Coding-Camp",
    title: "Children Coding Camp",
    subtopic:
      "This course covers essential frontend technologies and tools, including:",
    description:
      "Fun and interactive coding lessons for kids.       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!       Lorem ipsum, dolor sit amet consectetur adipisicing elit. Modi reiciendis impedit ullam tenetur necessitatibus, obcaecati maiores placeat accusantium voluptates. Sapiente assumenda labore earum sit corporis at autem qui numquam magnam!",
    image: "/images/courses/children-camp.jpg",
    detail: [
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
      {
        question: "HTML (HyperText Markup Language)",
        answer: "This is the text part of the website",
      },
    ],
  },
];
