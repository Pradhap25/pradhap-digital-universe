import azureLogo from '@/assets/brands/azure.svg';
import djangoLogo from '@/assets/brands/django.svg';
import dockerLogo from '@/assets/brands/docker.svg';
import flaskLogo from '@/assets/brands/flask.svg';
import gcpLogo from '@/assets/brands/gcp.svg';
import gitLogo from '@/assets/brands/git.svg';
import livanovaLogo from '@/assets/brands/livanova.svg';
import mysqlLogo from '@/assets/brands/mysql.svg';
import numpyLogo from '@/assets/brands/numpy.svg';
import opencvLogo from '@/assets/brands/opencv.svg';
import pandasLogo from '@/assets/brands/pandas.svg';
import powerbiLogo from '@/assets/brands/powerbi.svg';
import pythonLogo from '@/assets/brands/python.svg';
import pytorchLogo from '@/assets/brands/pytorch.svg';
import sapLogo from '@/assets/brands/sap.svg';
import scikitlearnLogo from '@/assets/brands/scikitlearn.svg';
import streamlitLogo from '@/assets/brands/streamlit.svg';
import tensorflowLogo from '@/assets/brands/tensorflow.svg';
import pradhapPortrait from '@/assets/images/pradhap-portrait.jpg';
import type {
  InterestCategoryKey,
  InterestGroup,
  InterestItem,
  PortfolioData,
} from '@/types/portfolio';

export const INTEREST_CATEGORY_META: Record<
  InterestCategoryKey,
  { id: string; title: string; subtitle: string; sortOrder: number }
> = {
  'generative-ai': {
    id: 'int-genai',
    title: 'Generative AI & Intelligent Systems',
    subtitle: 'Foundation models, semantic retrieval, and agentic reasoning',
    sortOrder: 1,
  },
  'ai-cv': {
    id: 'int-ai-cv',
    title: 'AI & Computer Vision',
    subtitle: 'Deep neural architectures, visual perception, and pose modeling',
    sortOrder: 2,
  },
  'data-science': {
    id: 'int-data-science',
    title: 'Data & Analytics',
    subtitle: 'Statistical rigor, feature signals, and exploratory insight',
    sortOrder: 3,
  },
  programming: {
    id: 'int-programming',
    title: 'Programming',
    subtitle: 'Clean software architecture and object-oriented engineering',
    sortOrder: 4,
  },
};

export function buildInterestGroups(items: InterestItem[]): InterestGroup[] {
  const keys: InterestCategoryKey[] = [
    'generative-ai',
    'ai-cv',
    'data-science',
    'programming',
  ];

  return keys
    .map((key) => {
      const meta = INTEREST_CATEGORY_META[key];
      const matching = items
        .filter((item) => item.category === key && item.isPublished)
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((item) => item.name);

      return {
        id: meta.id,
        key,
        title: meta.title,
        subtitle: meta.subtitle,
        items: matching,
        sortOrder: meta.sortOrder,
        isPublished: matching.length > 0,
      };
    })
    .filter((group) => group.isPublished);
}

const seedInterestItems: InterestItem[] = [
  // Generative AI & Intelligent Systems
  { id: 'inti-1', name: 'Generative AI', category: 'generative-ai', sortOrder: 1, isPublished: true },
  { id: 'inti-2', name: 'Large Language Models (LLMs)', category: 'generative-ai', sortOrder: 2, isPublished: true },
  { id: 'inti-3', name: 'Small Language Models (SLMs)', category: 'generative-ai', sortOrder: 3, isPublished: true },
  { id: 'inti-4', name: 'Retrieval-Augmented Generation (RAG)', category: 'generative-ai', sortOrder: 4, isPublished: true },
  { id: 'inti-5', name: 'Agentic AI', category: 'generative-ai', sortOrder: 5, isPublished: true },
  { id: 'inti-6', name: 'Natural Language Processing (NLP)', category: 'generative-ai', sortOrder: 6, isPublished: true },

  // AI & Computer Vision
  { id: 'inti-7', name: 'Artificial Intelligence', category: 'ai-cv', sortOrder: 7, isPublished: true },
  { id: 'inti-8', name: 'Machine Learning', category: 'ai-cv', sortOrder: 8, isPublished: true },
  { id: 'inti-9', name: 'Deep Learning', category: 'ai-cv', sortOrder: 9, isPublished: true },
  { id: 'inti-10', name: 'Computer Vision', category: 'ai-cv', sortOrder: 10, isPublished: true },
  { id: 'inti-11', name: 'Pose Estimation', category: 'ai-cv', sortOrder: 11, isPublished: true },

  // Data & Analytics
  { id: 'inti-12', name: 'Statistics', category: 'data-science', sortOrder: 12, isPublished: true },
  { id: 'inti-13', name: 'Data Science', category: 'data-science', sortOrder: 13, isPublished: true },
  { id: 'inti-14', name: 'Data Analytics', category: 'data-science', sortOrder: 14, isPublished: true },
  { id: 'inti-15', name: 'Exploratory Data Analysis (EDA)', category: 'data-science', sortOrder: 15, isPublished: true },
  { id: 'inti-16', name: 'Data Visualization', category: 'data-science', sortOrder: 16, isPublished: true },
  { id: 'inti-17', name: 'Feature Engineering', category: 'data-science', sortOrder: 17, isPublished: true },

  // Programming
  { id: 'inti-18', name: 'Python', category: 'programming', sortOrder: 18, isPublished: true },
  { id: 'inti-19', name: 'OOPs', category: 'programming', sortOrder: 19, isPublished: true },
];

export const portfolioSeedData: PortfolioData = {
  profile: {
    fullName: 'M Lalpradhap',
    brandTitle: 'Pradhap Digital Universe',
    heroHeadline: "Lalpradhap's Portfolio",
    roleTitle: 'AI & Data Science Engineer • ML, Computer Vision & Cloud Analytics',
    tagline:
      'B.Tech AI & Data Science graduate building enterprise ML pipelines, YOLOv11 computer vision systems, RAG architectures, and Azure data automation.',
    bio: "I am Lalpradhap M, a B.Tech graduate in Artificial Intelligence and Data Science from PSG Institute of Technology and Applied Research, Coimbatore, Tamil Nadu. I have gained industry exposure through internship experiences at LivaNova and SAP Labs, developing practical knowledge in data analytics, artificial intelligence, machine learning, and technology-driven problem-solving. Beyond academics and technology, I am a National Gold Medalist in Silambam, having represented my achievement at the 2022 National Competition in Goa. I was also honored with a Best Idea Award for a hackathon project, receiving recognition from the Hon'ble Minister Thiru Anbil Mahesh Poyyamozhi. I am passionate about innovation, continuous learning, and applying technology to solve real-world challenges.",
    professionalSummary:
      'Completed internships at LivaNova (Data Analytics Intern) and SAP Labs (AI/ML Intern), building enterprise deduplication models, expense classification systems, and Azure Synapse / Power Platform data workflows.',
    additionalDetails: 'Languages: Tamil, English • Based in Coimbatore, Tamil Nadu, India',
    availabilityStatus: 'B.Tech AI & Data Science Graduate (2022 – 2026) • Open to Opportunities',
    location: 'Coimbatore, Tamil Nadu, India',
    languages: ['Tamil', 'English'],
    areasOfInterest: [
      'Generative AI, Large Language Models (LLMs), Small Language Models (SLMs)',
      'Retrieval-Augmented Generation (RAG), Agentic AI, NLP, Statistics, Data Science, OOPs',
      'Deep Learning, Computer Vision, Machine Learning, Artificial Intelligence, Pose Estimation',
      'Data Analytics, Exploratory Data Analysis, Data Visualization, Feature Engineering, Python',
    ],
    portraitUrl: pradhapPortrait,
    primaryCtaLabel: 'Enter Innovation World',
    primaryCtaHref: '#projects',
    secondaryCtaLabel: 'Explore Identity',
    secondaryCtaHref: '#about',
    contactEmail: 'lalpradhapking@gmail.com',
    contactPhone: '',
    githubUrl: 'https://github.com/Pradhap25',
    leetcodeUrl: 'https://leetcode.com/u/M_Lalpradhap/',
    linkedinUrl: 'https://www.linkedin.com/in/m-lal-pradhap-544432255/',
    otherSocialLinks: [],
  },

  education: [
    {
      id: 'edu-psg-btech',
      institution: 'PSG Institute of Technology and Applied Research',
      degree: 'Bachelor of Technology',
      fieldOfStudy: 'Artificial Intelligence & Data Science',
      startDate: '2022',
      endDate: '2026',
      gradeOrGpa: 'CGPA: 7.73',
      description: 'Undergraduate degree in Artificial Intelligence and Data Science, completed.',
      highlights: [],
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'edu-ghss-karuvalur',
      institution: 'Government Higher Secondary School, Karuvalur',
      degree: 'Higher Secondary Education (10th & 12th)',
      startDate: '2020',
      endDate: '2022',
      gradeOrGpa: '10th: 77% | 12th: 75%',
      highlights: [],
      sortOrder: 2,
      isPublished: true,
    },
  ],

  experiences: [
    {
      id: 'exp-livanova-2026',
      role: 'Data Analytics Intern',
      company: 'LivaNova',
      location: 'Remote, India',
      employmentType: 'Internship',
      statusLabel: 'Completed',
      isCurrent: false,
      startDate: 'June 2026',
      endDate: 'November 2026',
      logoUrl: livanovaLogo,
      summary:
        'Developed enterprise data lineage and access request automation systems across Power Platform and Azure Synapse Analytics.',
      highlights: [
        'Developed a Synapse DFD Generator using Power Apps, Power Automate, Azure Functions, and Azure Synapse Analytics; worked on Azure REST API integration, pipeline dependency mapping, data lineage, and workflow automation.',
        'Developed a Power BI Access Request System using Power Apps, Dataverse, and Power Automate; applied Dataverse data modeling, approval workflows, role-based access management concepts, and enterprise application development.',
      ],
      techStack: [
        'Power Apps',
        'Power Automate',
        'Azure Functions',
        'Azure Synapse Analytics',
        'Dataverse',
        'Power BI',
        'Azure REST API',
      ],
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'exp-sap-2025',
      role: 'AI/ML Intern',
      company: 'SAP Labs',
      location: 'Bangalore, India',
      employmentType: 'Internship',
      statusLabel: 'Completed',
      isCurrent: false,
      startDate: 'September 2025',
      endDate: 'September 2025',
      logoUrl: sapLogo,
      summary:
        'Built an AI-powered financial expense classification system backed by structured reporting and data validation pipelines.',
      highlights: [
        'Developed an AI-powered expense classification system to automatically categorize financial transactions and generate structured reports.',
        'Improved expense management accuracy by reducing manual errors and ensuring consistency across financial records.',
        'Designed data preprocessing and validation pipelines to enhance data integrity and model reliability.',
      ],
      techStack: ['Python', 'Machine Learning', 'Data Preprocessing', 'Validation Pipelines'],
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'exp-sap-2024',
      role: 'AI/ML Intern',
      company: 'SAP Labs',
      location: 'Bangalore, India',
      employmentType: 'Internship',
      statusLabel: 'Completed',
      isCurrent: false,
      startDate: 'May 2024',
      endDate: 'August 2024',
      logoUrl: sapLogo,
      summary:
        'Developed and deployed ML-based data intelligence models for enterprise record deduplication and dataset quality.',
      highlights: [
        'Developed and deployed machine learning–based data intelligence models to identify and eliminate duplicate records in enterprise-scale systems.',
        'Enhanced data quality and system accuracy by optimizing data validation and deduplication pipelines, reducing redundancy across datasets.',
      ],
      techStack: ['Python', 'Machine Learning', 'Data Validation', 'Deduplication Pipelines'],
      sortOrder: 3,
      isPublished: true,
    },
  ],

  skills: [
    // Programming
    { id: 'sk-python', name: 'Python', category: 'Programming', logoUrl: pythonLogo, summary: 'Core language for ML pipelines, computer vision, backend APIs, and data analysis.', sortOrder: 1, isFeatured: true, isPublished: true },
    { id: 'sk-sql', name: 'SQL', category: 'Programming', summary: 'Relational querying, data validation, and analytical dataset preparation.', sortOrder: 2, isFeatured: true, isPublished: true },

    // AI / Machine Learning
    { id: 'sk-sklearn', name: 'Scikit-learn', category: 'AI / Machine Learning', logoUrl: scikitlearnLogo, summary: 'Classical ML modeling, classification, and enterprise deduplication workflows.', sortOrder: 3, isFeatured: true, isPublished: true },
    { id: 'sk-tf', name: 'TensorFlow', category: 'AI / Machine Learning', logoUrl: tensorflowLogo, summary: 'Deep learning training and neural network experimentation.', sortOrder: 4, isFeatured: true, isPublished: true },
    { id: 'sk-pytorch', name: 'PyTorch', category: 'AI / Machine Learning', logoUrl: pytorchLogo, summary: 'Custom neural architectures and deep vision model development.', sortOrder: 5, isFeatured: true, isPublished: true },
    { id: 'sk-cnns', name: 'CNNs', category: 'AI / Machine Learning', summary: 'Convolutional vision networks including ResNet-style condition monitoring.', sortOrder: 6, isFeatured: false, isPublished: true },
    { id: 'sk-rnn', name: 'RNN', category: 'AI / Machine Learning', summary: 'Sequential deep learning modeling and pattern analysis.', sortOrder: 7, isFeatured: false, isPublished: true },
    { id: 'sk-yolov11', name: 'YOLOv11', category: 'AI / Machine Learning', summary: 'Real-time object detection used in heavy vehicle traffic monitoring.', sortOrder: 8, isFeatured: true, isPublished: true },
    { id: 'sk-opencv', name: 'OpenCV', category: 'AI / Machine Learning', logoUrl: opencvLogo, summary: 'Video frame processing, ANPR extraction, and real-time vision pipelines.', sortOrder: 9, isFeatured: true, isPublished: true },
    { id: 'sk-cv', name: 'Computer Vision', category: 'AI / Machine Learning', summary: 'End-to-end visual inspection, ANPR, and surface condition detection.', sortOrder: 10, isFeatured: true, isPublished: true },

    // Generative AI / LLM / RAG
    { id: 'sk-llms', name: 'Large Language Models', category: 'Generative AI / LLM / RAG', summary: 'Contextual reasoning and domain Q&A powered by foundation language models.', sortOrder: 11, isFeatured: true, isPublished: true },
    { id: 'sk-prompt', name: 'Prompt Engineering', category: 'Generative AI / LLM / RAG', summary: 'Structured prompting strategies for reliable extraction and grounded answers.', sortOrder: 12, isFeatured: false, isPublished: true },
    { id: 'sk-rag', name: 'Retrieval-Augmented Generation (RAG)', category: 'Generative AI / LLM / RAG', summary: 'Vector-indexed semantic retrieval with reduced hallucinations.', sortOrder: 13, isFeatured: true, isPublished: true },
    { id: 'sk-mcp', name: 'Model Context Protocol (MCP)', category: 'Generative AI / LLM / RAG', summary: 'Structured context and tool integration for agentic LLM workflows.', sortOrder: 14, isFeatured: true, isPublished: true },

    // Data Science & Analytics
    { id: 'sk-powerbi', name: 'Power BI', category: 'Data Science & Analytics', logoUrl: powerbiLogo, summary: 'Interactive reporting, governance workflows, and analytics dashboards.', sortOrder: 15, isFeatured: true, isPublished: true },
    { id: 'sk-pandas', name: 'Pandas', category: 'Data Science & Analytics', logoUrl: pandasLogo, summary: 'Tabular transformation, data cleaning, and validation pipelines.', sortOrder: 16, isFeatured: true, isPublished: true },
    { id: 'sk-numpy', name: 'NumPy', category: 'Data Science & Analytics', logoUrl: numpyLogo, summary: 'Vectorized numerical computation for analytics and ML preprocessing.', sortOrder: 17, isFeatured: false, isPublished: true },
    { id: 'sk-matplotlib', name: 'Matplotlib', category: 'Data Science & Analytics', summary: 'Diagnostic plotting and exploratory data visualization.', sortOrder: 18, isFeatured: false, isPublished: true },
    { id: 'sk-mysql', name: 'MySQL', category: 'Data Science & Analytics', logoUrl: mysqlLogo, summary: 'Structured database storage and relational query design.', sortOrder: 19, isFeatured: false, isPublished: true },
    { id: 'sk-seaborn', name: 'Seaborn', category: 'Data Science & Analytics', summary: 'Statistical distribution and correlation visualization.', sortOrder: 20, isFeatured: false, isPublished: true },
    { id: 'sk-feature-eng', name: 'Feature Engineering', category: 'Data Science & Analytics', summary: 'Signal extraction and feature design to strengthen model accuracy.', sortOrder: 21, isFeatured: false, isPublished: true },
    { id: 'sk-eda', name: 'Exploratory Data Analysis', category: 'Data Science & Analytics', summary: 'Pattern discovery, anomaly detection, and dataset quality auditing.', sortOrder: 22, isFeatured: false, isPublished: true },
    { id: 'sk-preprocessing', name: 'Data Preprocessing', category: 'Data Science & Analytics', summary: 'Deduplication, normalization, and validation pipelines.', sortOrder: 23, isFeatured: false, isPublished: true },

    // Cloud & Automation
    { id: 'sk-azure', name: 'Azure', category: 'Cloud & Automation', logoUrl: azureLogo, summary: 'Azure Functions, Synapse Analytics, and REST API pipeline integration.', sortOrder: 24, isFeatured: true, isPublished: true },
    { id: 'sk-powerapps', name: 'Microsoft PowerApps', category: 'Cloud & Automation', summary: 'Enterprise internal tooling and Dataverse-backed request interfaces.', sortOrder: 25, isFeatured: false, isPublished: true },
    { id: 'sk-powerautomate', name: 'Microsoft Power Automate', category: 'Cloud & Automation', summary: 'Automated approval flows and cloud pipeline orchestration.', sortOrder: 26, isFeatured: false, isPublished: true },
    { id: 'sk-fabric', name: 'Fabric (Basics)', category: 'Cloud & Automation', summary: 'Foundational familiarity with Microsoft Fabric unified analytics.', sortOrder: 27, isFeatured: false, isPublished: true },
    { id: 'sk-gcp', name: 'GCP (project-based deployment)', category: 'Cloud & Automation', logoUrl: gcpLogo, summary: 'Project-level cloud application hosting and deployment.', sortOrder: 28, isFeatured: false, isPublished: true },

    // Backend & Deployment
    { id: 'sk-apis', name: 'APIs', category: 'Backend & Deployment', summary: 'RESTful service design and external integration endpoints.', sortOrder: 29, isFeatured: true, isPublished: true },
    { id: 'sk-flask', name: 'Flask', category: 'Backend & Deployment', logoUrl: flaskLogo, summary: 'Lightweight Python web backends powering ML and RAG chatbot services.', sortOrder: 30, isFeatured: true, isPublished: true },
    { id: 'sk-django', name: 'Django', category: 'Backend & Deployment', logoUrl: djangoLogo, summary: 'Structured full-stack Python backend web architecture.', sortOrder: 31, isFeatured: false, isPublished: true },
    { id: 'sk-git', name: 'Git/GitHub', category: 'Backend & Deployment', logoUrl: gitLogo, summary: 'Version control, collaborative branching, and repository workflows.', sortOrder: 32, isFeatured: true, isPublished: true },
    { id: 'sk-docker', name: 'Docker', category: 'Backend & Deployment', logoUrl: dockerLogo, summary: 'Containerized model and service packaging for reproducible runs.', sortOrder: 33, isFeatured: true, isPublished: true },
    { id: 'sk-streamlit', name: 'Streamlit', category: 'Backend & Deployment', logoUrl: streamlitLogo, summary: 'Rapid interactive data and ML demonstration applications.', sortOrder: 34, isFeatured: false, isPublished: true },
  ],

  interestItems: seedInterestItems,
  interests: buildInterestGroups(seedInterestItems),

  projects: [
    {
      id: 'proj-traffic-fine',
      title: 'Traffic Fine System for Heavy Vehicles',
      slug: 'traffic-fine-system-heavy-vehicles',
      domainLabel: 'Computer Vision • Urban Enforcement',
      tagline: 'YOLOv11 & ANPR computer vision system for automated restricted-window traffic enforcement.',
      description:
        'Built a computer vision–based traffic monitoring system using YOLOv11 to detect heavy vehicles, perform automatic number plate recognition (ANPR), and report violations during restricted time windows.',
      statusLabel: 'Completed',
      techStack: ['YOLOv11', 'ANPR', 'OpenCV', 'Computer Vision', 'Python'],
      architectureFlow: [
        'Traffic Video Stream',
        'YOLOv11 Heavy Vehicle Detection',
        'ANPR Plate Extraction',
        'Restricted Window Check & Violation Log',
      ],
      highlights: [
        'Built a computer vision–based traffic monitoring system using YOLOv11 to detect heavy vehicles, perform automatic number plate recognition (ANPR), and report violations during restricted time windows.',
        'Enabled real-time traffic enforcement workflows by integrating vehicle detection, license plate extraction, and automated violation logging for traffic authorities.',
      ],
      caseStudy: {
        shortDescription:
          'An AI-powered heavy vehicle detection and automatic fine system designed to control restricted vehicle entry during peak traffic hours.',
        problemParagraphs: [
          'During peak traffic hours, the movement of heavy vehicles on city roads and service roads can lead to traffic congestion, increased air pollution, and road safety risks.',
          'Manually monitoring and controlling heavy vehicle entry during restricted hours is challenging.',
          'A system is needed to automatically identify restricted heavy vehicles, capture their registration numbers, and support fine enforcement based on predefined time restrictions.',
        ],
        problemChallengesTitle: 'Key Challenges',
        problemChallenges: [
          'Traffic congestion during peak hours.',
          'Increased air pollution.',
          'Road safety risks.',
          'Difficulty in manually monitoring heavy vehicle entry.',
          'Challenges in enforcing restricted entry timings.',
        ],
        whatIBuilt:
          'I developed an AI-powered Heavy Vehicle Detection and Automatic Fine System using YOLOv11.',
        implementationGroups: [
          {
            title: '1. Custom YOLOv11 Model',
            items: [
              'Used a dataset containing 5,000+ labelled images.',
              'Prepared and labelled the dataset for heavy vehicle detection.',
              'Developed a customized YOLOv11-based detection model.',
            ],
          },
          {
            title: '2. Dual-Camera Setup',
            items: [
              'Camera 1: Detects heavy vehicles using the YOLOv11 model.',
              'Camera 2: Captures vehicle registration numbers using ANPR (Automatic Number Plate Recognition).',
            ],
          },
          {
            title: '3. Configurable Time Restrictions',
            items: [
              'Configured restricted vehicle-entry time windows.',
              'Example: Heavy vehicles are restricted from entering the monitored road between 8:00 AM and 10:00 AM.',
              'The restriction timings can be configured based on the road and operational requirements.',
            ],
          },
          {
            title: '4. Fine Management',
            items: [
              'Automatic fine-generation process.',
              'Manual fine-entry option when required.',
            ],
          },
        ],
        solutionOverview:
          'The proposed system monitors vehicle movement and checks whether detected heavy vehicles enter restricted roads during predefined time periods.',
        workflowSteps: [
          {
            step: 'Step 1 – Vehicle Detection',
            title: 'Vehicle Detection',
            description:
              'Camera 1 captures the vehicle movement. The YOLOv11 model identifies whether the detected vehicle belongs to the heavy vehicle category.',
          },
          {
            step: 'Step 2 – Time Restriction Validation',
            title: 'Time Restriction Validation',
            description: 'The system checks the configured road-entry restriction timings.',
          },
          {
            step: 'Step 3 – Number Plate Recognition',
            title: 'Number Plate Recognition',
            description:
              'If a heavy vehicle enters during a restricted period, Camera 2 captures its registration number through ANPR.',
          },
          {
            step: 'Step 4 – Automatic Fine Process',
            title: 'Automatic Fine Process',
            description:
              'After identifying the vehicle during the restricted period, the system initiates the automatic fine process.',
          },
          {
            step: 'Step 5 – Manual Fine Option',
            title: 'Manual Fine Option',
            description: 'A manual fine-entry option is also available when required.',
          },
        ],
        expectedBenefitsTitle: 'Expected Benefits',
        expectedBenefits: [
          'Reduces dependency on continuous manual monitoring.',
          'Supports automated identification of restricted heavy vehicles.',
          'Improves monitoring of peak-hour road restrictions.',
          'Supports efficient traffic-rule enforcement.',
        ],
        trafficMonitoringPreview: {
          title: 'AI Traffic Monitoring',
          badge: 'ILLUSTRATIVE PREVIEW',
          subtitle:
            'Illustrative Concept Preview – AI-powered heavy vehicle detection, ANPR recognition, restricted entry monitoring, and automated fine management.',
          overviewStats: [
            { label: 'Monitoring Status', value: 'Active (Sample)' },
            { label: 'Heavy Vehicles Detected', value: '04 (Sample)' },
            { label: 'Restricted Entry Violations', value: '01 (Sample)' },
            { label: 'Fine Records', value: '01 Auto / Manual Ready' },
          ],
          detectionTitle: '1. YOLOv11 Heavy Vehicle Detection',
          detectionLabel: 'HEAVY VEHICLE',
          detectionConfidenceSample: '0.94 (Illustrative Sample)',
          anprTitle: '2. ANPR Number Plate Detection',
          samplePlateNumber: 'TN 37 AB 1234',
          anprStatus: 'Plate Captured (Sample)',
          anprVehicleCategory: 'Heavy Vehicle',
          restrictionTitle: '3. Restricted Entry Time Validation',
          configuredWindow: '08:00 AM – 10:00 AM (Configurable)',
          sampleCurrentTime: '09:15 AM (Illustrative)',
          entryStatus: 'RESTRICTED',
          fineTitle: '4. Automated Fine Generation',
          violationRecord: [
            { label: 'Vehicle Reg. No.', value: 'TN 37 AB 1234 (Sample)' },
            { label: 'Vehicle Type', value: 'Heavy Vehicle' },
            { label: 'Detection Time', value: '09:15 AM (Sample)' },
            { label: 'Restriction Status', value: 'Restricted Window' },
            { label: 'Fine Generation Status', value: 'Auto Process Initiated (Sample)' },
          ],
          manualFineLabel: 'Manual Fine Entry',
          manualFineStatus: 'Available Option When Required',
          notificationTitle: 'Traffic Violation Alert (Sample)',
          notificationMessage:
            'Heavy vehicle detected during the configured restricted entry period. ANPR number plate captured. Fine processing initiated.',
        },
        architectureNodes: [
          {
            type: 'split',
            title: 'Dual Camera Monitoring',
            accent: 'cyan',
            branches: [
              { label: 'Camera 1 – Heavy Vehicle Detection', accent: 'cyan' },
              { label: 'Camera 2 – ANPR Number Plate Capture', accent: 'blue' },
            ],
          },
          {
            type: 'single',
            title: 'YOLOv11 Heavy Vehicle Detection',
            subtitle: 'AI Detection Model',
            accent: 'purple',
          },
          {
            type: 'single',
            title: 'Time Restriction Validation',
            subtitle: 'Entry Window Check',
            accent: 'blue',
          },
          {
            type: 'single',
            title: 'Restricted Entry Detected',
            subtitle: 'Condition Verified',
            accent: 'cyan',
          },
          {
            type: 'single',
            title: 'ANPR Number Plate Capture',
            subtitle: 'Registration Recognition',
            accent: 'blue',
          },
          {
            type: 'split',
            title: 'Fine Management',
            accent: 'purple',
            branches: [
              { label: 'Automatic Fine Process', accent: 'cyan' },
              { label: 'Manual Fine Entry', accent: 'purple' },
            ],
          },
        ],
      },
      repoUrl: 'https://github.com/Pradhap25',
      sortOrder: 1,
      isFeatured: true,
      isPublished: true,
    },
    {
      id: 'proj-rag-resume',
      title: 'RAG-Based Resume Parser & Intelligent Chatbot',
      slug: 'rag-resume-parser-chatbot',
      domainLabel: 'Generative AI • Semantic Retrieval',
      tagline: 'Semantic resume search and contextual Q&A powered by LLMs, Pinecone vector DB, and Flask.',
      description:
        'Built a RAG-based resume parser chatbot using LLMs, Pinecone vector DB, and Flask, enabling semantic resume search and contextual Q&A with reduced hallucinations.',
      statusLabel: 'Completed',
      techStack: ['LLMs', 'RAG', 'Pinecone Vector DB', 'Flask', 'Python'],
      architectureFlow: [
        'Resume Document Ingestion',
        'Vector Embeddings & Pinecone Index',
        'Semantic Retrieval',
        'Grounded LLM Q&A via Flask API',
      ],
      highlights: [
        'Built a RAG-based resume parser chatbot using LLMs, Pinecone vector DB, and Flask.',
        'Enabled semantic resume search and contextual Q&A with reduced hallucinations.',
      ],
      caseStudy: {
        shortDescription:
          'This project demonstrates practical exploration of Artificial Intelligence, Machine Learning, Large Language Models, Retrieval-Augmented Generation (RAG), and model fine-tuning.',
        problemHeading: 'Understanding Job Requirements and Improving Resume Alignment',
        problemParagraphs: [
          'Job seekers often struggle to understand how well their resumes align with specific job descriptions.',
          'Recruiters expect candidates to possess specific technical skills, qualifications, and competencies. However, candidates may find it difficult to identify missing skills, understand job-specific expectations, and modify their resumes accordingly.',
          'Additionally, preparing for unfamiliar technical requirements without a structured learning roadmap can be time-consuming.',
          'The objective of this project is to develop an AI-powered system that analyzes resumes against job descriptions and provides personalized resume improvement suggestions through an intelligent conversational assistant.',
        ],
        problemChallengesTitle: 'Key Challenges',
        problemChallenges: [
          'Difficulty understanding recruiter expectations.',
          'Identifying missing and underrepresented skills.',
          'Understanding resume and Job Description alignment.',
          'Improving resume content for specific job opportunities.',
          'Identifying relevant technical topics to learn.',
          'Planning preparation timelines effectively.',
        ],
        whatIBuiltHeading: 'An AI-Powered Resume Analysis and Career Assistance System',
        whatIBuiltParagraphs: [
          'I developed a RAG-Based Resume Parser and Intelligent Chatbot to explore and apply AI/ML concepts to a practical career-assistance problem.',
          'The system combines resume parsing, job-description understanding, context-aware AI responses, and personalized learning recommendations.',
          'My development approach focuses on experimenting with pre-trained AI models, exploring fine-tuning techniques, and applying Retrieval-Augmented Generation to improve contextual responses.',
        ],
        implementationGroupsTitle: 'Core Components',
        implementationGroups: [
          {
            title: 'A. Resume Parser',
            items: [
              'Allows candidates to upload their resumes.',
              'Extracts relevant resume information.',
              'Identifies skills, qualifications, and experience.',
              'Organizes extracted information for further analysis.',
            ],
          },
          {
            title: 'B. Job Description Analysis',
            items: [
              'Accepts recruiter-provided Job Descriptions.',
              'Identifies required technical and non-technical skills.',
              'Extracts important qualifications and role expectations.',
              'Prepares job requirements for comparison with resume information.',
            ],
          },
          {
            title: 'C. RAG-Based Processing',
            items: [
              'Uses Retrieval-Augmented Generation for context-aware AI responses.',
              'Retrieves relevant information from available resume and job-related context.',
              'Uses the retrieved context to support relevant response generation.',
              'Explores pre-trained model usage and fine-tuning experimentation.',
            ],
          },
          {
            title: 'D. Intelligent Chatbot',
            items: [
              'Provides conversational interaction with candidates.',
              'Answers questions based on resume and job-description context.',
              'Explains missing or underrepresented skills.',
              'Suggests resume improvement opportunities.',
              'Provides personalized learning recommendations.',
              'Generates structured preparation plans with estimated timelines.',
            ],
          },
        ],
        solutionHeading: 'From Resume Upload to Personalized Career Guidance',
        solutionParagraphs: [
          'The system connects candidate resume information with recruiter-provided job requirements to generate personalized recommendations.',
          'Instead of simply extracting resume information, the solution helps candidates understand their suitability for a target role, identify skill gaps, improve resume content, and plan their preparation.',
        ],
        workflowSteps: [
          {
            step: 'Step 01 – Resume Upload',
            title: 'Resume Upload',
            description:
              'The candidate uploads an existing resume. The system extracts relevant information, including skills, qualifications, and experience.',
          },
          {
            step: 'Step 02 – Job Description Input',
            title: 'Job Description Input',
            description:
              'The candidate provides the target Job Description. The system identifies the required skills, qualifications, and role-specific expectations.',
          },
          {
            step: 'Step 03 – Resume and Job Matching',
            title: 'Resume and Job Matching',
            description:
              'The extracted resume information is compared with the identified job requirements. The system highlights:',
            highlights: [
              'Matching skills.',
              'Missing skills.',
              'Underrepresented skills.',
              'Areas that may require improvement.',
            ],
          },
          {
            step: 'Step 04 – RAG-Based Context Processing',
            title: 'RAG-Based Context Processing',
            description:
              "Relevant resume and job-description information is used as context for AI-assisted response generation. This enables the system to provide responses related to the candidate's actual resume and target job requirements.",
          },
          {
            step: 'Step 05 – Intelligent Chatbot Interaction',
            title: 'Intelligent Chatbot Interaction',
            description: 'Candidates can ask questions such as:',
            highlights: [
              'What skills are missing from my resume?',
              'How well does my resume align with this Job Description?',
              'What changes should I make to my resume?',
              'Which technical skills should I improve?',
              'What should I prepare before applying for this role?',
            ],
            note: 'The chatbot provides context-aware guidance.',
          },
          {
            step: 'Step 06 – Resume Improvement Recommendations',
            title: 'Resume Improvement Recommendations',
            description:
              'The system suggests relevant resume content improvements based on the target Job Description. It helps candidates understand how to present their existing skills and experience more effectively without fabricating experience or qualifications.',
          },
          {
            step: 'Step 07 – Personalized Learning Roadmap',
            title: 'Personalized Learning Roadmap',
            description: 'Based on identified skill gaps, the system provides:',
            highlights: [
              'Recommended learning topics.',
              'Topic-wise preparation steps.',
              'Priority areas.',
              'Estimated number of days required for each topic.',
              'A structured preparation roadmap.',
            ],
            note: 'The preparation timeline is presented as an estimate, not a guaranteed completion time.',
          },
        ],
        expectedBenefitsTitle: 'Expected Benefits',
        expectedBenefits: [
          'Better understanding of recruiter requirements.',
          'Improved resume-to-job alignment.',
          'Clearer identification of skill gaps.',
          'Personalized resume improvement suggestions.',
          'Context-aware conversational career guidance.',
          'Structured learning and preparation plans.',
        ],
        chatbotPreview: {
          title: 'Intelligent Career Assistant',
          description:
            'An AI-powered conversational assistant that helps candidates understand job requirements, improve resume content, identify skill gaps, and build personalized preparation roadmaps using resume and Job Description context.',
          disclaimer:
            'Illustrative Example — Static UI preview demonstrating the interaction concept (not connected to a live AI model).',
          examples: [
            {
              userMessage: 'What skills am I missing for this job?',
              assistantIntro:
                'Based on the provided resume and Job Description, here are some areas you may need to strengthen.',
              assistantPoints: [
                'Required Skill A – Not found in the resume.',
                'Required Skill B – Needs more project evidence.',
                'Required Skill C – Consider adding relevant experience if applicable.',
              ],
            },
            {
              userMessage: 'Create a 15-day preparation roadmap for this role.',
              assistantIntro:
                'Here is an illustrative preparation plan based on the identified skill gaps.',
              assistantPoints: [
                'Days 1–3: Topic 1',
                'Days 4–6: Topic 2',
                'Days 7–10: Topic 3',
                'Days 11–13: Topic 4',
                'Days 14–15: Revision and practice.',
              ],
            },
          ],
        },
        architectureHeading: 'RAG-Based Resume Analysis and Intelligent Chatbot Architecture',
        architectureNodes: [
          {
            type: 'split',
            layerLabel: 'INPUT LAYER',
            title: 'Candidate',
            accent: 'cyan',
            branches: [
              { label: 'Resume Upload', accent: 'cyan' },
              { label: 'Job Description Input', accent: 'blue' },
            ],
          },
          {
            type: 'split',
            layerLabel: 'DOCUMENT PROCESSING LAYER',
            accent: 'blue',
            branches: [
              {
                label: 'Resume Parsing',
                accent: 'cyan',
                subItems: [
                  'Skills Extraction',
                  'Qualification Extraction',
                  'Experience Extraction',
                ],
              },
              {
                label: 'Job Description Processing',
                accent: 'blue',
                subItems: [
                  'Required Skills Extraction',
                  'Qualification Identification',
                  'Role Requirement Extraction',
                ],
              },
            ],
          },
          {
            type: 'single',
            layerLabel: 'COMPARISON LAYER',
            title: 'Resume and Job Requirement Matching',
            accent: 'purple',
            subItems: [
              'Matching Skills',
              'Missing Skills',
              'Underrepresented Skills',
            ],
          },
          {
            type: 'chain',
            layerLabel: 'RAG AND AI PROCESSING LAYER',
            accent: 'blue',
            steps: [
              'Relevant Context Retrieval',
              'RAG-Based Context Processing',
              'AI Model / Fine-Tuning Experimentation',
              'Context-Aware Response Generation',
            ],
          },
          {
            type: 'single',
            layerLabel: 'APPLICATION LAYER',
            title: 'Intelligent Chatbot',
            accent: 'purple',
            subItems: [
              'Resume-Based Questions',
              'Job Description Assistance',
              'Skill Gap Explanations',
              'Resume Improvement Suggestions',
              'Learning Recommendations',
              'Preparation Timeline',
            ],
          },
          {
            type: 'single',
            layerLabel: 'OUTPUT LAYER',
            title: 'Personalized Career Guidance',
            accent: 'cyan',
          },
        ],
      },
      repoUrl: 'https://github.com/Pradhap25',
      sortOrder: 2,
      isFeatured: true,
      isPublished: true,
    },
    {
      id: 'proj-solar-dust',
      title: 'AI-Based Solar Panel Dust Detection and Power Loss Estimation System',
      slug: 'solar-panel-dust-detection',
      domainLabel: 'Deep Learning • Condition Monitoring',
      tagline: 'ResNet-style deep learning vision model for solar panel dust monitoring and maintenance support.',
      description:
        'Designed and implemented a deep learning–based vision system using a ResNet-style architecture to detect dust accumulation on solar panels and support condition monitoring decisions.',
      statusLabel: 'Completed',
      techStack: ['Deep Learning', 'ResNet-style Architecture', 'Computer Vision', 'Python'],
      architectureFlow: [
        'Solar Surface Imagery',
        'ResNet-Style Feature Extraction',
        'Dust Accumulation Classification',
        'Maintenance Decision Support',
      ],
      highlights: [
        'Designed and implemented a deep learning–based vision system using a ResNet-style architecture to detect dust accumulation on solar panels.',
        'Enabled condition monitoring and maintenance decision support by accurately identifying dust-related performance degradation.',
      ],
      caseStudy: {
        shortDescription:
          'A computer vision and deep learning project focused on camera-based dust detection across large-scale solar farms, dust-level assessment, approximate power generation loss estimation, and maintenance notification support.',
        problemHeading: 'Detecting Dust Accumulation and Monitoring Solar Panel Efficiency',
        problemParagraphs: [
          'Large-scale solar farms contain thousands of solar panels spread across extensive areas. These panels are continuously exposed to environmental conditions such as dust, dirt, and airborne particles.',
          'Over time, dust accumulates on solar panel surfaces and reduces the amount of sunlight reaching the photovoltaic cells. This can negatively affect electricity generation and overall panel efficiency.',
          'In large solar farms, manually inspecting every panel is difficult, time-consuming, and inefficient. Furthermore, dust accumulation may not always be easily noticeable, making it challenging to identify which panels require cleaning and when maintenance should be performed.',
          'A monitoring system is needed to automatically detect dust accumulation using cameras, estimate its potential impact on solar power generation, and notify maintenance teams when dust-related performance reduction is identified.',
        ],
        problemChallengesTitle: 'Key Challenges',
        problemChallenges: [
          'Dust accumulation across large solar farm installations.',
          'Difficulty identifying dusty panels through manual inspection.',
          'Continuous monitoring of extensive solar panel areas.',
          'Detecting even small levels of dust accumulation.',
          'Understanding the potential impact of dust on panel efficiency.',
          'Estimating approximate electricity generation loss.',
          'Identifying panels that may require cleaning or maintenance.',
        ],
        dustComparisonLevels: [
          {
            level: 'clean',
            label: 'Clean Solar Panel',
            caption: 'Clear surface for unobstructed sunlight reception',
          },
          {
            level: 'low',
            label: 'Light Dust',
            caption: 'Minor airborne particle layer starting to settle',
          },
          {
            level: 'moderate',
            label: 'Moderate Dust',
            caption: 'Noticeable surface coverage affecting light intake',
          },
          {
            level: 'high',
            label: 'Heavy Dust',
            caption: 'Dense accumulation indicating priority cleaning need',
          },
        ],
        whatIBuiltHeading:
          'An AI-Powered Solar Panel Dust Detection and Efficiency Monitoring System',
        whatIBuiltParagraphs: [
          'I developed an AI-based solar panel monitoring system using computer vision and deep learning techniques to identify dust accumulation on solar panels.',
          'The project focuses on camera-based monitoring, deep learning model experimentation, dust-level identification, and approximate power generation loss estimation.',
          'I explored different deep learning approaches, including CNN-based techniques, YOLO, ResNet, and FaceNet, while experimenting with suitable models for the detection task.',
        ],
        implementationGroupsTitle: 'Core Components',
        implementationGroups: [
          {
            title: 'A. Camera-Based Solar Panel Monitoring',
            items: [
              'Uses camera input to monitor solar panel surfaces.',
              'Supports visual inspection of panels across large-scale solar farms.',
              'Helps identify visible dust accumulation.',
              'Reduces dependency on continuous manual inspection.',
            ],
          },
          {
            title: 'B. Deep Learning-Based Dust Detection',
            items: [
              'Explores CNN-based image analysis techniques.',
              'Experiments with YOLO for visual detection.',
              'Explores ResNet and FaceNet as model experimentation approaches (not claimed as simultaneously deployed in production).',
              'Identifies dust-affected areas on solar panel images.',
            ],
          },
          {
            title: 'C. Dust-Level Assessment',
            items: [
              'Identifies whether visible dust is present.',
              'Represents different levels of dust accumulation.',
              'Highlights affected panel regions.',
              'Supports identification of panels that may need maintenance.',
            ],
          },
          {
            title: 'D. Solar Panel Efficiency Estimation',
            items: [
              'Estimates potential efficiency reduction based on detected dust accumulation.',
              'Illustrates how dust coverage may affect solar power generation.',
              'Provides an approximate view of potential electricity generation loss.',
              'Helps users understand the impact of dust on individual panels and larger solar installations.',
            ],
          },
          {
            title: 'E. Notification and Maintenance Support',
            items: [
              'Notifies users when dust accumulation is detected.',
              'Highlights panels that may require cleaning.',
              'Supports maintenance prioritization based on detected dust levels.',
            ],
          },
        ],
        solutionHeading: 'From Camera-Based Dust Detection to Estimated Power Loss',
        solutionParagraphs: [
          'The proposed system uses camera-based monitoring and deep learning techniques to identify dust accumulation on solar panels.',
          'After detecting dust, the system assesses its severity and estimates how much solar panel efficiency and potential electricity generation may be affected.',
          'This provides solar farm operators with useful information to identify dust-affected panels and prioritize maintenance activities.',
        ],
        workflowSteps: [
          {
            step: 'Step 01 – Solar Panel Monitoring',
            title: 'Solar Panel Monitoring',
            description:
              'Camera-based monitoring captures images of solar panels across large-scale solar farm installations. The captured images are used to inspect the visible condition of the panel surfaces.',
          },
          {
            step: 'Step 02 – Image Processing',
            title: 'Image Processing',
            description:
              'The captured images are passed through the image-processing and deep learning workflow for further examination.',
          },
          {
            step: 'Step 03 – AI-Based Dust Detection',
            title: 'AI-Based Dust Detection',
            description:
              'The deep learning model identifies visible dust accumulation on solar panel surfaces. The system aims to detect even small amounts of visible dust.',
          },
          {
            step: 'Step 04 – Dust-Level Assessment',
            title: 'Dust-Level Assessment',
            description:
              'The detected dust is assessed to understand its approximate severity across illustrative visual categories:',
            highlights: [
              'Clean – No significant visible dust.',
              'Low Dust – Small amount of dust detected.',
              'Moderate Dust – Noticeable dust accumulation.',
              'High Dust – Significant dust accumulation.',
            ],
            note: 'Categories are illustrative visual classifications used to convey dust severity.',
          },
          {
            step: 'Step 05 – Efficiency Impact Estimation',
            title: 'Efficiency Impact Estimation',
            description:
              'Based on the detected dust level, the system estimates the potential reduction in solar panel efficiency. If a small region of a large solar installation is affected by dust, the system helps identify that region and illustrate its possible contribution to overall generation loss.',
          },
          {
            step: 'Step 06 – Approximate Electricity Loss Estimation',
            title: 'Approximate Electricity Loss Estimation',
            description:
              'The system presents an estimated view of the electricity that may not be generated due to dust-related efficiency reduction:',
            highlights: [
              'Estimated efficiency reduction.',
              'Estimated power generation impact.',
              'Approximate electricity loss.',
              'Dust-affected panel area.',
            ],
            note: 'All outputs are approximate estimates only. Actual power generation loss depends on panel specifications, irradiance, temperature, shading, and other operating conditions.',
          },
          {
            step: 'Step 07 – Notification and Maintenance',
            title: 'Notification and Maintenance',
            description:
              'When dust accumulation is identified, the system notifies the user or maintenance team to help identify affected panels and plan cleaning activities more efficiently.',
          },
        ],
        expectedBenefitsTitle: 'Expected Benefits',
        expectedBenefits: [
          'Automated visual monitoring of solar panels.',
          'Early identification of visible dust accumulation.',
          'Better awareness of dust-related efficiency reduction.',
          'Approximate estimation of potential electricity generation loss.',
          'Identification of panels that may require cleaning.',
          'Improved maintenance planning for large-scale solar farms.',
        ],
        solarMonitoringPreview: {
          title: 'AI Solar Panel Monitoring',
          disclaimer:
            'Illustrative Concept Preview — Sample visual representation demonstrating camera-based solar monitoring and approximate loss estimation (not a live camera feed or real-world sensor telemetry).',
          farmOverviewTitle: '1. Solar Farm Overview',
          farmOverviewCaption: 'Camera-based visual inspection across solar farm panel arrays',
          dustDetectionTitle: '2. Dust Detection Preview',
          dustDetectionCaption:
            'Illustrative panel surface view highlighting detected dust-affected region',
          severityTitle: '3. Illustrative Dust Severity Categories',
          severityLevels: ['Clean', 'Low', 'Moderate', 'High'],
          efficiencyTitle: '4. Efficiency Impact (Estimated)',
          efficiencyMetrics: [
            { label: 'Estimated Efficiency Reduction', value: 'Illustrative Estimate' },
            { label: 'Potential Power Generation Loss', value: 'Approximate View Only' },
          ],
          efficiencyNote:
            'Values are strictly conceptual estimates; actual generation depends on panel specs, irradiance, temperature, and shading.',
          notificationTitle: '5. Maintenance Notification (Sample)',
          notificationMessage:
            'Dust accumulation flagged on inspected panel region — candidate for cleaning prioritization.',
        },
        architectureHeading: 'Deep Learning-Based Solar Panel Dust Detection Architecture',
        architectureNodes: [
          {
            type: 'chain',
            layerLabel: 'CAMERA MONITORING LAYER',
            accent: 'cyan',
            steps: [
              'Solar Farm',
              'Camera-Based Solar Panel Monitoring',
              'Captured Solar Panel Images',
            ],
          },
          {
            type: 'chain',
            layerLabel: 'IMAGE PROCESSING LAYER',
            accent: 'blue',
            steps: [
              'Image Input',
              'Image Preprocessing',
              'Processed Solar Panel Images',
            ],
          },
          {
            type: 'single',
            layerLabel: 'DEEP LEARNING LAYER',
            title: 'Deep Learning Model Experimentation',
            subtitle: 'Exploratory Approaches Evaluated for Dust Detection',
            accent: 'purple',
            subItems: [
              'CNN-Based Approach',
              'YOLO-Based Detection',
              'ResNet Experimentation',
              'FaceNet Experimentation',
            ],
          },
          {
            type: 'chain',
            layerLabel: 'DUST DETECTION LAYER',
            accent: 'cyan',
            steps: [
              'Solar Panel Dust Detection',
              'Dust-Affected Region Identification',
              'Dust-Level Assessment',
            ],
          },
          {
            type: 'chain',
            layerLabel: 'EFFICIENCY ESTIMATION LAYER',
            accent: 'blue',
            steps: [
              'Solar Panel Efficiency Impact Estimation',
              'Potential Efficiency Reduction',
              'Approximate Power Generation Loss Estimation',
            ],
          },
          {
            type: 'single',
            layerLabel: 'MONITORING AND NOTIFICATION LAYER',
            title: 'Solar Panel Monitoring Output',
            accent: 'purple',
            subItems: [
              'Dust Detection Status',
              'Dust Severity',
              'Estimated Efficiency Impact',
              'Approximate Electricity Loss',
              'Maintenance Notification',
            ],
          },
        ],
      },
      repoUrl: 'https://github.com/Pradhap25',
      sortOrder: 3,
      isFeatured: true,
      isPublished: true,
    },
  ],

  achievements: [
    {
      id: 'ach-silambam-national',
      title: 'National Gold Medalist – Silambam',
      awardLabel: 'Gold Medal',
      issuer: 'State & National-Level Competitions',
      category: 'Sports / Athletics',
      badgeType: 'medal',
      description:
        'Won Gold Medal at the National Level, representing at state and national-level competitions.',
      sortOrder: 1,
      isFeatured: true,
      isPublished: true,
    },
    {
      id: 'ach-uyir-hackathon',
      title: 'National Level Uyir Road Safety Hackathon – Best Idea Award',
      awardLabel: 'Best Idea Award',
      issuer: 'National Level Uyir Road Safety Hackathon',
      achievedAt: 'February 2025',
      category: 'Hackathon',
      badgeType: 'award',
      description:
        'Received Best Idea Award in the National Level Uyir Road Safety Hackathon with a prize of ₹10,000.',
      sortOrder: 2,
      isFeatured: true,
      isPublished: true,
    },
    {
      id: 'ach-techgium-8',
      title: 'TECHGIUM – 8th Edition (Finalist)',
      awardLabel: 'Finalist',
      issuer: 'TECHGIUM – 8th Edition',
      category: 'National Engineering Competition',
      badgeType: 'trophy',
      description:
        'Finalist in Techgium 8th Edition, qualifying for the final round among 39,000+ participants from 560+ engineering institutes across India.',
      sortOrder: 3,
      isFeatured: true,
      isPublished: true,
    },
    {
      id: 'ach-technical-team-head',
      title: 'Technical Team Head – Dhronar Silambam Academy',
      awardLabel: 'Technical Leadership',
      issuer: 'Dhronar Silambam Academy',
      category: 'Technical Leadership',
      badgeType: 'leadership',
      description:
        'Technical leadership recognition as Technical Team Head at Dhronar Silambam Academy.',
      sortOrder: 4,
      isFeatured: false,
      isPublished: true,
    },
    {
      id: 'ach-project-team-leader',
      title: 'Project Team Leader – College Projects',
      awardLabel: 'Leadership Experience',
      issuer: 'College Projects',
      category: 'Project Leadership',
      badgeType: 'leadership',
      description:
        'Led and coordinated teams while working on college-level projects, contributing to team collaboration, task coordination, and project execution.',
      sortOrder: 5,
      isFeatured: false,
      isPublished: true,
    },
  ],

  certifications: [
    {
      id: 'cert-ibm-ml',
      title: 'Machine Learning',
      issuer: 'IBM',
      skillsCovered: ['Machine Learning'],
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'cert-gl-sql',
      title: 'SQL',
      issuer: 'Great Learning',
      skillsCovered: ['SQL'],
      sortOrder: 2,
      isPublished: true,
    },
  ],

  research: [
    {
      id: 'res-ieee-yolov11-2025',
      title: 'YOLOv11-Powered Real-Time Automatic Fine System for Heavy Vehicle Violations in Protected Urban Zones',
      domain: 'Computer Vision & Intelligent Traffic Systems',
      authors: 'M Lalpradhap',
      venue: 'IEEE International Conference',
      publishedDate: '21 Aug 2025',
      status: 'Conference',
      abstract:
        'Designed an AI-powered real-time violation detection system using YOLOv11 and ANPR, enabling automated fine generation, route optimization, live analytics, and intelligent routing.',
      highlights: [
        'Designed an AI-powered real-time violation detection system using YOLOv11 and ANPR, enabling automated fine generation and route optimization.',
        'Enhanced urban traffic enforcement through live analytics and intelligent routing, reducing congestion and manual intervention.',
      ],
      techTags: ['YOLOv11', 'ANPR', 'Live Analytics', 'Intelligent Routing'],
      sortOrder: 1,
      isPublished: true,
    },
  ],

  leadership: [
    {
      id: 'lead-kmva',
      role: 'Head of the Technical Team',
      organization: 'KMVA Sports Academy',
      category: 'Leadership',
      description: 'Head of the Technical Team, KMVA Sports Academy.',
      sortOrder: 1,
      isPublished: true,
    },
    {
      id: 'lead-college-projects',
      role: 'Team Leader',
      organization: 'College Projects',
      category: 'Leadership',
      description: 'Team Leader across college engineering projects.',
      sortOrder: 2,
      isPublished: true,
    },
    {
      id: 'lead-silambam-rep',
      role: 'State & National-Level Silambam Competitor',
      organization: 'Silambam (National Gold Medalist)',
      category: 'Extracurricular',
      description: 'Represented at state and national-level competitions.',
      sortOrder: 3,
      isPublished: true,
    },
  ],

  softSkills: [
    'Teamwork',
    'Time Management',
    'Communication',
    'Leadership',
    'Adaptability',
  ],
};
