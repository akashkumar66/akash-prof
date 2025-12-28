// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/gla_logo.png';
import bsaLogo from './assets/education_logo/bsa_logo.png';
import vpsLogo from './assets/education_logo/vps_logo.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';
import pokedex from './assets/work_logo/pokedex.png';
import doctor from './assets/work_logo/doctor.png';
import tictactoe from './assets/work_logo/tictactoe.png';
import todo from './assets/work_logo/todo.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MongoDB', logo: mongodbLogo },

    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      {name: 'nextJS', logo: ""}
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Render', logo: "" },

    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: "",
      role: "Fullstack Developer",
      company: "Softsynth Software Solution",
      date: "June 2025 - Dec 2025",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "BootsTrap",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
      ],
    },
    {
      id: 1,
      img: agcLogo,
      role: "Full Stack Development Course",
      company: "PW Skills",
      date: "Nov 2023 - April 2024",
      desc: "Completed the online FullStack Development Course , That was remote and during that session i got knowledge of development in mern stack developer and created some responsive we apps",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "BootStrap",
        "Express JS",
        "Mongo DB"
      ],
    },
    // {
    //   id: 2,
    //   img: newtonschoolLogo,
    //   role: "Frontend Intern",
    //   company: "Newton School",
    //   date: "September 2021 - August 2022",
    //   desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
    //   skills: [
    //     "HTML",
    //     "CSS",
    //     "Javascript",
    //     "Bootstrap",
    //     "Figma",
    //     "Material UI",
    //   ],
    // },
  ];
  
  export const education = [
    {
      id: 0,
      img: bsaLogo,
      school: "Ch. Devi Lal State Institute of Engineering & Technology",
      date: "2021 - 2025",
      grade: "71.66%",
      desc: "I completed my Bachelor's degree in Computer Science (Btech) from CDLU, Sirsa. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at Btech College allowed me to work on projects that applied theoretical concepts to real-world problems.",
      degree: "Bachelor of Technology in (Computer Science)",
    },
    {
      id: 1,
      img: vpsLogo,
      school: "Bhola Prasad Singh College, Bhore (Gopalganj)",
      date: "2018- 2020",
      grade: "74%",
      desc: "I completed my class 12 education from Bhola Prasad Singh College, under the BSEB board, where I studied Physics, Chemistry, and Mathematics (PCM) with Science.",
      degree: "BSEB(XII)- Science",
    },
    {
      id: 2,
      img: vpsLogo,
      school: "Gandhi Smarak High School , Bhore(Gopalganj)",
      date: "2016-2018",
      grade: "68%",
      desc: "I completed my class 10 education from Gandhi Smarak High School, under the BSEB board, where I studied Science.",
      degree: "BSEB(X), Science",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Online Appointment Booking",
      description:
        "A full-stack MERN web application designed to simplify the process of booking and managing doctor appointments. Users can register and log in securely, search doctors by specialization, book appointments, and view their appointment history. Doctors can manage availability and appointments, while admins oversee users and doctors. The application features RESTful APIs, JWT-based authentication, role-based access control, and a responsive UI.",
      image: doctor,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API","Tailwind css", "mongoDb", "Express js", "Node js"],
      github: "https://github.com/akashkumar66/Doctor_appointment",
      webapp: "",
    },
    {
      id: 1,
      title: "Tic Tac Toa",
      description:"A simple and interactive Tic Tac Toe game developed using React. The application uses React state and component-based architecture to manage game logic, track player turns, and determine the winner or draw conditions. It features a responsive UI, real-time updates, and a clean user experience, demonstrating strong fundamentals of React, state management, and event handling.",
      image: tictactoe,
      tags: ["React JS","Tailwind","HTML", "CSS", "JavaScript"],
      github: "https://github.com/akashkumar66/Tic_tac_toe",
      webapp: "",
    },
    {
      id: 2,
      title: "Pokedex",
      description:
        "A React-based Pokédex application that fetches and displays Pokémon data using a public API. Users can browse Pokémon, view detailed information such as abilities, types, and stats, and search Pokémon by name. The project demonstrates API integration, asynchronous data handling, React hooks, and dynamic UI rendering.",
      image: pokedex,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript","Tailwind", "Redux"],
      github: "https://github.com/akashkumar66/Pokedex",
      webapp: "",
    },
     {
      id: 3,
      title: "Todo List",
      description:"A simple and efficient Todo List application built using React. Users can add, edit, delete, and mark tasks as completed. The app uses React state and component-based design to manage tasks in real time, focusing on clean UI, reusability, and effective state management.",
      image: todo,
      tags: ["React JS", "HTML", "CSS", "JavaScript","Tailwind"],
      github: "https://github.com/akashkumar66/Pokedex",
      webapp: "",
    },
    
  ];  