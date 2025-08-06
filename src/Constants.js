// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import javaLogo from './assets/tech_logo/java.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import springsecurityLogo from './assets/tech_logo/springsecurity.png';
import intellijLogo from './assets/tech_logo/intellij.jpg';
import railwaylogo from './assets/tech_logo/railway.png';


// Experience Section Logo's
import accentureLogo from './assets/company_logo/accenture_logo.png';
import devsnestLogo from './assets/company_logo/devsnest_logo.jpg';

// Education Section Logo's
import kietLogo from './assets/education_logo/kiet_logo.png';
import springdaleLogo from './assets/education_logo/springdale_logo.jpg';

// Project Section Logo's
import grabitLogo from './assets/work_logo/grabitlogo.jpg';
import educapediaLogo from './assets/work_logo/educapedia.jpg';
import forcastnowLogo from './assets/work_logo/forcastnow.jpg';
import loginlogo from './assets/work_logo/login.jpg';
import burgerbiteLogo from './assets/work_logo/burgerbite.jpg';

//Skills section

export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Spring Security', logo: springsecurityLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'IntelliJ', logo: intellijLogo },
      { name: 'Railways', logo: railwaylogo},
    ],
  },
];

//Experience section

  export const experiences = [
    {
      id: 0,
      img: accentureLogo,
      role: "Associate Software Engineer",
      company: "Accenture",
      date: "October 2023 - Present",
      desc: "Built and deployed a Vendor Bill Tracking System using Java, Spring Boot, React.js, and HTML5. Contributed to the development of end-to-end validation mechanisms—using Formik and Yup on the frontend, and server-side logic on the backend—to reduce data entry errors. Developed and optimized 10+ secure CRUD APIs for authentication and user management using Spring Boot, ensuring 100% alignment with client requirements. Delivered prompt and effective remote support to end-users, resolving functional issues and answering technical queries",
      skills: [
        "Java",
        "CSS",
        "JavaScript",
        "React JS",
        "Tailwind CSS",
        "RESTful APIs",
        "MySQL",
        "Redux",
        "Api Testing",
      ],
    },
    {
      id: 1,
      img: devsnestLogo,
      role: "Fullstack Intern",
      company: "Devsnest",
      date: "Feb 2022 - August 2022",
      desc: "Developed and maintained dynamic, component-driven web interfaces using HTML, React.js enhancing performance and scalability across multiple modules. Styled complex UI layouts with Tailwind CSS and Material UI, ensuring cross-device responsiveness and visual consistency with modern design standards. Followed Agile practices and version control using Git, ensuring consistent delivery and clean code standards in a collaborative environment",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
  ];

  //Project Section
  
  export const projects = [
    {
      id: 0,
      title: "Grabit",
      description:
        "A fullstack, user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: grabitLogo,
      tags: ["React JS", "API", "Java","Springboot"],
      github: "https://github.com/Sakshi07082000/E-commerce-Grabit",
      webapp: "https://grabit-ten.vercel.app/",
    },
    {
      id: 1,
      title: "Educapedia",
      description:
        "A full-stack quiz-based platform designed for GATE/UGC NET students to practice previous year questions and create customized tests. The platform offers comprehensive profile stats and detailed results, helping students track and improve their preparation journey effectively.",
      image: educapediaLogo,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Sakshi07082000/Educapedia",
      webapp: "https://learnateducapedia.netlify.app/",
    },
    {
      id: 2,
      title: "ForcastNow",
      description:
        "A React-based web application that provides weather report based on different locations throughout the globe",
      image: forcastnowLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Sakshi07082000/ForcastNow",
      webapp: "https://forcast-now.vercel.app/",
    },
    {
      id: 3,
      title: "BurgerBite",
      description:
        "An efficient and customizable NPM package for validating email addresses. Built using React.js and Node.js, it provides robust validation features to help developers ensure that email inputs meet required formats and standards.",
      image: burgerbiteLogo,
      tags: ["React JS", "Node.js", "NPM", "Validation"],
      github: "https://github.com/Sakshi07082000/BurgerBite",
      webapp: "https://burger-bite-omega.vercel.app/",
    },
    {
      id: 4,
      title: "Bank Management System",
      description:
        "Developed a standalone desktop application in Java using Swing components such as JFrame and JButton for a responsive GUI. Implemented core functionalities including user interaction handling, event-driven logic, and smooth navigation across interface elements.",
      image: loginlogo,
      tags: ["Java", "JFrames", "JButtons"],
      github: "https://github.com/Sakshi07082000/Bank_Management_System",
      webapp: "",
    },
    // {
    //   id: 5,
    //   title: "Webverse Digital",
    //   description:
    //     "The official website for Webverse Digital, a creative digital marketing agency. Built using HTML, CSS, and JavaScript, it features visually appealing animations and a clean design to showcase the agency's services.",
    //   image: webverLogo,
    //   tags: ["HTML", "CSS", "JavaScript", "Framer Motion"],
    //   github: "https://github.com/codingmastr/Webverse-Digital",
    //   webapp: "https://webversedigital.com/",
    // },
    // {
    //   id: 6,
    //   title: "Coding Master",
    //   description:
    //     "An ed-tech platform where users can access tech and coding-related blogs, notes, interview questions, e-books, and premium content with payment integration. Built with full-stack technologies for a seamless learning experience.",
    //   image: cmLogo,
    //   tags: ["React JS", "Node.js", "MongoDB", "Express", "Payment Integration"],
    //   github: "https://codingmasterweb.in/",
    //   webapp: "https://codingmasterweb.in/",
    // },
    // {
    //   id: 7,
    //   title: "Image Search App",
    //   description:
    //     "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
    //   image: imagesearchLogo,
    //   tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
    //   github: "https://github.com/codingmastr/Image-Search-App",
    //   webapp: "https://imagsearch.netlify.app/",
    // },
    // {
    //   id: 8,
    //   title: "Image Background Remover",
    //   description:
    //     "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
    //   image: removebgLogo,
    //   tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
    //   github: "https://github.com/codingmastr/Image-Background-Remover",
    //   webapp: "https://removeyourbg.netlify.app/",
    // },
  ];

  //Education section

  export const education = [
    {
      id: 0,
      img: kietLogo,
      school: "KIET Group of Institutions, Ghaziabad",
      date: "Aug 2019 - June 2023",
      grade: "88%",
      desc: "I earned my B.Tech in Information Technology KIET Group Of Institutions, where I gained a comprehensive understanding of core computing concepts and hands-on technical skills. My coursework covered essential subjects such as Data Structures and Algorithms, and  Object-Oriented Programming which strengthened my logical thinking and problem-solving abilities. I also studied Database Management Systems, gaining proficiency in SQL and worked on querying relational databases. Through Web Development, I learned to design and develop responsive, user-centric applications. Courses like Project Management Systems helped me grasp software development life cycles, agile methodologies, and collaborative project execution. I also took on the role of Vice President of the college dance club, where I led event planning and team management, communication, and multitasking skills alongside my technical growth.",
      degree: "Batchelors of Technology",
    },
    {
      id: 1,
      img: springdaleLogo,
      school: "Spring Dale College, Lucknow",
      date: "Apr 2017 - March 2018",
      grade: "79.80%",
      desc: "I completed my Class 12th with a concentration in the Science stream, studying key subjects such as Physics, Chemistry, Mathematics, Computer Science, and English. These subjects helped me develop a strong academic base, especially in logical reasoning, analytical thinking, and problem-solving. Through Computer Science, I gained exposure to the basics of programming and computational thinking, while Mathematics and Physics sharpened my quantitative and conceptual skills. This well-rounded curriculum allowed me to balance technical learning with effective communication and comprehension through English, contributing to my overall academic growth.",
      degree: "ICSE(XII) - Physics, Chemistry, Maths with Computers",
    },
    {
      id: 2,
      img: springdaleLogo,
      school: "Spring Dale College, Lucknow",
      date: "Apr 2016 - March 2017",
      grade: "90%",
      desc: "I completed my Class 10th with a diverse academic curriculum that included subjects such as Physics, Chemistry, Mathematics, Biology, History, Geography, Hindi, English, and Computer Science. This broad exposure helped me build a strong foundational understanding across both scientific and humanities disciplines. Subjects like Mathematics and Science enhanced my analytical thinking and curiosity about how things work, while History and Geography deepened my awareness of social and environmental contexts. English and Hindi improved my communication and writing skills, and Computer Science introduced me to basic computing concepts, sparking my early interest in technology. The variety in coursework helped me develop a well-rounded academic profile and adaptability across different domains.",
      degree: "ICSE(X) - Science, Computers, History, Hindi, English",
    },

  ];  