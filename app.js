// Language Management
let currentLang = 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('ds-lang', lang);
    
    // Update button states
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('lang-' + lang).classList.add('active');
    
    // Update content
    renderAll();
}

const translations = {
    tr: {
        prevModule: "← Önceki Modül",
        nextModule: "Sonraki Modül →",
        completed: "tamamlandı",
        reset: "🗑 Sıfırla",
        skills: "🏆 Yetkinlikler",
        moduleProject: "💡 Modül Projesi",
        projectCompleted: "✅ Proje Tamamlandı!",
        completeProject: "⬜ Projeyi Tamamladım",
        training: "📚 Eğitim",
        quiz: "📝 Bölüm Sonu Değerlendirmesi",
        quizCompleted: "Tüm görevleri tamamladığınız için quiz'e erişebilirsiniz!",
        submit: "Gönder",
        score: "Puanınız",
        correct: "Doğru",
        cancel: "İptal",
        close: "Kapat"
    },
    en: {
        prevModule: "← Previous Module",
        nextModule: "Next Module →",
        completed: "completed",
        reset: "🗑 Reset",
        skills: "🏆 Skills",
        moduleProject: "💡 Module Project",
        projectCompleted: "✅ Project Completed!",
        completeProject: "⬜ Mark as Completed",
        training: "📚 Training",
        quiz: "📝 Section Evaluation",
        quizCompleted: "You can access the quiz after completing all tasks!",
        submit: "Submit",
        score: "Your Score",
        correct: "Correct",
        cancel: "Cancel",
        close: "Close"
    }
};

// Eğitim içerik linklerinin mapping'i
const TRAINING_LINKS = {
    1: { // Module 1
        1: [ // Week 1
            'Module 1/ide-choice.html',
            'Module 1/virtual-environment.html',
            'Module 1/pip-dependency.html',
            'Module 1/requirements.html',
            'Module 1/project-folder-structure.html'
        ],
        2: [ // Week 2
            'Module 1/list-operations.html',
            'Module 1/dictionary-set.html',
            'Module 1/tuple-immutability.html',
            'Module 1/conditionals.html',
            'Module 1/loops.html'
        ],
        3: [ // Week 3 - Functions & Programming
            'Module 1/functions.html',
            'Module 1/lambda-mapfilter.html',
            'Module 1/comprehensions.html',
            'Module 1/generators.html'
        ],
        4: [ // Week 4 - NumPy & Pandas
            'Module 1/numpy-arrays.html',
            'Module 1/numpy-operations.html',
            'Module 1/pandas-basics.html',
            'Module 1/pandas-operations.html',
            'Module 1/pandas-advanced.html',
            'Module 1/numpy-pandas-project.html',
            'Module 1/interactive-playground.html'
        ]
    }
};

// Quiz Verileri
const QUIZZES = {
    1: { // Module 1
        1: { // Week 1
            en: [
                {
                    question: "What is PyCharm used for?",
                    options: [
                        "Only for web design",
                        "IDE for Python programming and data science",
                        "For video editing",
                        "For music production"
                    ],
                    correct: 1
                },
                {
                    question: "What problem does Virtual Environment solve?",
                    options: [
                        "Increases internet speed",
                        "Prevents package version conflicts between different projects",
                        "Makes the computer faster",
                        "Nothing else"
                    ],
                    correct: 1
                },
                {
                    question: "What is the purpose of requirements.txt file?",
                    options: [
                        "To write project description",
                        "To define project file structure",
                        "To list project dependencies (packages)",
                        "To manage user accounts"
                    ],
                    correct: 2
                },
                {
                    question: "What does pip command manage?",
                    options: [
                        "Database operations",
                        "Installing and managing Python packages",
                        "File system operations",
                        "Network configuration"
                    ],
                    correct: 1
                },
                {
                    question: "Why is project folder structure important?",
                    options: [
                        "Takes up less space on server",
                        "Doubles the working speed",
                        "Makes code organized and maintenance easier",
                        "Protects from malware"
                    ],
                    correct: 2
                },
                {
                    question: "Which method adds an element to a List?",
                    options: [
                        "add()",
                        "insert()",
                        "append()",
                        "push()"
                    ],
                    correct: 2
                },
                {
                    question: "What is the key characteristic in a Dictionary?",
                    options: [
                        "Used for text processing",
                        "Each key must be unique and provides access to value",
                        "Must be sorted by default",
                        "Can only contain numbers"
                    ],
                    correct: 1
                },
                {
                    question: "What is the main difference between Tuple and List?",
                    options: [
                        "Tuple is faster",
                        "Tuple is immutable (unchangeable), List is mutable",
                        "Tuple only contains numbers",
                        "List has better performance"
                    ],
                    correct: 1
                },
                {
                    question: "What are the characteristics of Set data structure?",
                    options: [
                        "Ordered and can have duplicate elements",
                        "Unordered and no duplicate elements",
                        "Can access each element by index",
                        "Can only contain strings"
                    ],
                    correct: 1
                },
                {
                    question: "How do you write multiple conditions in if-elif-else?",
                    options: [
                        "if x > 5 & y < 10",
                        "if x > 5 and y < 10",
                        "if x > 5 && y < 10",
                        "if x > 5 ; y < 10"
                    ],
                    correct: 1
                },
                {
                    question: "How many times does a for loop with range(5) execute?",
                    options: [
                        "6 times (0-5 inclusive)",
                        "5 times (0-4)",
                        "4 times (1-4)",
                        "Undefined"
                    ],
                    correct: 1
                },
                {
                    question: "Where are break and continue used?",
                    options: [
                        "Only in for loop",
                        "To control loops",
                        "In functions",
                        "In class definition"
                    ],
                    correct: 1
                },
                {
                    question: "What does Lambda function allow you to write concisely?",
                    options: [
                        "Loops",
                        "Anonymous functions in one line",
                        "Conditional blocks",
                        "Import statements"
                    ],
                    correct: 1
                },
                {
                    question: "What does map() function do?",
                    options: [
                        "Filters elements matching condition",
                        "Applies function to all elements",
                        "Sorts the list",
                        "Finds the largest element"
                    ],
                    correct: 1
                },
                {
                    question: "What does filter() function do?",
                    options: [
                        "Applies function to all elements",
                        "Selects elements matching condition",
                        "Reverses the list",
                        "Finds unique elements"
                    ],
                    correct: 1
                },
                {
                    question: "What is the result of [x*2 for x in range(5)]?",
                    options: [
                        "[0, 2, 4, 6, 8, 10]",
                        "[0, 2, 4, 6, 8]",
                        "[1, 2, 3, 4, 5]",
                        "[2, 4, 6, 8, 10]"
                    ],
                    correct: 1
                },
                {
                    question: "What does a Generator function do with yield?",
                    options: [
                        "Raises an error",
                        "Returns value and maintains state",
                        "Terminates the function",
                        "Compresses data"
                    ],
                    correct: 1
                },
                {
                    question: "What is the advantage of using NumPy array over list?",
                    options: [
                        "Looks better",
                        "Faster and optimal memory usage",
                        "Easier to write",
                        "Automatically sorted"
                    ],
                    correct: 1
                },
                {
                    question: "What is the primary purpose of Pandas DataFrame?",
                    options: [
                        "For visual design",
                        "Structured data manipulation and analysis",
                        "Web scraping",
                        "Machine learning algorithms"
                    ],
                    correct: 1
                },
                {
                    question: "What does groupby() function do?",
                    options: [
                        "Sorts data alphabetically",
                        "Groups data by specific column and performs calculations",
                        "Opens CSV file",
                        "Creates visualization"
                    ],
                    correct: 1
                }
            ]
        }
    }
};

const MODULES = [
    {
        id: 1,
        emoji: "🐍",
        title: "Python Programming for Data Science",
        duration: "4 Weeks",
        level: "Beginner → Intermediate",
        weeks: [
            { 
                num: 1, 
                title: "Environment Setup", 
                tasks: ["IDE Selection and Installation", "Creating Virtual Environment (venv)", "pip and dependency management", "Using requirements.txt", "Creating project folder structure"]
            },
            { 
                num: 2, 
                title: "Data Structures", 
                tasks: ["List operations and methods", "Dictionary and set usage", "Tuple and immutability concept", "Conditional statements (if/elif/else)", "Loops (for, while, break, continue)"]
            },
            { 
                num: 3, 
                title: "Functions & Programming", 
                tasks: ["Function definition and parameters", "Lambda functions", "Using map(), filter(), reduce()", "List / Dict / Set Comprehensions", "Generators and iterator concept"]
            },
            { 
                num: 4, 
                title: "NumPy & Pandas", 
                tasks: ["NumPy array creation and operations", "Array slicing and indexing", "Pandas DataFrame read/write", "Basic data cleaning operations", "Using groupby, merge, pivot_table", "Mini project: E-commerce data analysis"]
            },
        ],
        skills: ["NumPy and Pandas Usage", "Data Structures and Functions", "Functional Programming", "Data Processing with Python", "Coding Practices for Data Science"],
        project: { 
            icon: "🛍️", 
            title: "E-commerce Data Analysis", 
            desc: "Load an e-commerce dataset with Pandas; analyze product-based sales, category-based revenue, and monthly trends, then visualize the results."
        }
    },
    {
        id: 2,
        emoji: "📊",
        title: "CRM Analytics",
        duration: "3 Weeks",
        level: "Intermediate",
        weeks: [
            { 
                num: 5, 
                title: "CRM Basics & KPI", 
                tasks: ["What is CRM and business value", "Customer-based KPIs (Retention, Churn Rate)", "Cohort analysis theory", "Creating cohort tables with Python", "Cohort visualization with heatmap"]
            },
            { 
                num: 6, 
                title: "RFM Segmentation", 
                tasks: ["Recency, Frequency, Monetary definitions", "RFM score calculation", "Creating customer segments", "CLTV calculation formula", "Segment-based action recommendations"]
            },
            { 
                num: 7, 
                title: "CLTV Prediction & Pipeline", 
                tasks: ["Building BG/NBD model", "Monetary prediction with Gamma-Gamma model", "Using lifetimes library", "6-month CLTV prediction", "Functionalization: end-to-end CRM pipeline"]
            },
        ],
        skills: ["CRM Analytics Fundamentals", "Performance Metrics and Cohort Analysis", "Segmentation with RFM", "CLTV Calculation & Prediction", "Functionalization with Python", "Customer Strategies"],
        project: { 
            icon: "🏪", 
            title: "Online Retail CLTV Project", 
            desc: "Segment customers with RFM using UCI Online Retail dataset, make 6-month CLTV predictions with BG/NBD model, and create segment-based action recommendations."
        }
    },
    {
        id: 3,
        emoji: "📏",
        title: "Measurement Problems",
        duration: "3 Weeks",
        level: "Intermediate",
        weeks: [
            { 
                num: 8, 
                title: "Scoring & Ranking", 
                tasks: ["Product scoring methods", "Wilson Lower Bound score", "Bayesian average calculation", "Weighted rating systems", "Review & product ranking algorithms"]
            },
            { 
                num: 9, 
                title: "A/B Testing", 
                tasks: ["A/B test design and hypothesis formulation", "Parametric tests (t-test, z-test)", "Non-parametric tests (Mann-Whitney U)", "p-value interpretation", "A/B test analysis report preparation"]
            },
            { 
                num: 10, 
                title: "Statistical Tools", 
                tasks: ["Correlation analysis (Pearson, Spearman)", "Confidence interval calculation", "Variable transformations (log, Box-Cox)", "Measurement levels (nominal, ordinal, interval)", "Creating statistical analysis notebook"]
            },
        ],
        skills: ["Product Scoring Methods", "Review & Product Ranking Algorithms", "Decision Making with A/B Testing", "Bayesian Average & Weighted Rating", "Correlation and Relationship Analysis", "Hypothesis Testing & Confidence Intervals"],
        project: { 
            icon: "🧪", 
            title: "E-commerce A/B Test", 
            desc: "Analyze the conversion rate difference between two different interface designs of a website using A/B testing; report statistical significance."
        }
    },
    {
        id: 4,
        emoji: "🎯",
        title: "Recommendation Systems",
        duration: "2 Weeks",
        level: "Intermediate → Advanced",
        weeks: [
            { 
                num: 11, 
                title: "Content-Based & Association", 
                tasks: ["Apriori algorithm theory", "Association rules with mlxtend", "TF-IDF vector representation", "Cosine Similarity calculation", "Developing content-based recommender"]
            },
            { 
                num: 12, 
                title: "Collaborative & Matrix Factorization", 
                tasks: ["User-based collaborative filtering", "Item-based collaborative filtering", "SVD (Singular Value Decomposition)", "Model-based approaches", "Developing hybrid recommender system"]
            },
        ],
        skills: ["Recommendation System Development with Python", "Matrix Factorization Techniques", "User and Item-Based Collaborative Filtering", "Content-Based Filtering (TF-IDF, Cosine Similarity)", "Association Rules and Apriori Algorithm"],
        project: { 
            icon: "🎬", 
            title: "Movie Recommendation System", 
            desc: "Develop a hybrid recommendation system using both content-based and collaborative filtering with the MovieLens dataset."
        }
    },
    {
        id: 5,
        emoji: "🔧",
        title: "Feature Engineering",
        duration: "3 Weeks",
        level: "Intermediate → Advanced",
        weeks: [
            { 
                num: 13, 
                title: "Outliers & Missing Values", 
                tasks: ["Outlier detection with IQR method", "LOF (Local Outlier Factor) implementation", "Outlier suppression (capping)", "Missing value analysis and visualization", "Using SimpleImputer, KNNImputer"]
            },
            { 
                num: 14, 
                title: "Encoding & Scaling", 
                tasks: ["Label Encoding implementation", "One-Hot Encoding (get_dummies)", "Rare Encoding (rare categories)", "Using StandardScaler", "Differences between RobustScaler and MinMaxScaler"]
            },
            { 
                num: 15, 
                title: "Feature Generation & Pipeline", 
                tasks: ["Feature extraction from date variables", "Text-based feature generation with Regex", "Creating interaction features", "Strategies for deriving new variables", "Writing data preprocessing pipeline function"]
            },
        ],
        skills: ["Generating Date, Text and Interaction Features", "Functionalizing Data Preprocessing Process", "Variable Scaling and Transformation", "Text-Based Feature Extraction with Regex", "Encoding Methods", "Missing Value Analysis", "Outlier Analysis"],
        project: { 
            icon: "🚢", 
            title: "Titanic Feature Engineering", 
            desc: "Perform comprehensive feature engineering on the Titanic dataset by deriving new features from variables like cabin, name, and age, and create a pre-modeling pipeline."
        }
    },
    {
        id: 6,
        emoji: "🤖",
        title: "Machine Learning",
        duration: "5 Weeks",
        level: "Intermediate → Advanced",
        weeks: [
            { 
                num: 16, 
                title: "ML Fundamentals & Regression", 
                tasks: ["Understanding CRISP-DM process", "Train/test/validation split", "Linear regression implementation", "Regularization (Ridge, Lasso)", "Regression metrics (MAE, MSE, R²)"]
            },
            { 
                num: 17, 
                title: "Classification", 
                tasks: ["Logistic regression implementation", "Decision trees (CART)", "Confusion matrix and interpretation", "ROC-AUC, F1, Precision, Recall", "Cross-validation implementation"]
            },
            { 
                num: 18, 
                title: "Advanced Tree Methods", 
                tasks: ["Random Forest implementation", "GBM (Gradient Boosting Machine)", "XGBoost hyperparameters", "LightGBM speed and accuracy advantages", "Categorical data processing with CatBoost", "Model comparison table"]
            },
            { 
                num: 19, 
                title: "Optimization & Ensemble", 
                tasks: ["Hyperparameter search with GridSearchCV", "Using RandomizedSearchCV", "Voting Classifier (hard/soft)", "Differences between Bagging and Boosting", "Building Stacking model"]
            },
            { 
                num: 20, 
                title: "Unsupervised Learning & Pipeline", 
                tasks: ["K-Means clustering implementation", "Hierarchical clustering (Dendrogram)", "Dimensionality reduction with PCA", "Creating sklearn Pipeline", "Completing end-to-end ML project"]
            },
        ],
        skills: ["ML Fundamental Concepts", "Linear and Logistic Regression", "Decision Trees (CART)", "RF, XGBoost, LightGBM, CatBoost", "Model Evaluation", "Hyperparameter Optimization", "Ensemble & Stacking", "Unsupervised Learning", "End-to-End ML Pipeline"],
        project: { 
            icon: "📱", 
            title: "Telco Churn Prediction", 
            desc: "Develop a production-ready churn prediction pipeline by applying feature engineering, model selection, and hyperparameter tuning on a telecom customer churn dataset."
        }
    },
    {
        id: 7,
        emoji: "🗄️",
        title: "MS SQL Querying",
        duration: "4 Weeks",
        level: "Beginner → Intermediate",
        weeks: [
            { 
                num: 21, 
                title: "SQL Fundamentals", 
                tasks: ["MS SQL Server installation", "Using SELECT, FROM, WHERE", "ORDER BY and TOP/LIMIT", "Data types (INT, VARCHAR, DATE…)", "Basic querying exercises"]
            },
            { 
                num: 22, 
                title: "Grouping & Table Management", 
                tasks: ["GROUP BY and HAVING", "COUNT, SUM, AVG, MIN, MAX", "CREATE TABLE and ALTER TABLE", "INSERT, UPDATE, DELETE operations", "Writing summary report queries"]
            },
            { 
                num: 23, 
                title: "JOIN Operations", 
                tasks: ["Using INNER JOIN", "LEFT JOIN and RIGHT JOIN", "FULL OUTER JOIN", "Multi-table joining", "Multi-table analysis queries"]
            },
            { 
                num: 24, 
                title: "Advanced SQL", 
                tasks: ["Using Subquery (subqueries)", "CTE (WITH AS) structure", "ROW_NUMBER, RANK, DENSE_RANK", "Window functions (OVER PARTITION BY)", "Comprehensive sales analysis report"]
            },
        ],
        skills: ["SQL Language Fundamentals", "Data Filtering and Sorting", "Working with Different Data Types", "Table Creation and Management", "Relational Analysis with JOIN", "Grouping and Reporting", "Subqueries", "Customer and Sales Analysis"],
        project: { 
            icon: "📈", 
            title: "AdventureWorks Sales Analysis", 
            desc: "Perform region-based sales performance, customer segmentation, and product profitability analysis on Microsoft's sample database."
        }
    },
    {
        id: 8,
        emoji: "💼",
        title: "Standing Out in Job Applications",
        duration: "2 Weeks",
        level: "All Levels",
        weeks: [
            { 
                num: 25, 
                title: "Personal Brand & Profile", 
                tasks: ["Defining personal brand strategy", "Preparing ATS-compliant resume", "Writing job-specific cover letter", "Bringing LinkedIn profile to 100%", "Organizing GitHub portfolio projects", "Creating README.md template"]
            },
            { 
                num: 26, 
                title: "Interview & Networking", 
                tasks: ["Storytelling with STAR technique", "Frequently asked data science interview questions", "Preparation for video applications", "Body language and presentation practices", "LinkedIn networking strategy", "Tactics to access hidden job opportunities"]
            },
        ],
        skills: ["Personal Brand Creation", "Resume and Cover Letter Techniques", "LinkedIn Optimization", "GitHub and Portfolio Usage", "Self-Expression in Video Applications", "STAR Technique", "Networking Strategy"],
        project: { 
            icon: "🌟", 
            title: "Career Package", 
            desc: "Prepare a professional resume, optimized LinkedIn profile, portfolio page showcasing 3 GitHub projects, and STAR stories for 5 different questions."
        }
    },
    {
        id: 9,
        emoji: "✨",
        title: "GenAI: Generative AI",
        duration: "2 Weeks",
        level: "Intermediate → Advanced",
        weeks: [
            { 
                num: 27, 
                title: "GenAI Fundamentals & Text", 
                tasks: ["GAN architecture and working principle", "Transformer and attention mechanism", "LLM tokenization and inference", "Diffusion models (DDPM, DDIM)", "Prompt engineering techniques", "Code generation and optimization"]
            },
            { 
                num: 28, 
                title: "Visual/Audio & Application", 
                tasks: ["Using DALL-E and Stable Diffusion API", "Image editing prompts", "Audio generation (TTS, Whisper)", "VS Code + Git + Streamlit setup", "Developing GenAI application with Streamlit", "AI Content Generator project"]
            },
        ],
        skills: ["GAN, Transformer, LLM, Diffusion Principles", "LLM Internal Dynamics", "Text Generation and Prompt Engineering", "Image Generation and Editing", "Audio Generation and Transformation", "Code Generation", "GenAI Development Environment", "Streamlit Applications"],
        project: { 
            icon: "🎨", 
            title: "AI Content Generator", 
            desc: "Develop a multi-purpose GenAI application with text summarization, image generation, and code writing features using Streamlit."
        }
    },
    {
        id: 10,
        emoji: "🦾",
        title: "Automation with AI Agents",
        duration: "2 Weeks",
        level: "Advanced",
        weeks: [
            { 
                num: 29, 
                title: "AI Agent Architecture", 
                tasks: ["AI Agent concept and components", "Memory management (short/long term memory)", "Tool use and function calling", "Prompt design and chain-of-thought", "OpenAI / LangChain API integration", "Developing agent prototype"]
            },
            { 
                num: 30, 
                title: "n8n & Real-World Scenarios", 
                tasks: ["n8n installation and interface familiarization", "Data flow management with Webhook", "LLM-enabled nodes", "Email/Slack integration", "Real business scenario: customer support agent", "End-to-end AI automation project"]
            },
        ],
        skills: ["AI Agent Logic", "AI Automation Principles", "No-Code Smart Workflow", "API and LLM Integrations", "Real-World Scenario AI Agent Development", "Webhook and Data Flow", "AI-Based Business Processes"],
        project: { 
            icon: "🤖", 
            title: "Intelligent Customer Support Agent", 
            desc: "Create an AI agent on n8n that classifies customer requests received via email and webhook, generates responses with LLM, and automatically logs to CRM."
        }
    }
];

let currentIdx = 0;

// Initialize user session - reset state if no active session
if (!sessionStorage.getItem('dsUserSession')) {
    localStorage.removeItem('dsLPState');
    sessionStorage.setItem('dsUserSession', 'true');
}

let state = JSON.parse(localStorage.getItem('dsLPState') || '{}');

function saveState() {
    localStorage.setItem('dsLPState', JSON.stringify(state));
}

function taskKey(modId, weekNum, taskIdx) {
    return `m${modId}_w${weekNum}_t${taskIdx}`;
}

function skillKey(modId, skillIdx) {
    return `m${modId}_s${skillIdx}`;
}

function projectKey(modId) {
    return `m${modId}_proj`;
}

function getModuleProgress(mod) {
    let total = 0, done = 0;
    mod.weeks.forEach(w => {
        const taskList = w.tasks;
        taskList.forEach((t, ti) => {
            total++;
            if (state[taskKey(mod.id, w.num, ti)]) done++;
        });
    });
    if (state[projectKey(mod.id)]) { total++; done++; }
    return { total, done };
}

function getGlobalProgress() {
    let total = 0, done = 0;
    MODULES.forEach(mod => {
        const p = getModuleProgress(mod);
        total += p.total; done += p.done;
    });
    return { total, done };
}

function renderDots() {
    const row = document.getElementById('dotsRow');
    row.innerHTML = '';
    MODULES.forEach((mod, i) => {
        const p = getModuleProgress(mod);
        const div = document.createElement('div');
        div.className = 'dot' + (i === currentIdx ? ' active' : '') + (p.done === p.total && p.total > 0 ? ' done' : '');
        div.title = `Module ${mod.id}: ${mod.title}`;
        div.innerHTML = `<span style="font-size: 1.8rem;">${mod.emoji}</span><span style="text-align: center; line-height: 1.2; font-size: 0.7rem;">${mod.title}</span>`;
        div.onclick = () => { currentIdx = i; renderAll(); };
        row.appendChild(div);
    });
}

function renderCard() {
    const mod = MODULES[currentIdx];
    const { done, total } = getModuleProgress(mod);
    const pct = total ? Math.round(done / total * 100) : 0;
    const t = translations[currentLang];
    
    // Check if all tasks AND project are completed
    const pk = projectKey(mod.id);
    const allTasksDone = done === total && total > 0;
    const projectDone = state[pk];
    const isModuleComplete = allTasksDone && projectDone;
    
    // Weekly completion check for Week 1 (Ortam Kurulumu)
    let isWeek1Complete = false;
    if (mod.id === 1) {
        const week1 = mod.weeks.find(w => w.num === 1);
        if (week1) {
            const week1Tasks = week1.tasks;
            const week1Done = week1Tasks.filter((_, ti) => state[taskKey(mod.id, 1, ti)]).length;
            isWeek1Complete = week1Done === week1Tasks.length && week1Tasks.length > 0;
        }
    }

    let html = `
<div class="card-header">
  <div class="module-badge">${mod.emoji} Module ${mod.id} / 10</div>
  <div class="module-title">${mod.title}</div>
  <div class="module-meta">
    <span>📶 ${mod.level}</span>
    <span>✅ ${done} / ${total} ${t.completed}</span>
  </div>
  <div class="header-progress">
    <div class="header-bar"><div class="header-fill" id="headerFill" style="width:${pct}%"></div></div>
    <div class="header-pct">${pct}%</div>
  </div>
</div>
<div class="sections">
`;

    // Tasks
    html += `<div>`;
    html += `<div class="section-label">📋 Tasks</div>`;
    mod.weeks.forEach(week => {
        const taskList = week.tasks;
        const wDone = taskList.filter((_, ti) => state[taskKey(mod.id, week.num, ti)]).length;
        const wTotal = taskList.length;
        html += `
  <div class="week-block" id="wb_${mod.id}_${week.num}">
    <div class="week-header" onclick="toggleWeek('${mod.id}','${week.num}')">
      <div class="week-title">
        ${week.title}
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <span class="week-count">${wDone}/${wTotal}</span>
        <span class="chevron">▼</span>
      </div>
    </div>
    <div class="week-tasks" id="wt_${mod.id}_${week.num}">
`;
        taskList.forEach((task, ti) => {
            const k = taskKey(mod.id, week.num, ti);
            const checked = state[k] ? ' checked' : '';
            
            // Eğitim linki var mı kontrol et
            let trainingLink = '';
            let trainingUrl = '';
            const moduleKey = String(mod.id);
            const weekKey = String(week.num);
            const taskLinks = TRAINING_LINKS?.[moduleKey]?.[weekKey];
            
            if (taskLinks && taskLinks[ti]) {
                trainingUrl = taskLinks[ti];
                trainingLink = ` <a href="${trainingUrl}" class="training-link" onclick="event.stopPropagation()" target="_blank">📚 Notes</a>`;
            }
            
            // Eğer eğitim linki varsa task-text'e onclick ekle
            const taskClickHandler = trainingUrl ? `onclick="event.stopPropagation(); window.open('${trainingUrl}', '_blank');"` : `onclick="event.stopPropagation();"`;
            
            html += `
    <div class="task${checked}" id="task_${k}">
      <div class="task-cb" onclick="event.stopPropagation(); toggleTask('${k}','${mod.id}')" style="cursor:pointer">${state[k] ? '✓' : ''}</div>
      <div class="task-text" ${taskClickHandler} ${trainingUrl ? 'style="cursor:pointer;"' : ''} title="${trainingUrl ? 'Click to go to notes' : ''}">${task}${trainingLink}</div>
    </div>
  `;
        });
        html += `</div></div>`;
    });
    html += `</div>`;

    // Quiz Section (sadece Module 1, Week 1'de) - Tasks hemen sonrasında
    if (mod.id === 1) {
        // Module 1'deki tüm haftalardaki tüm eğitimleri kontrol et
        const allModule1TasksDone = mod.weeks.every(week => {
            const tasks = week.tasks;
            return tasks.every((_, ti) => state[taskKey(mod.id, week.num, ti)]);
        });
        const quizCompleted = state[`quiz_1_1_completed`];
        
        if (quizCompleted) {
            const score = state[`quiz_1_1_score`];
            const total = state[`quiz_1_1_total`];
            html += `
<div>
  <div class="section-label">${t.quiz}</div>
  <div class="quiz-box">
    <div class="quiz-completed">
      ✅ ${t.quiz} ${t.completed} (${score}/${total})
    </div>
  </div>
</div>
`;
        } else {
            const btnClass = allModule1TasksDone ? 'btn-quiz btn-quiz-enabled' : 'btn-quiz btn-quiz-disabled';
            const btnOnclick = allModule1TasksDone ? 'onclick="openQuiz(1, 1)"' : 'disabled';
            html += `
<div>
  <div class="section-label">${t.quiz}</div>
  <div class="quiz-box">
    <button class="${btnClass}" ${btnOnclick}>${t.quiz}</button>
    <button class="btn-complete-all" onclick="completeAllTasks()">Complete All Tasks</button>
  </div>
</div>
`;
        }
    }

    // Skills
    html += `<div>`;
    html += `<div class="section-label">${t.skills}</div>`;
    html += `<div class="skills-grid">`;
    mod.skills.forEach((skill, si) => {
        const k = skillKey(mod.id, si);
        html += `<div class="skill-chip">${skill}</div>`;
    });
    html += `</div></div>`;

    // Project
    let projectClickHandler = '';
    if (mod.id === 1) {
        projectClickHandler = 'onclick="window.open(\'Module 1/e-commerce-analysis.html\', \'_blank\')" style="cursor:pointer;"';
    }
    
    html += `
<div>
  <div class="section-label">${t.moduleProject}</div>
  <div class="project-box">
    <div class="project-icon">${mod.project.icon}</div>
    <div style="flex:1">
      <div class="project-title" ${projectClickHandler}>${mod.project.title}${mod.id === 1 ? ' 📖' : ''}</div>
      <div class="project-desc" ${projectClickHandler}>${mod.project.desc}</div>
      <div class="project-cb-row">
        <div class="project-cb-btn${state[pk] ? ' done' : ''}" onclick="toggleProject('${pk}','${mod.id}')">
          ${state[pk] ? t.projectCompleted : t.completeProject}
        </div>
      </div>
    </div>
  </div>
</div>
`;

    html += `</div>`;
    document.getElementById('mainCard').innerHTML = html;
    
    // Add completed class if:
    // - All tasks and project are done (all modules), OR
    // - Week 1 tasks are all done (for Module 1, Week 1 specific completion)
    const mainCard = document.getElementById('mainCard');
    if (isModuleComplete || isWeek1Complete) {
        mainCard.classList.add('completed');
    } else {
        mainCard.classList.remove('completed');
    }
    
    // Add completed class to week blocks that are done
    mod.weeks.forEach(week => {
        const weekBlock = document.getElementById(`wb_${mod.id}_${week.num}`);
        if (weekBlock) {
            const tasks = week.tasks;
            const weekDone = tasks.filter((_, ti) => state[taskKey(mod.id, week.num, ti)]).length;
            const isWeekComplete = weekDone === tasks.length && tasks.length > 0;
            
            if (isWeekComplete) {
                weekBlock.classList.add('completed');
            } else {
                weekBlock.classList.remove('completed');
            }
        }
    });
}

function renderNav() {
    const mod = MODULES[currentIdx];
    const t = translations[currentLang];
    document.getElementById('prevBtn').disabled = currentIdx === 0;
    document.getElementById('nextBtn').disabled = currentIdx === MODULES.length - 1;
    document.getElementById('prevBtn').textContent = t.prevModule;
    document.getElementById('nextBtn').textContent = t.nextModule;
    document.getElementById('navCenter').textContent = `${currentIdx + 1} / ${MODULES.length}`;
}

function renderGlobal() {
    const { done, total } = getGlobalProgress();
    const pct = total ? Math.round(done / total * 100) : 0;
    const t = translations[currentLang];
    document.getElementById('globalLabel').textContent = `${done} / ${total} ${t.completed}`;
    document.getElementById('globalFill').style.width = pct + '%';
    document.querySelector('.reset-btn').textContent = t.reset;
}

function renderAll() {
    // Save open weeks before re-rendering
    const openWeeks = new Set();
    document.querySelectorAll('.week-block.open').forEach(wb => {
        openWeeks.add(wb.id);
    });
    
    renderDots();
    renderCard();
    renderNav();
    renderGlobal();
    
    // Restore open weeks after re-rendering
    openWeeks.forEach(id => {
        const wb = document.getElementById(id);
        if (wb) wb.classList.add('open');
    });
}

function toggleWeek(modId, weekNum) {
    const wb = document.getElementById(`wb_${modId}_${weekNum}`);
    wb.classList.toggle('open');
}

function toggleTask(key, modId) {
    state[key] = !state[key];
    saveState();
    renderAll();
    checkModuleComplete(modId);
}

function toggleSkill(key, modId) {
    state[key] = !state[key];
    saveState();
    renderAll();
}

function toggleProject(key, modId) {
    state[key] = !state[key];
    saveState();
    renderAll();
    checkModuleComplete(modId);
}

function checkModuleComplete(modId) {
    const mod = MODULES.find(m => m.id == modId);
    if (!mod) return;
    const { done, total } = getModuleProgress(mod);
    if (done === total && total > 0) launchConfetti();
}

function completeAllTasks() {
    const mod = MODULES[currentIdx];
    if (!mod) return;
    
    // Check if all tasks are already completed
    let allTasksCompleted = true;
    mod.weeks.forEach(week => {
        const tasks = week.tasks[currentLang];
        tasks.forEach((_, ti) => {
            const k = taskKey(mod.id, week.num, ti);
            if (!state[k]) {
                allTasksCompleted = false;
            }
        });
    });
    
    // Toggle: if all done, uncheck all; otherwise, check all
    const newState = !allTasksCompleted;
    
    mod.weeks.forEach(week => {
        const tasks = week.tasks[currentLang];
        tasks.forEach((_, ti) => {
            const k = taskKey(mod.id, week.num, ti);
            state[k] = newState;
        });
    });
    
    saveState();
    renderAll();
    checkModuleComplete(mod.id);
}

// ── Quiz Functions ──
let currentQuiz = { moduleId: null, weekNum: null };

function openQuiz(moduleId, weekNum) {
    currentQuiz = { moduleId, weekNum };
    const t = translations[currentLang];
    const quiz = QUIZZES[moduleId] && QUIZZES[moduleId][weekNum];
    if (!quiz) return;

    const questions = quiz[currentLang];
    let html = `
        <div class="quiz-modal-overlay" onclick="if(event.target === this) closeQuiz()">
            <div class="quiz-modal">
                <div class="quiz-header">
                    <h2>${t.quiz}</h2>
                    <button class="close-btn" onclick="closeQuiz()">✕</button>
                </div>
                <form id="quizForm">
                    <div class="quiz-questions">
    `;
    
    questions.forEach((q, idx) => {
        html += `
                        <div class="quiz-question">
                            <div class="question-text">
                                <span class="question-number">${idx + 1}.</span>
                                <span>${q.question}</span>
                            </div>
                            <div class="question-options">
        `;
        q.options.forEach((option, optIdx) => {
            const selected = state[`quiz_${moduleId}_${weekNum}_${idx}`] === optIdx ? 'checked' : '';
            html += `
                                <label class="option-label">
                                    <input type="radio" name="q${idx}" value="${optIdx}" ${selected} 
                                           onchange="state['quiz_${moduleId}_${weekNum}_${idx}'] = ${optIdx}">
                                    <span>${option}</span>
                                </label>
            `;
        });
        html += `
                            </div>
                        </div>
        `;
    });

    html += `
                    </div>
                    <div class="quiz-footer">
                        <button type="button" class="btn-cancel" onclick="closeQuiz()">${t.cancel || 'İptal / Cancel'}</button>
                        <button type="button" class="btn-submit" onclick="submitQuiz()">${t.submit}</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    const container = document.getElementById('quizContainer') || createQuizContainer();
    container.innerHTML = html;
    container.style.display = 'block';
}

function createQuizContainer() {
    const div = document.createElement('div');
    div.id = 'quizContainer';
    document.body.appendChild(div);
    return div;
}

function submitQuiz() {
    const t = translations[currentLang];
    const quiz = QUIZZES[currentQuiz.moduleId] && QUIZZES[currentQuiz.moduleId][currentQuiz.weekNum];
    if (!quiz) return;

    const questions = quiz[currentLang];
    let score = 0;
    const answers = [];

    for (let i = 0; i < questions.length; i++) {
        const userAnswer = state[`quiz_${currentQuiz.moduleId}_${currentQuiz.weekNum}_${i}`];
        const correct = questions[i].correct;
        answers.push({ userAnswer, correct, isCorrect: userAnswer === correct });
        if (userAnswer === correct) score++;
    }

    const resultMsg = `${t.score || 'Puanınız'}: ${score}/${questions.length}`;
    const container = document.getElementById('quizContainer');
    container.innerHTML = `
        <div class="quiz-modal-overlay" onclick="if(event.target === this) closeQuiz()">
            <div class="quiz-modal quiz-result-modal">
                <div class="quiz-result-content">
                    <div class="result-icon">${score === questions.length ? '🎉' : '📊'}</div>
                    <div class="result-message">${resultMsg}</div>
                    <div class="result-details">
                        ${answers.map((a, i) => `
                            <div class="result-item ${a.isCorrect ? 'correct' : 'incorrect'}">
                                <span class="result-number">${i + 1}.</span>
                                <span class="result-icon-small">${a.isCorrect ? '✓' : '✗'}</span>
                            </div>
                        `).join('')}
                    </div>
                    <button class="btn-close-result" onclick="closeQuiz()">${t.close || 'Kapat / Close'}</button>
                </div>
            </div>
        </div>
    `;

    state[`quiz_${currentQuiz.moduleId}_${currentQuiz.weekNum}_completed`] = true;
    state[`quiz_${currentQuiz.moduleId}_${currentQuiz.weekNum}_score`] = score;
    state[`quiz_${currentQuiz.moduleId}_${currentQuiz.weekNum}_total`] = questions.length;
    saveState();
}

function closeQuiz() {
    const container = document.getElementById('quizContainer');
    if (container) {
        container.style.display = 'none';
        container.innerHTML = '';
    }
    currentQuiz = { moduleId: null, weekNum: null };
    renderAll();
}

function navigate(dir) {
    currentIdx = Math.max(0, Math.min(MODULES.length - 1, currentIdx + dir));
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetAll() {
    const confirmMsg = currentLang === 'tr' ? 'Tüm ilerleme sıfırlansın mı?' : 'Reset all progress?';
    if (!confirm(confirmMsg)) return;
    state = {};
    saveState();
    renderAll();
}

// ── Confetti ──
function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    const pieces = Array.from({ length: 80 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * -100,
        r: Math.random() * 8 + 4,
        d: Math.random() * 80 + 20,
        color: ['#7c6fff', '#38bdf8', '#34d399', '#f472b6', '#fbbf24'][Math.floor(Math.random() * 5)],
        tilt: Math.random() * 10 - 10,
        tiltAngle: 0,
        tiltSpeed: Math.random() * 0.1 + 0.05
    }));
    let frame = 0;
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            ctx.beginPath();
            ctx.lineWidth = p.r / 2;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r / 4, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 4);
            ctx.stroke();
            p.y += Math.cos(p.d) + 2 + p.r / 5;
            p.x += Math.sin(frame / 5);
            p.tiltAngle += p.tiltSpeed;
            p.tilt = Math.sin(p.tiltAngle) * 15;
        });
        frame++;
        if (frame < 150) requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    draw();
}

// Keyboard navigation
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') navigate(1);
    if (e.key === 'ArrowLeft') navigate(-1);
});

// Initialize content
renderAll();
