export const journeyData = {
  index: "04",
  label: "Journey",
  title: "Education, internship & credentials.",
  lead: "My academic background, Java Full Stack internship and certifications, alongside the practical workflow I follow when building and debugging software.",
  workflowTitle:"My problem-solving workflow",
  workflow:[
    {step:"01",title:"Understand",desc:"Clarify the requirement, expected behavior and the data the application needs to handle."},
    {step:"02",title:"Structure",desc:"Break the feature into clear responsibilities across interface, backend logic and data storage."},
    {step:"03",title:"Implement",desc:"Build the smallest useful piece, connect the layers and handle expected errors."},
    {step:"04",title:"Verify",desc:"Run the main workflow again, check edge cases and confirm the output is consistent."}
  ],
  timeline:[
    {
      kind:"Education",period:"Sep 2022 — Jul 2026",title:"B.Tech, Computer Science",
      org:"Gokaraju Rangaraju Institute of Engineering and Technology (GRIET) · Hyderabad, Telangana",
      description:"CGPA: 8.08 / 10. Built a foundation in Java, Object-Oriented Programming, Data Structures & Algorithms, DBMS, Operating Systems and Computer Networks.",
      bullets:["Applied programming and problem-solving through Java practice and academic projects.","Gained experience with SQL, HTML, CSS, Git and GitHub."]
    },
    {
      kind:"Internship",period:"Apr — Jun 2026",title:"Java Full Stack Intern",
      org:"EduSkills",
      description:"Two-month internship covering backend application development, frontend development, database connectivity and development tools.",
      bullets:[
        "Developed backend components using Core Java, Advanced Java, Spring Framework and Spring Boot.",
        "Built responsive interfaces using HTML, CSS, Bootstrap, JavaScript and React.js.",
        "Worked with Node.js, REST APIs, MySQL and Hibernate for application integration and database connectivity.",
        "Used Postman, Docker, Git, GitHub and GitHub Actions during development and testing."
      ]
    }
  ],
  credentialsTitle:"Certifications & achievements",
  credentials:[
    {index:"01",title:"Cognizance — Robotics",issuer:"Robotics workshop / event"},
    {index:"02",title:"MakeInIntern Workshop — Cyber Security",issuer:"Cyber security workshop"},
    {index:"03",title:"Generative AI Mastermind",issuer:"Outskill"},
    {index:"04",title:"Data Science for Engineers",issuer:"NPTEL"},
    {index:"05",title:"Regional Player — Chess Competition (2018)",issuer:"Achievement"}
  ]
};
