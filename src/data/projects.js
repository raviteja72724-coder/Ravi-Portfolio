export const projectsData = {
  index: "03",
  label: "Projects",
  title: "Selected work & interactive previews.",
  lead: "Projects spanning Java application design, AI-powered database interaction and smart tax filing workflows. Preview panels below are illustrative demos created for this portfolio, not screenshots of deployed products.",
  githubProfile: "https://github.com/raviteja72724-coder",
  items: [
    {
      id:"hostel-allocation", index:"01", type:"kanban",
      title:"Hostel Room Allocation System",
      summary:"A menu-driven Java console application for student registration, hostel rooms, four-bed occupancy, bed allotments, checkouts and occupancy reports. It separates console interaction, business rules, domain models and local file persistence.",
      stack:["Java","OOP","Collections","Exception Handling","File I/O"],
      githubUrl:"https://github.com/raviteja72724-coder/Hostel_Room_Allocation_System",
      demoLabel:"Interactive concept", demoCaption:"Illustrative hostel allocation workflow",
      initialTasks:[
        {id:"hostel-1",title:"Register student with generated ID",column:"done"},
        {id:"hostel-2",title:"Create room with four beds",column:"done"},
        {id:"hostel-3",title:"Allot first available bed",column:"in-progress"},
        {id:"hostel-4",title:"Record checkout and report occupancy",column:"todo"}
      ]
    },
    {
      id:"query-buddy", index:"02", type:"tracker",
      title:"Query Buddy — Database Chatbot",
      summary:"An AI-powered chatbot that converts natural-language questions into database queries. It supports MySQL, PostgreSQL and MongoDB, uses LangChain and RAG to retrieve schema context, and displays generated SQL for transparency.",
      stack:["HTML","CSS","LangChain","RAG","Streamlit","SQL"],
      githubUrl:"https://github.com/raviteja72724-coder",
      demoLabel:"Interactive concept", demoCaption:"Illustrative database assistant preview",
      tabs:{
        questions:{label:"Questions",metric:"Natural language",metricCaption:"Ask about data in everyday language",series:[2,3,3,4,5,5,6],columns:["Prompt","Intent","Result"],rows:[["Show recent orders","Retrieve records","SQL drafted"],["Count customers","Aggregate","SQL drafted"],["Top products","Grouping","SQL drafted"]]},
        schema:{label:"Schema context",metric:"RAG context",metricCaption:"Schema details inform query generation",series:[1,2,2,3,4,5,5],columns:["Table","Fields","Purpose"],rows:[["customers","id, name, email","Customer records"],["orders","id, customer_id","Order records"],["products","id, title, price","Product records"]]},
        query:{label:"SQL output",metric:"SQL generated",metricCaption:"Generated query is visible before execution",series:[1,2,3,3,4,5,6],columns:["Step","Action","Status"],rows:[["1","Read schema context","Ready"],["2","Generate SQL","Ready"],["3","Show query","Visible"]]}
      }
    },
    {
      id:"intaxassist", index:"03", type:"tax",
      title:"INTAXASSIST — Smart Tax Filing & Advisory",
      summary:"A smart tax filing and advisory system for Indian users. The project combines OCR, NLP and FastAPI concepts to support document processing, old and new tax regime computation, advisory assistance and downloadable reports.",
      stack:["Python","FastAPI","OCR","NLP","PyPDF"],
      githubUrl:"https://github.com/raviteja72724-coder",
      demoLabel:"Interactive concept", demoCaption:"Illustrative tax regime comparison preview"
    }
  ]
};
