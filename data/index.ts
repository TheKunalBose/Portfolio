export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Insight", link: "#testimonials" },
  { name: "Certifications", link: "#certifications" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I thrive on close client collaboration, driven by transparent and open communication",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/Self.jpeg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Seamlessly adapt to time zones for effective collaboration",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-3 lg:min-h-[28vh]",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "Dev tech stack",
    description: "Improving My",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Currently Building",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },

  {
    id: 5,
    title: "Currently Learning",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 6,
    title: "Get in touch with just a click!",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-0",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "LearningBuddha",
    des: "Full-stack EdTech LMS, E-Counselling & CRM platform featuring live Jitsi classes, 13-role RBAC, Kanban sales pipelines, and automated RazorpayX payouts.",
    img: "learningbuddha.png",
    iconLists: ["next.svg", "nestjs.svg", "ts.svg", "tail.svg", "prisma.svg", "PostgreSQL.png", "gsap.svg"],
    link: "https://learningbuddha.in",
  },
  {
    id: 2,
    title: "LivTrak",
    des: "Multi-tenant SaaS & Flutter mobile platform digitizing garment manufacturing across 26 production stages with WIP challans, BOM & vector PDF reports.",
    img: "livtrak.png",
    iconLists: ["flutter.svg", "nestjs.svg", "ts.svg", "prisma.svg", "PostgreSQL.png", "dock.svg"],
    link: "https://github.com/TheKunalBose/GFP",
  },
  {
    id: 3,
    title: "StackForge-Terraform-Infra",
    des: "An AWS EKS-based infrastructure built with Terraform. Features modular architecture, automated Jenkins setup, and CI/CD pipeline for seamless Kubernetes deployments.",
    img: "sftf.png",
    iconLists: ["terraform.png","aws.png","Jenkins.svg",],
    link: "https://github.com/TheKunalBose/StackForge-Terraform-Infra",
  },
  {
    id: 4,
    title: "StackForge-k8s-Deployement ",
    des: "Production-grade Kubernetes deployment for StackForge on AWS EKS with secure secrets, PostgreSQL, Ingress routing, health checks, and rolling updates.",
    img: "sfk8s.png",
    iconLists: ["k8s.png","EKS.png","aws.png","re.svg","Node.png","Redis.png","PostgreSQL.png"],
    link: "https://github.com/TheKunalBose/StackForge-k8s-Deployement",
  },
  {
    id: 5,
    title: "AWS Multi-Region Architecture",
    des: "an active-active AWS multi-region architecture using Terraform. It includes modular infrastructure, automated Jenkins installation, and a CI/CD pipeline for seamless deployment",
    img: "awsm.png",
    iconLists: ["aws.png", "terraform.png", "Jenkins.svg", "Bash.svg", "/Ubuntu.png"],
    link: "https://github.com/TheKunalBose/AWS-Architechure-MultiRegion",
  },
  {
    id: 6,
    title: "Shoppy_dashboard",
    des: "Fully responsive and customisable Admin dashboard created using advanced Reactjs, React Context APIs, Syncfusion and Tailwind CSS",
    img: "shp.png",
    iconLists: ["re.svg", "/tail.svg", "JavaScript.svg", "Syncfusion.png"],
    link: "https://github.com/TheKunalBose/Shoppy_dashboard",
  },
  {
    id: 7,
    title: "Terraform-CI-CD-Pipeline-Azure",
    des: "The terraform-CICD repository automates infrastructure deployment using Terraform, streamlining provisioning and management. It defines network resources as code, ensuring consistency, scalability, and efficient CI/CD workflows. The project enhances infrastructure automation by reducing manual effort and enabling seamless deployments",
    img: "tfCICD.png",
    iconLists: ["terraform.png", "Azure.png", "Bash.svg", "Ubuntu.png"],
    link: "https://github.com/TheKunalBose/Terraform-CI-CD-Pipeline-Azure",
  },
  {
    id: 8,
    title: "Credit Card Fraud Detectector",
    des: "Prediction model which predicts the safety of the transaction with some user input.",
    img: "ccfd.png",
    iconLists: ["python.png", "Scikit-learn.svg", "Pandas.png", "NumPy.svg", "Matplotlib.svg"],
    link: "https://github.com/TheKunalBose/Credit-Card-Fraud-Detector-",
  },
];

export const testimonials = [
  {
    quote:
      "Full-Stack Web Development",
    name: "Proficient in building scalable web applications using React.js for the frontend and Node.js for the backend, following modular and RESTful architecture",
    title: "Frontend-Backend Integration | REST APIs",
   
  },
  { 
    quote:
      "Infrastructure as Code (IaC)",
    name: "Experienced in using Terraform to provision and manage cloud infrastructure declaratively, ensuring consistency and repeatability",
    title: "Terraform Modules | Cloud Provisioning",
  },
  { 
    quote:
      "Containerization & Orchestration",
    name: "Hands-on expertise with Docker for containerizing applications and Kubernetes for orchestrating multi-container workloads in cloud environments",
    title: "Docker & Kubernetes Workflows",
    
  },
  { 
    quote:
      "CI/CD Automation",
    name: "Implemented automated deployment pipelines using Jenkins, enabling continuous integration and delivery across development workflows",
    title: "Jenkins Pipelines | Deployment Automation",
   
  },
  { 
    quote:
      "Cloud Platforms (AWS & Azure)",
    name: "Worked with both AWS and Azure platforms for deploying infrastructure and applications; experienced with services like EC2, S3, EKS, IAM (AWS) and Azure Resource Manager, AKS, and DevOps Pipelines (Azure)",
    title: "AWS & Azure Cloud Deployments",
   
  },
  { 
    quote:
      "Version Control (Git & GitHub)",
    name: "Proficient in using Git for source code management and GitHub for collaborative development and CI/CD integration",
    title: "Branching | Pull Requests | Git Workflows",
    
  },
  { 
    quote:
      "Monitoring & Logging",
    name: "Integrated basic monitoring tools and logging solutions to track application performance and ensure system reliability",
    title: "System Health | Logs & Metrics",
  },
  {
    quote:
      "Creative",
    name: "Skilled in visual design, video editing, and UI layout creation with a focus on clarity and storytelling across platforms",
    title: "Design & Editing | Tools: Figma, Canva, Davinchi Resolve",
  },
];

export const companies = [
  {
    id: 1,
    name: "AWS",
    img: "/aws.png",
    nameImg: "/AWS.svg",
  },
  {
    id: 2,
    name: "jenkins",
    img: "/Jenkins.svg",
    nameImg: "/Jenkins.svg",
  },
  {
    id: 4,
    name: "terraform",
    img: "/terraform.png",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
  {
    id: 6,
    name: "kubernetes",
    img: "/k8s.png",
    nameImg:"/k8s.png"
  },
  {
    id: 3,
    name: "azure",
    img: "/Azure.png",
    nameImg: "/Azure.png",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "IT Intern @ TruKKer ",
    desc1: "June 2023 - December 2023",
    desc2: "Developed asset analysis software • an internal React dashboard • managed department-wide designs • while handling daily tasks",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "AI/ML Intern @ ForaSoftware ",
    desc1: "September 2025 - March 2026",
    desc2: "Developing AI-driven platform • using Azure AI Foundry • RAG pipelines • FastAPI • React • Azure DevOps • CI/CD workflows",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },

];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg", link:"https://github.com/TheKunalBose"
  },
  {
    id: 2,
    img: "/x.png", link: "https://x.com/KunalBo88979391"
  },
  {
    id: 3,
    img: "/link.svg", link: "https://www.linkedin.com/in/kunal-bose-b5b2aa249/"
  },
];

export interface CertificationItem {
  id: number;
  code: string;
  title: string;
  shortTitle: string;
  issuer: string;
  tier: "Expert" | "Associate" | "Specialty" | "Achievement";
  stars: number;
  credentialId: string;
  certificationNumber: string;
  earnedDate: string;
  expiryDate: string;
  isOnlineVerifiable: boolean;
  verifyUrl: string;
  image: string;
  accent: string;
  skills: string[];
}

export const certifications: CertificationItem[] = [
  {
    id: 1,
    code: "AZ-305",
    title: "Microsoft Certified: Azure Solutions Architect Expert",
    shortTitle: "Azure Solutions Architect Expert",
    issuer: "Microsoft",
    tier: "Expert",
    stars: 3,
    credentialId: "EF48D3E1A23D8B54",
    certificationNumber: "C0B622-E64FRA",
    earnedDate: "August 21, 2026",
    expiryDate: "August 22, 2027",
    isOnlineVerifiable: true,
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/kunalbose-4065/credentials/certification/azure-solutions-architect?tab=credentials-tab",
    image: "/certs/az305.png",
    accent: "#CBACF9",
    skills: [
      "Enterprise Cloud Architecture",
      "Identity & Governance",
      "Disaster Recovery & BCDR",
      "Multi-Region Infrastructure",
      "Well-Architected Framework",
    ],
  },
  {
    id: 2,
    code: "AI-103",
    title:
      "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    shortTitle: "Azure AI Apps & Agents Developer",
    issuer: "Microsoft",
    tier: "Associate",
    stars: 2,
    credentialId: "45B2261205DE9468",
    certificationNumber: "580BCC-0D771M",
    earnedDate: "August 18, 2026",
    expiryDate: "August 19, 2027",
    isOnlineVerifiable: true,
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/kunalbose-4065/credentials/certification/azure-ai-apps-and-agents-developer-associate?tab=credentials-tab",
    image: "/certs/ai103.png",
    accent: "#CBACF9",
    skills: [
      "Azure AI Foundry",
      "Agentic Workflows",
      "RAG & Vector Search",
      "Generative AI & LLMs",
      "Semantic Kernel",
    ],
  },
  {
    id: 3,
    code: "AZ-104",
    title: "Microsoft Certified: Azure Administrator Associate",
    shortTitle: "Azure Administrator Associate",
    issuer: "Microsoft",
    tier: "Associate",
    stars: 2,
    credentialId: "FDF9D8686698D789",
    certificationNumber: "189652-0655U0",
    earnedDate: "August 21, 2026",
    expiryDate: "August 22, 2027",
    isOnlineVerifiable: true,
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/kunalbose-4065/credentials/certification/azure-administrator?tab=credentials-tab",
    image: "/certs/az104.png",
    accent: "#6CB4EE",
    skills: [
      "Entra ID & RBAC",
      "Compute & AKS Provisioning",
      "Storage & Backup",
      "ARM / Bicep Governance",
      "Azure Monitor",
    ],
  },
  {
    id: 4,
    code: "AZ-700",
    title: "Microsoft Certified: Azure Network Engineer Associate",
    shortTitle: "Azure Network Engineer Associate",
    issuer: "Microsoft",
    tier: "Associate",
    stars: 2,
    credentialId: "A8AF50482B7795A4",
    certificationNumber: "2DBB73-4E5717",
    earnedDate: "October 14, 2026",
    expiryDate: "October 15, 2027",
    isOnlineVerifiable: true,
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/kunalbose-4065/credentials/certification/azure-network-engineer-associate?tab=credentials-tab",
    image: "/certs/az700.png",
    accent: "#6CB4EE",
    skills: [
      "Hybrid Connectivity & ExpressRoute",
      "VNet Peering & Routing",
      "Front Door & Application Gateway",
      "Private Link & Zero-Trust",
      "NSGs & Azure Firewall",
    ],
  },
  {
    id: 5,
    code: "AZ-140",
    title: "Microsoft Certified: Azure Virtual Desktop Specialty",
    shortTitle: "Azure Virtual Desktop Specialty",
    issuer: "Microsoft",
    tier: "Specialty",
    stars: 1,
    credentialId: "2A7AB496ECBA2C6B",
    certificationNumber: "6857DD-263BAA",
    earnedDate: "November 2, 2026",
    expiryDate: "November 3, 2027",
    isOnlineVerifiable: true,
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/kunalbose-4065/credentials/certification/azure-virtual-desktop-specialty?tab=credentials-tab",
    image: "/certs/az140.png",
    accent: "#CBACF9",
    skills: [
      "AVD Host Pools & Session Hosts",
      "FSLogix Profile Containers",
      "MSIX App Attach",
      "Autoscaling & Image Management",
      "Zero-Trust Remote Access",
    ],
  },
  {
    id: 6,
    code: "AZ-204 Track",
    title: "Develop Solutions for Microsoft Azure",
    shortTitle: "Develop Solutions for Microsoft Azure",
    issuer: "Microsoft",
    tier: "Achievement",
    stars: 0,
    credentialId: "a4sg2h97",
    certificationNumber: "Learning Path Trophy",
    earnedDate: "June 5, 2025",
    expiryDate: "No Expiry",
    isOnlineVerifiable: true,
    verifyUrl:
      "https://learn.microsoft.com/en-us/users/kunalbose-4065/credentials?tab=credentials-tab",
    image: "/certs/develop-solutions.png",
    accent: "#6CB4EE",
    skills: [
      "Azure App Service & Functions",
      "Cosmos DB & Blob Storage",
      "Containerized Solutions",
      "API Management & Event Grid",
      "Key Vault & Managed Identity",
    ],
  },
];
