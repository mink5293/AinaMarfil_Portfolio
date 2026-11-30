/* =========================================================
   SITE DATA — edit this file to update Aina's profile text.
   Empty links ("") are hidden automatically on the page.
   ========================================================= */
window.SITE = {
  name: "Aina Dayne D. Marfil",
  displayName: "Aina Dayne Marfil",
  firstName: "Aina Dayne",
  initials: "AM",
  headline: "Aspiring IT Professional · Project Manager · Web Developer · QA Enthusiast",
  tagline:
    "Transforming ideas into practical technology solutions through project management, software development, and continuous innovation.",
  school: "BSIT · St. Anthony's College",
  location: "San Jose, Antique, PH",
  status: "Open to internships & collaborations",
  photo: "assets/img/me/aina.webp",

  intro:
    "I'm a fourth-year BSIT student who turns project requirements into working systems by planning the work, coordinating the team, documenting everything, and testing until it's right.",

  about: [
    "I am a fourth-year Bachelor of Science in Information Technology student at St. Anthony's College with experience in managing academic system-development projects and collaborating with teams to transform project requirements into practical technology solutions.",
    "Across my academic journey I have taken on project management, planning, team coordination, technical documentation and progress monitoring. I also program in PHP, Python and Java, and build for the web with HTML, CSS, JavaScript, Bootstrap and MySQL.",
    "My main interests are project management, quality assurance, data analytics and systems development. I love learning, sharpening both my technical and organizational skills, and building technology that solves real problems."
  ],

  facts: [
    { label: "Degree", value: "BS Information Technology" },
    { label: "Year", value: "4th year · Class of 2027" },
    { label: "Projects led", value: "8 academic systems" },
    { label: "Based in", value: "San Jose, Antique" }
  ],

  /* ---- Contact: fill in the empty ones and they will appear ---- */
  contact: {
    email: "marfilainadayne@sac.edu.ph",
    phone: "",      // e.g. "+63 9xx xxx xxxx"
    linkedin: "",   // e.g. "https://www.linkedin.com/in/..."
    github: "",     // e.g. "https://github.com/..."
    facebook: "",   // e.g. "https://www.facebook.com/..."
    instagram: "",  // e.g. "https://www.instagram.com/..."
    cv: ""          // e.g. "assets/Aina_Marfil_CV.pdf"
  },

  /* ---- ID badge in the hero ---- */
  badge: {
    role: "Project Manager · BSIT",
    id: "SAC-BSIT-2027",
    rows: [
      { label: "Focus", value: "PM · QA · Web" },
      { label: "Location", value: "San Jose, Antique" },
      { label: "Leads", value: "SAC Cyberian Org" },
      { label: "Status", value: "Open to work", live: true }
    ]
  },

  marquee: ["PHP", "Python", "Java", "JavaScript", "HTML5", "CSS3", "Bootstrap", "React.js", "MySQL", "Figma", "Canva", "Microsoft Office", "Google Workspace"],

  skills: [
    {
      title: "Project Management",
      icon: "kanban",
      big: true,
      blurb: "Leading teams from requirements to delivery.",
      items: ["Project Planning & Scheduling", "Task Assignment & Delegation", "Team Coordination", "Requirements Management", "Monitoring & Evaluation", "Project Documentation", "Time Management", "Resource Coordination"]
    },
    {
      title: "Quality Assurance & Testing",
      icon: "check",
      big: true,
      blurb: "Making sure it works, and works for people.",
      items: ["Software Testing", "Functional Testing", "Usability Testing", "Test Documentation", "Bug Identification & Tracking", "Quality Monitoring", "ISO/IEC 25010 Evaluation", "Heuristic Evaluation"]
    },
    {
      title: "Data Analytics",
      icon: "chart",
      items: ["Data Organization", "Data Interpretation", "Data Management", "Data Visualization", "Report Preparation", "Microsoft Excel"]
    },
    {
      title: "Programming & Web",
      icon: "code",
      items: ["HTML5", "CSS3", "JavaScript", "PHP", "Python", "Java", "Bootstrap", "React.js"]
    },
    {
      title: "Database Management",
      icon: "db",
      items: ["MySQL", "SQL", "Database Design", "Data Organization", "Record Management"]
    },
    {
      title: "UI/UX & Documentation",
      icon: "pen",
      items: ["Figma", "Canva", "Wireframing", "User Interface Design", "Technical Documentation", "System Documentation", "Microsoft Office", "Google Workspace"]
    }
  ],

  /* ---- Career Journey (newest first) ---- */
  journey: [
    {
      when: "May 2026 – 2027",
      title: "President",
      org: "SAC Cyberian Organization",
      text: "Leading the organization, coordinating activities, facilitating communication among members, and supporting organizational planning and implementation.",
      tag: "Leadership"
    },
    {
      when: "Aug 2025 – Jun 2026",
      title: "Governor",
      org: "SAC Student Republic – IT Department",
      text: "Served as a student representative, coordinating departmental activities, communicating student concerns, and supporting student engagement initiatives.",
      tag: "Leadership"
    },
    {
      when: "2025",
      title: "Champion, HCI Pitching Competition",
      org: "SOILIO team",
      text: "Won the Human-Computer Interaction Pitching Competition 2025 plus Best in Video Pitch, UI Design, System Logo and Presentation.",
      tag: "Award"
    },
    {
      when: "2025",
      title: "Philippine Startup Challenge 10",
      org: "Region VI · HEALCARE+",
      text: "Represented HEALCARE+, a home-care nursing app concept, as a participant in the regional round.",
      tag: "Startup"
    },
    {
      when: "Throughout BSIT",
      title: "Project Manager",
      org: "Academic system-development projects",
      text: "Managed planning, task delegation, team coordination, documentation and progress monitoring across eight projects spanning web, mobile, AI, IoT and information systems.",
      tag: "Projects"
    }
  ],

  /* ---- Certificates (images in assets/img/certs) ---- */
  certGroups: [
    {
      title: "HCI Pitching Competition 2025",
      note: "Five awards for SOILIO",
      items: [
        { src: "assets/img/certs/champion.webp", w: 1086, h: 1448, title: "Champion" },
        { src: "assets/img/certs/video.webp", w: 1400, h: 933, title: "Best in Video Pitch" },
        { src: "assets/img/certs/ui.webp", w: 1400, h: 933, title: "Best in UI Design" },
        { src: "assets/img/certs/logo.webp", w: 1400, h: 933, title: "Best in System Logo" },
        { src: "assets/img/certs/presentation.webp", w: 1400, h: 933, title: "Best in Presentation" }
      ]
    },
    {
      title: "Trainings & Participation",
      note: "Bootcamps, seminars and workshops",
      items: [
        { src: "assets/img/certs/bootcamp.webp", w: 1400, h: 1050, title: "Start-up Summer Bootcamp 2025" },
        { src: "assets/img/certs/dict.webp", w: 1400, h: 933, title: "DICT Antique · Securing the User Experience" },
        { src: "assets/img/certs/masterkey.webp", w: 1400, h: 1050, title: "MASTERKEY · Governing Data, Oct 2026" }
      ]
    }
  ],

  seminars: [
    { title: "The New Software Engineer: Coding, AI, Agents, and What Comes Next", by: "Mr. Bryl Lim" },
    { title: "Securing the User Experience: The Role of Cybersecurity in Modern Web and Mobile Application Design", by: "DICT Antique" },
    { title: "Startup Awareness: Startup Orientation", by: "St. Anthony's College · April 2025" }
  ]
};
