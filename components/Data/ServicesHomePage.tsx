import { FaB, FaC, FaH, FaI, FaO, FaStar, FaU } from "react-icons/fa6";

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
      },
      {
        track1: "2-Month Track",
        word1: "Balanced pace with in-depth knowledge and practice.",
      },
      {
        track1: "3-Month Track",
        word1:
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
        heading: "PHP & Laravel / Node.js & Express.js / Python & Django",
        desc: "master server-side programming.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "MySQL & MariaDB",
        desc: "Learn how to structure and manage relational databases.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "MongoDB",
        desc: " Understand NoSQL database concepts and implementation.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "SQL",
        desc: " Write optimized database queries for efficient data management.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: "Git & GitHub",
        desc: "Use version control for collaborative software development.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Building RESTful APIs",
        desc: "Develop APIs for seamless web and mobile integrations.",
      },
    ],
    trackData: [
      {
        track1: "3-Month Track",
        word1:
          "A structured program covering everything from backend fundamentals to advanced development.",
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
    whyChooseOIC: [
      {
        title: "Practical, Hands-on Learning",
        detail: " Build real-world backend projects.",
      },
      {
        title: " Expert Mentorship",
        detail:
          " Learn from experienced backend developers. Get help with job placements and freelancing opportunities.",
      },
      {
        title: "Certificate of Completion",
        detail: " Showcase your skills to potential employers.",
      },
      {
        title: "Industry-Standard Tech Stacks",
        detail: " Master in-demand backend frameworks.",
      },
      {
        title: "Career Support, Freelancing Guidance & Mentorship",
        detail:
          " Strengthen your job applications. Get guidance on job applications and freelancing.",
      },
    ],
  },
  {
    id: "3",
    slug: "Fullstack-Web-Development",
    title: "Fullstack Web Development",
    subtopic: "- Master Frontend & Backend Technologies",
    description: `The Full-Stack Development Course at OIC Hub is an intensive 6-month training program designed to equip students with both frontend and backend development skills. This course covers everything from building user-friendly interfaces to developing powerful server-side applications, making students job-ready for careers in web development.
      By the end of this program, students will have the expertise to develop, deploy, and manage fully functional web applications using modern technologies.`,
    image: "/images/courses/fullstack.jpeg",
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
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "PHP & Laravel / Node.js & Express.js / Python & Django",
        desc: "master server-side programming.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "MySQL & MariaDB",
        desc: "Learn how to structure and manage relational databases.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "MongoDB",
        desc: " Understand NoSQL database concepts and implementation.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "SQL",
        desc: " Write optimized database queries for efficient data management.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: "Git & GitHub",
        desc: "Use version control for collaborative software development.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Building RESTful APIs",
        desc: "Develop APIs for seamless web and mobile integrations.",
      },
    ],
    trackData: [
      {
        track1: "6-Month Track",
        word1:
          " A complete training covering frontend and backend development, making you a job-ready full-stack developer.",
      },
    ],
    faqs: [
      {
        question: "Who is this course for?",
        answer: `This course is perfect for:
      Beginners who want to become full-stack developers.
      Frontend or backend developers looking to expand their skills.
      Tech enthusiasts who want to build complete web applications.`,
      },
      {
        question: "Do I need prior coding experience?",
        answer:
          "No prior experience is required! We start from fundamentals and progress to advanced topics.",
      },
      {
        question: "Will I work on real-world projects?",
        answer:
          "Yes! You will develop and deploy real backend applications to build a strong portfolio.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          "Yes! Upon successful completion, you will receive a Certificate of Completion, which can strengthen your resume and LinkedIn profile.",
      },
      {
        question: "How do I enroll?",
        answer:
          'Click the "Enroll Now" button below to get started, or contact us for more details.',
      },
    ],
    whyChooseOIC: [
      {
        title: "End-to-End Web Development Training",
        detail: "Master frontend, backend, and databases.",
      },
      {
        title: "Hands-on Project-Based Learning",
        detail: "Build real-world applications from scratch.",
      },
      {
        title: "Industry-Standard Technologies",
        detail: " Learn tools and frameworks used by leading tech companies.",
      },
      {
        title: "Expert-Led Sessions",
        detail: "Learn from experienced software engineers.",
      },
      {
        title: "Certificate of Completion",
        detail: "Boost your job prospects with a recognised certification.",
      },
      {
        title: "Career Support & Freelancing Guidance",
        detail: " Get job placement assistance and freelancing opportunities.",
      },
    ],
  },
  {
    id: "4",
    slug: "Data-Analysis",
    title: "Data Analysis",
    subtopic: " Master the Art of Data Interpretation",
    description: `he Data Analysis Course at OIC Hub is a hands-on, intensive 3-month program designed to help students develop the essential skills needed to analyze and interpret data for actionable insights. Whether you're looking to start a career in data analytics or enhance your existing skills, this course will give you the tools and knowledge to extract meaningful patterns from data using industry-standard techniques.
    By the end of the course, you’ll be equipped to tackle real-world data challenges, working with tools like Excel, Python, SQL, and Power BI to transform raw data into valuable business insights.`,
    image: "/images/courses/dataAnalysis.jpeg",
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "Data Analysis Fundamentals Introduction to Data Analysis",
        desc: " Understand the role of data analysis in business and its impact on decision-making.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "Data Collection & Cleaning",
        desc: " Learn how to gather data from various sources and clean it to ensure accuracy and consistency.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Exploratory Data Analysis (EDA) ",
        desc: " Use statistical methods to explore datasets and uncover hidden patterns and trends.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "Data Transformation",
        desc: "Understand how to transform raw data into usable formats, including handling missing values and outliers.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading:
          "Tools & Techniques for Data Analysis - Python for Data Analysis",
        desc: "Learn Python programming and libraries like Pandas, NumPy, and Matplotlib for advanced data analysis.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "SQL for Data Analytics",
        desc: "Learn how to query databases, extract, manipulate, and analyze data using SQL.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "Data Visualizations",
        desc: " Create interactive dashboards and visualizations to present your data insights clearly.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "Advanced Data Analysis Techniques - Statistical Analysis",
        desc: "Understand key statistical concepts and apply them to data analysis tasks.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Trend Analysis",
        desc: "Learn how to identify trends and patterns over time for better forecasting and decision-making.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "Data Interpretation",
        desc: " Learn how to interpret your findings and communicate actionable insights to stakeholders.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Reporting & Presentations",
        desc: "Create professional reports and presentations to share your data insights effectively.",
      },
    ],
    trackData: [
      {
        track1: "3-Month Track",
        word1:
          "A structured and intensive program that equips you with practical skills in a short time frame.",
      },
    ],
    faqs: [
      {
        question: "Who is this course for?",
        answer: `This course is perfect for:
Beginners looking to start a career in data analytics.
Business professionals who want to make data-driven decisions.
Anyone interested in learning how to analyze and interpret data effectively.`,
      },
      {
        question: "Do I need prior experience in programming?",
        answer:
          "No prior programming experience is required. We will teach you everything from basic data analysis concepts to Python and SQL for data analysis.",
      },
      {
        question: "Will I work on real-world projects?",
        answer:
          "Yes! You’ll work on several real-world projects that will allow you to apply the techniques you learn in the course to actual data challenges.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          "Yes! Upon successful completion, you will receive a certificate of completion, which can enhance your resume and job applications.",
      },
      {
        question: "How do I enroll?",
        answer:
          'Click the "Enroll Now" button below to begin your data analysis journey, or contact us for more details.',
      },
    ],
    whyChooseOIC: [
      {
        title: " Hands-On Training",
        detail:
          " Work with real-world datasets and projects to enhance your data analysis skills.",
      },
      {
        title: "Industry-Standard Tools",
        detail:
          "Learn tools used by professional data analysts and make your skills market-ready.",
      },
      {
        title: "Expert-Led Training",
        detail:
          " Learn from industry professionals with years of experience in data analysis.",
      },
      {
        title: " Certificate of Completion",
        detail:
          "Receive a certificate that proves your data analysis expertise.",
      },
      {
        title: " Job Placement Support",
        detail:
          "Get career guidance, including help with job placements and freelance opportunities.",
      },
    ],
  },
  {
    id: "5",
    slug: "AI-ML",
    title: "AI/ML",
    subtopic: "Master AI in 6 Months",
    description: `The AI & Machine Learning Course at OIC Hub is a 7-month intensive training designed to equip students with cutting-edge AI and ML skills. This course covers data preprocessing, model development, deep learning, and AI deployment, ensuring hands-on experience with real-world projects. Whether you’re a beginner or an experienced developer, this program will help you gain expertise in Python, TensorFlow, Scikit-learn, NLP, Computer Vision, and AI model deployment—preparing you for roles in AI engineering, data science, and deep learning research.`,
    image: "/images/courses/aiml.jpg",
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "Fundamentals of AI & Machine Learning",
        desc: ` 
 Introduction to AI & ML  Understanding Supervised, Unsupervised, and Reinforcement Learning.
Python for AI – Master NumPy, Pandas, Matplotlib, and Seaborn for data manipulation and visualisation.
 Data Preprocessing & Feature Engineering – Handling missing data, feature scaling, and feature selection techniques.`,
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "Machine Learning Algorithms & Model Development]",
        desc: `
Supervised Learning – Implement Linear Regression, Logistic Regression, Decision Trees, and Random Forests.
Unsupervised Learning – Work with K-Means Clustering, PCA, and Anomaly Detection.
Model Evaluation & Optimization – Learn about Cross-Validation, Hyperparameter Tuning, and Performance Metrics.
`,
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading:
          " Deep Learning & Neural Networks - Introduction to Deep Learning ",
        desc: "  Understand Neural Networks, Activation Functions, and Backpropagation. Building Deep Learning Models – Hands-on experience with TensorFlow & PyTorch. Convolutional Neural Networks (CNNs) – Learn how to develop AI for image recognition & object detection. Recurrent Neural Networks (RNNs) & LSTMs – Explore AI applications in time series forecasting & NLP.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: " Natural Language Processing (NLP) & AI Applications",
        desc: " Text Preprocessing & Sentiment Analysis  Work with Tokenization, Lemmatization, and Named Entity Recognition (NER). Transformers & Large Language Models (LLMs) – Implement AI models like GPT, BERT, and T5. Speech & Chatbot AI – Develop voice-based AI and intelligent chatbots using Dialogflow & OpenAI API.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading:
          "AI Model Deployment & Cloud Integration - Deploying AI Models ",
        desc: "Use Flask, FastAPI, and Streamlit to build real-world AI applications. AI in the Cloud – Train and deploy ML models using AWS Sagemaker, Google AI, and Azure ML. MLOps & Automation – Implement CI/CD for AI pipelines and monitor model performance.",
      },
    ],
    trackData: [
      {
        track1: "6-Month Track",
        word1:
          "A structured, hands-on course covering AI, ML, Deep Learning, and Deployment.",
      },
    ],
    faqs: [
      {
        question: "Who is this course for?",
        answer: `This course is ideal for:
Beginners looking to start a career in AI & ML.
Software Developers & Data Analysts who want to specialize in AI.
Tech professionals aiming for AI-related roles.`,
      },
      {
        question: "Do I need prior programming experience?",
        answer:
          "Basic programming knowledge (Python) is recommended, but beginners are welcome!",
      },
      {
        question: "Will I work on real-world projects?",
        answer:
          "Yes! You will build projects such as chatbots, recommendation systems, image recognition models, and AI-powered automation tools.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          "Yes! You will earn an AI & Machine Learning Certification from OIC Hub.",
      },
      {
        question: "How do I enroll?",
        answer:
          'Click the "Enroll Now" button below to get started, or contact us for more details.',
      },
    ],
    whyChooseOIC: [
      {
        title: " Industry-Focused Curriculum",
        detail:
          "Learn the latest AI & ML techniques used in top tech companies.",
      },
      {
        title: "Hands-On Learning",
        detail:
          " Build real-world AI projects with guidance from industry experts.",
      },
      {
        title: " Career Support & Job Placement",
        detail:
          "Receive mentorship and job referrals to kickstart your AI career.",
      },
      {
        title: "Industry-Standard Tech Stacks",
        detail: " Master in-demand backend frameworks.",
      },
      {
        title: "Career Support, Freelancing Guidance & Mentorship",
        detail:
          " Strengthen your job applications. Get guidance on job applications and freelancing.",
      },
    ],
  },
  {
    id: "6",
    slug: "Data-Science",
    title: "Data Science",
    subtopic: "Unlock the Power of Data Analytics",
    description: `The Data Science Course at OIC Hub is a comprehensive 5-month program designed to equip students with the fundamental and advanced skills required to become proficient Data Scientists. This course provides a deep dive into data analysis, machine learning, statistics, and data visualization, empowering students to analyze and interpret complex datasets.
     By the end of this course, students will have the ability to extract actionable insights from data, build machine learning models, and work with real-world datasets to solve business problems.`,
    image: "/images/courses/dataScience.jpeg",
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "Data Science Fundamentals - Introduction to Data Science",
        desc: "Understand the role of data science and its impact on various industries.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "Data Cleaning & Preprocessing",
        desc: "Learn how to handle missing values, outliers, and ensure data quality for analysis.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Data Exploration",
        desc: "Explore and understand datasets to uncover meaningful patterns and trends.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "Statistics for Data Science",
        desc: " Master statistical concepts essential for data analysis.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: "Machine Learning - Supervised Learning",
        desc: "Learn algorithms like Linear Regression, Logistic Regression, and Support Vector Machines (SVM).",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Unsupervised Learning",
        desc: " Explore Clustering, K-Means, and Principal Component Analysis (PCA) techniques.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "Model Evaluation",
        desc: "Learn to evaluate models using techniques such as cross-validation, accuracy, precision, and recall.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "Deep Learning",
        desc: " Dive into Neural Networks and understand their role in solving complex problems.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Data Visualization and Tools",
        desc: "Master visualization tools like Matplotlib, Seaborn, and Tableau to create insightful charts and graphs.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: " Python for Data Science",
        desc: "Learn Python, the most widely used language for data science, along with essential libraries like Pandas, NumPy, and Scikit-learn.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: "SQL for Data Science",
        desc: "Learn how to extract, manipulate, and manage data from databases using SQL.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Real-World Projects - Data Science Projects",
        desc: "Apply your learning to real-world projects, such as predicting business outcomes, building recommendation systems, and analyzing financial data.",
      },
    ],
    trackData: [
      {
        track1: "5-Month Track",
        word1:
          "A structured training program that builds your data science skills from foundational concepts to advanced techniques.",
      },
    ],
    faqs: [
      {
        question: "Who is this course for?",
        answer: `This course is ideal for:
Aspiring data scientists who want to break into the field.
Data analysts looking to enhance their skills in machine learning and advanced analytics.
Anyone with a passion for data and a desire to solve real-world problems.`,
      },
      {
        question: " Do I need prior experience in programming?",
        answer:
          "No prior programming experience is required! This course starts from Python basics and builds up to more advanced data science techniques.",
      },
      {
        question: "Will I work on real-world projects?",
        answer:
          "Yes! You’ll work on multiple projects using real-world datasets, helping you apply theoretical concepts to practical situations.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          "Yes! Upon successful completion, you will receive a certificate of completion, which can enhance your resume and job applications.",
      },
      {
        question: "How do I enroll?",
        answer:
          'Click the "Enroll Now" button below to start your Data Science journey, or contact us for more details.',
      },
    ],
    whyChooseOIC: [
      {
        title: " Hands-On Learning ",
        detail:
          " Work on real datasets and projects to build a strong portfolio.",
      },
      {
        title: " Expert-Led Training ",
        detail:
          " Learn from experienced data scientists with industry experience.",
      },
      {
        title: "Industry-Standard Tools & Techniques",
        detail:
          "  Master the tools and methodologies used by top data scientists.",
      },
      {
        title: "Certificate of Completion",
        detail:
          " Receive a certificate that enhances your career opportunities.",
      },
      {
        title: "Career Support",
        detail:
          "Get job placement support, career guidance, and freelancing advice to kickstart your data science career.",
      },
    ],
  },
  {
    id: "7",
    slug: "UI-UX-Design",
    title: "UI/UX Design",
    subtopic: "Master User Interface and User Experience Design",
    description:
      "The UI/UX Design Course at OIC Hub is a comprehensive 12-week program designed to teach students how to create seamless, engaging, and intuitive designs for web and mobile applications. This course will provide you with the essential skills to become proficient in User Interface (UI) and User Experience (UX) design, focusing on the entire design process, from research and wireframing to high-fidelity prototyping and testing. By the end of this course, you’ll have the ability to design user-centered applications that deliver optimal user experiences, using the most popular design tools and methodologies.",
    image: "/images/courses/productDesign.jpeg",
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "UI Principles",
        desc: " Learn the foundational principles of creating visually appealing and functional user interfaces.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "Wireframing & Prototyping",
        desc: "Create wireframes and interactive prototypes for web and mobile apps.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Typography & Color Theory",
        desc: " Understand the importance of fonts, color schemes, and visual consistency in design.0",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "Responsive Design",
        desc: " Design interfaces that work seamlessly across various devices and screen sizes.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: "Design Tools",
        desc: "Get hands-on experience with leading design tools like Adobe XD and Figma.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "UX Research",
        desc: "Learn how to conduct user research, including interviews, surveys, and usability testing.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "User Personas & Journeys",
        desc: " Develop detailed user personas and map user journeys to create personalized experiences.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Usability Testing ",
        desc: " Implement usability testing methods to assess the effectiveness of designs.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Interaction Design",
        desc: "Learn the principles of interaction design to make user interfaces intuitive and engaging.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: " Design Systems",
        desc: " Create reusable components and ensure consistency across different platforms.",
      },
    ],
    trackData: [
      {
        track1: "12-Month Track",
        word1:
          " A structured program that guides you from beginner concepts to advanced UI/UX design skills.",
      },
    ],
    faqs: [
      {
        question: "Who is this course for?",
        answer: `This course is ideal for:
Beginners looking to start a career in UI/UX design.
Graphic designers wanting to transition into UI/UX.
Tech enthusiasts who want to learn how to create user-centered designs.`,
      },
      {
        question: "Do I need prior design experience?",
        answer:
          "No prior experience is required! We cover the basics of design and move toward more advanced topics as the course progresses.",
      },
      {
        question: "Will I work on real-world projects?",
        answer:
          "Yes! You will work on hands-on projects and case studies to develop a strong portfolio",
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
    whyChooseOIC: [
      {
        title: "Practical, Project-Based Training",
        detail: " Work on real-world projects to build a portfolio of designs.",
      },
      {
        title: "Expert-Led Sessions",
        detail:
          "Learn from experienced UI/UX designers with industry experience.",
      },
      {
        title: "Industry-Standard Tools",
        detail: "Master tools used by top designers worldwide.",
      },
      {
        title: "Certificate of Completion",
        detail:
          "Gain a recognised certificate to showcase your design expertise.",
      },
      {
        title: "Career Support & Freelancing Guidance",
        detail: "Receive job placement support and freelancing advice.",
      },
    ],
  },
  {
    id: "8",
    slug: "Graphics-Design",
    title: "Graphics Design",
    subtopic:
      "Master Photoshop in 2 Months",
    description:
      `The Graphic Design Course at OIC Hub is an intensive 2-month program designed to equip you with professional design skills using Adobe Photoshop. Whether you're a beginner or looking to improve your creative abilities, this course will teach you branding, digital illustrations, social media design, and photo editing to help you start a career in graphic design.`,
    image: "/images/courses/uiux.jpg",
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "PHP & Laravel / Node.js & Express.js / Python & Django",
        desc: "master server-side programming.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "MySQL & MariaDB",
        desc: "Learn how to structure and manage relational databases.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "MongoDB",
        desc: " Understand NoSQL database concepts and implementation.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "SQL",
        desc: " Write optimized database queries for efficient data management.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: "Git & GitHub",
        desc: "Use version control for collaborative software development.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Building RESTful APIs",
        desc: "Develop APIs for seamless web and mobile integrations.",
      },
    ],
    trackData: [
      {
        track1: "3-Month Track",
        word1:
          "A structured program covering everything from backend fundamentals to advanced development.",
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
    whyChooseOIC: [
      {
        title: "Practical, Hands-on Learning",
        detail: " Build real-world backend projects.",
      },
      {
        title: " Expert Mentorship",
        detail:
          " Learn from experienced backend developers. Get help with job placements and freelancing opportunities.",
      },
      {
        title: "Certificate of Completion",
        detail: " Showcase your skills to potential employers.",
      },
      {
        title: "Industry-Standard Tech Stacks",
        detail: " Master in-demand backend frameworks.",
      },
      {
        title: "Career Support, Freelancing Guidance & Mentorship",
        detail:
          " Strengthen your job applications. Get guidance on job applications and freelancing.",
      },
    ],
  },
  {
    id: "9",
    slug: "National-Diploma-in-Software-Engineering",
    title: "National Diploma in Software Engineering",
    subtopic:
      "Master Full-Stack Development, DevOps, and Cloud Computing in One Year",
    description: `The National Diploma in Software Engineering at OIC Hub is a one-year comprehensive program designed to equip students with in-demand technical skills in Full-Stack Development, DevOps, and Cloud Computing. This course prepares you for a career in software engineering by providing hands-on training in frontend and backend development, CI/CD automation, and cloud deployment.
     By the end of the course, students will be able to build and deploy fully functional applications, implement DevOps strategies, and work with cloud-based solutions used by industry-leading companies, and get a recognised National Diploma certificate.`,
    image: "/images/courses/computer-engineer.jpg",
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "Full-Stack Web Development ",
        desc: "Gain expertise in frontend and backend development to build modern, scalable web applications.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "Frontend Development",
        desc: `
HTML, CSS & JavaScript
Tailwind CSS / Bootstrap
Reactjs
Responsive Web Design
Version Control (Git & GitHub)
Command line
`,
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Backend Development",
        desc: ` 
Programming Languages: PHP & Laravel / Node.js & Express.js / Python & Django
RESTful API Development
Database Management (MySQL, PostgreSQL, MongoDB)
Authentication & Authorization
`,
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: " DevOps & Cloud Computing ",
        desc: `Learn how to streamline software development workflows and deploy applications using cloud infrastructure.`,
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: " DevOps Fundamentals ",
        desc: "Continuous Integration & Continuous Deployment (CI/CD) Automation with Docker & Kubernetes Infrastructure as Code (IaC) with Terraform ",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: " Cloud Computing ",
        desc: "AWS or Microsoft Azure Cloud Storage & Security Best Practices Serverless Computing & Microservices Architecture ",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "Software Engineering Best Practices",
        desc: "  Agile & Scrum Methodologies Debugging & Performance Optimization Software Testing & Quality Assurance ",
      },
    ],
    trackData: [
      {
        track1: "12-Month Track",
        word1:
          "A structured and intensive 1-year diploma program covering Full-Stack Development, DevOps, and Cloud Computing.",
      },
    ],
    faqs: [
      {
        question: "Who is this course for?",
        answer: `This diploma is perfect for:
Beginners looking to become professional software engineers.
Tech enthusiasts who want to specialise in web development, DevOps, or cloud computing.
IT professionals who wish to advance their careers in software engineering.
`,
      },
      {
        question: "Do I need prior programming experience?",
        answer:
          "No prior programming experience is required! This course starts at a beginner level and progresses to advanced concepts.",
      },
      {
        question: "Will I work on real-world projects?",
        answer:
          "Yes! You will build multiple projects, including web applications, cloud deployments, and automated DevOps workflows.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          "Yes! Upon completion, you will earn a recognised National Diploma in Software Engineering, helping you stand out in job applications.",
      },
      {
        question: "How do I enroll?",
        answer:
          'Click the "Enroll Now" button below to get started, or contact us for more details.',
      },
    ],
    whyChooseOIC: [
      {
        title: "Industry-Standard Training",
        detail:
          " Gain real-world experience with the latest tools and technologies.",
      },
      {
        title: " Hands-On Projects",
        detail: " Work on practical projects that enhance your portfolio.",
      },
      {
        title: "Expert-Led Sessions",
        detail:
          "Learn from experienced software engineers and DevOps professionals.",
      },
      {
        title: "Career Support & Certification",
        detail: " Receive a recognised diploma and job placement assistance.",
      },
    ],
  },
  {
    id: "10",
    slug: "Cloud-Computing",
    title: "Cloud Computing",
    subtopic: " Master Cloud Technologies in 4 Months",
    description: `The Cloud Computing Course at OIC Hub is a 4-month intensive program designed to equip students with the knowledge and hands-on skills needed to work with cloud infrastructure, deployment, and security. This course is perfect for beginners and professionals looking to enhance their AWS, Google Cloud, or Microsoft Azure expertise and gain practical experience in cloud automation, DevOps, and serverless computing. By the end of this course, students will be able to deploy, manage, and optimise cloud-based applications, making them job-ready for careers in cloud engineering, DevOps, and IT infrastructure management.`,
    image: "/images/courses/cloud.jpg",
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading:
          "Cloud Computing Fundamentals - Introduction to Cloud Computing",
        desc: "  Understanding cloud models (IaaS, PaaS, SaaS) and deployment strategies (Public, Private, Hybrid, Multi-Cloud).",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: " Cloud Service Providers",
        desc: " Overview of AWS or Microsoft Azure and their key offerings.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Virtual Machines & Compute Services",
        desc: " Learn how to launch, configure, and manage virtual machines in the cloud",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "  Cloud Storage & Databases - Cloud Storage Solutions",
        desc: "Deep dive into S3, Google Cloud Storage, and Azure Blob Storage for scalable data management.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: "Relational & NoSQL Databases",
        desc: "Work with AWS RDS and MongoDB Atlas for cloud database management.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Backup & Disaster Recovery",
        desc: "Learn strategies for securing cloud data with backup and replication methods.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "Cloud Security & Networking - Cloud Security Best Practices",
        desc: "  Identity & Access Management (IAM), encryption, compliance, and threat detection.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: " Networking in the Cloud",
        desc: "Learn about VPCs, Firewalls, Load Balancers, and CDN services for efficient cloud networking.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "Monitoring & Logging",
        desc: "Use tools like AWS CloudWatch, Azure Monitor, and Google Cloud Operations Suite to track system health and performance.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: " DevOps & Cloud Automation - Infrastructure as Code (IaC)",
        desc: "Automate cloud deployments with Terraform and AWS CloudFormation.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: "Containerization & Orchestration",
        desc: "Work with Docker & Kubernetes to manage cloud-based applications efficiently.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "CI/CD Pipelines in the Cloud",
        desc: "Set up automated CI/CD workflows using AWS CodePipeline, GitHub Actions, and Jenkins.",
      },
    ],
    trackData: [
      {
        track1: "4-Month Track",
        word1:
          " A structured, fast-paced course designed to build practical cloud computing skills in just four months",
      },
    ],
    faqs: [
      {
        question: "Who is this course for?",
        answer: `This course is perfect for:
Beginners looking to start a career in cloud computing.
IT professionals who want to upskill in cloud technologies.
Developers & DevOps Engineers interested in cloud-based application deployment.`,
      },
      {
        question: "Do I need prior coding experience?",
        answer:
          "No prior experience is required! However, familiarity with Linux, networking, or basic programming can be helpful.",
      },
      {
        question: "Will I work on real-world projects?",
        answer:
          "Yes! You will deploy real applications in the cloud, configure virtual machines, storage, and databases, and build CI/CD pipelines.",
      },
      {
        question: "Will I receive a certificate?",
        answer:
          "Yes! You will receive a Cloud Computing Certificate from OIC Hub, validating your expertise.",
      },
      {
        question: "How do I enroll?",
        answer:
          'Click the "Enroll Now" button below to get started, or contact us for more details.',
      },
    ],
    whyChooseOIC: [
      {
        title: " Industry-Recognized Curriculum",
        detail: "Learn cloud technologies that top companies use.",
      },
      {
        title: " Hands-On Projects",
        detail:
          "Gain real-world experience by working on cloud-based solutions.",
      },
      {
        title: " Expert Mentorship",
        detail:
          "Learn from certified cloud engineers and DevOps professionals.",
      },
      {
        title: " Cloud Certification Prep",
        detail:
          "Get guidance for AWS Certified Cloud Practitioner, Azure Fundamentals, or Google Cloud Associate exams.",
      },
      {
        title: " Job Placement Support",
        detail:
          " Career mentorship and job referrals to kickstart your cloud computing career.",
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
    whatYouWillLearn: [
      {
        supIcon: <FaStar />,
        subIcon: <FaO />,
        heading: "PHP & Laravel / Node.js & Express.js / Python & Django",
        desc: "master server-side programming.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaI />,
        heading: "MySQL & MariaDB",
        desc: "Learn how to structure and manage relational databases.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaC />,
        heading: "MongoDB",
        desc: " Understand NoSQL database concepts and implementation.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaH />,
        heading: "SQL",
        desc: " Write optimized database queries for efficient data management.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaU />,
        heading: "Git & GitHub",
        desc: "Use version control for collaborative software development.",
      },
      {
        supIcon: <FaStar />,
        subIcon: <FaB />,
        heading: "Building RESTful APIs",
        desc: "Develop APIs for seamless web and mobile integrations.",
      },
    ],
    trackData: [
      {
        track1: "3-Month Track",
        word1:
          "A structured program covering everything from backend fundamentals to advanced development.",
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
    whyChooseOIC: [
      {
        title: "Practical, Hands-on Learning",
        detail: " Build real-world backend projects.",
      },
      {
        title: " Expert Mentorship",
        detail:
          " Learn from experienced backend developers. Get help with job placements and freelancing opportunities.",
      },
      {
        title: "Certificate of Completion",
        detail: " Showcase your skills to potential employers.",
      },
      {
        title: "Industry-Standard Tech Stacks",
        detail: " Master in-demand backend frameworks.",
      },
      {
        title: "Career Support, Freelancing Guidance & Mentorship",
        detail:
          " Strengthen your job applications. Get guidance on job applications and freelancing.",
      },
    ],
  },
];
