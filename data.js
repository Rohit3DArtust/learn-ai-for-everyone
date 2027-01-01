/**
 * ============================================================================
 * Learn AI for Free — The Complete Roadmap
 * Curated & Built by Rohit Gupta
 * ============================================================================
 *
 * HOW TO CUSTOMIZE THIS FILE:
 * 1. To update your Buy Me a Coffee / Razorpay / UPI link, update `supportLink`
 *    below AND the `href` in `index.html` (search for YOUR_BUY_ME_A_COFFEE_OR_UPI_LINK).
 * 2. To add a new resource, append an object to `ROADMAP_TOPICS` following the
 *    same structure. Category counts, mastery bars, and totals update automatically.
 */

const ROADMAP_CONFIG = {
  appTitle: "Learn AI for Free — The Complete Roadmap",
  creatorName: "Rohit Gupta",
  creatorEmail: "RohitGupta3D@gmail.com",
  // Replace with your real Buy Me a Coffee, Razorpay, or UPI payment link
  supportLink: "YOUR_BUY_ME_A_COFFEE_OR_UPI_LINK",
};

const ROADMAP_CATEGORIES = [
  { id: "All", label: "All", accent: "indigo", shortLabel: "All" },
  { id: "Foundations", label: "Foundations", accent: "sky", shortLabel: "Foundations" },
  { id: "Core ML & Deep Learning", label: "Core ML & Deep Learning", accent: "violet", shortLabel: "Core ML & DL" },
  { id: "Generative AI & LLMs", label: "Generative AI & LLMs", accent: "emerald", shortLabel: "GenAI & LLMs" },
  { id: "Frameworks & Infra", label: "Frameworks & Infra", accent: "amber", shortLabel: "Infra & Tools" },
  { id: "Specializations & Safety", label: "Specializations & Safety", accent: "rose", shortLabel: "RL & Safety" },
  { id: "University & Cloud Platforms", label: "University & Cloud Platforms", accent: "cyan", shortLabel: "Uni & Cloud" },
];

/**
 * Curated Goal-Based Learning Tracks so learners never feel overwhelmed.
 * Clicking a track focuses the roadmap on an actionable step-by-step sequence.
 */
const LEARNING_TRACKS = [
  {
    id: "all",
    name: "Complete 32-Step Mastery",
    badge: "Full Roadmap",
    icon: "🧭",
    tagline: "Every curated topic from AI basics to frontier research and cloud ML.",
    topicIds: null, // All 32
  },
  {
    id: "beginner-fast-track",
    name: "Zero to First AI Model",
    badge: "Beginner Path",
    icon: "🚀",
    tagline: "Start from zero code and build your first working ML models & projects.",
    topicIds: [1, 32, 2, 3, 4, 19, 30, 22],
  },
  {
    id: "genai-builder",
    name: "GenAI & AI Agent Builder",
    badge: "Most Popular",
    icon: "⚡",
    tagline: "Master Prompting, LLMs, OpenAI, LangChain, Vector DBs, RAG, Agents & Fine-tuning.",
    topicIds: [6, 11, 7, 12, 13, 14, 15, 16, 8, 17, 23, 31],
  },
  {
    id: "deep-learning-research",
    name: "Deep Learning & Theory",
    badge: "Research Track",
    icon: "🧠",
    tagline: "Go deep on neural nets, NLP, Computer Vision, RL, AI Safety, Stanford & Harvard.",
    topicIds: [4, 5, 19, 9, 10, 20, 21, 25, 24],
  },
  {
    id: "cloud-mlops",
    name: "Cloud AI & Production MLOps",
    badge: "Career Ready",
    icon: "☁️",
    tagline: "Ship scalable AI on MLflow, Google AI, AWS, Azure, and Vertex AI.",
    topicIds: [18, 26, 27, 28, 29],
  },
];

/**
 * All 32 curated free AI learning resources in exact learning roadmap order.
 * Includes hands-on mini-project ideas and interactive 1-question knowledge checks.
 */
const ROADMAP_TOPICS = [
  {
    id: 1,
    title: "AI Basics",
    url: "https://www.elementsofai.com",
    domain: "elementsofai.com",
    platform: "University of Helsinki & MinnaLearn",
    category: "Foundations",
    difficulty: "Beginner",
    estimatedTime: "15–30 hrs",
    hours: 20,
    summary:
      "University of Helsinki's free non-technical intro covering what AI is, problem solving, real-world AI, probability, and societal implications.",
    whatItIs:
      "Elements of AI is a globally acclaimed, zero-prerequisites course designed to demystify artificial intelligence. Rather than jumping straight into math or code, it builds clear mental models of how intelligent systems search, reason under uncertainty, and learn from data.",
    whyItMatters:
      "Before writing a single line of machine learning code, understanding what AI can and cannot realistically do saves months of confusion and equips you to think critically about real-world AI applications.",
    keyConcepts: [
      "Defining AI, autonomy, adaptivity, and separating hype from reality",
      "Search algorithms, state spaces, and AI problem-solving strategies",
      "Bayes' rule, probability, and reasoning under real-world uncertainty",
      "Foundational intuition behind machine learning and neural networks",
      "Societal, ethical, and workplace implications of AI systems",
    ],
    miniProject:
      "Pick 3 apps you use daily (e.g. Spotify, Maps, Gmail) and write a 1-page breakdown identifying which parts use rule-based logic vs. adaptive AI and what data they learn from.",
    quiz: {
      question: "Which two properties are most commonly used in Elements of AI to characterize an AI system?",
      options: [
        "Quantum computing and consciousness",
        "Hard-coded if/else rules and static spreadsheets",
        "Autonomy and adaptivity",
        "Voice recognition and 3D graphics",
      ],
      answerIndex: 2,
      explanation:
        "AI systems are characterized by autonomy (operating without constant human guidance) and adaptivity (improving performance by learning from experience/data).",
    },
  },
  {
    id: 2,
    title: "Python for AI",
    url: "https://www.kaggle.com/learn/python",
    domain: "kaggle.com/learn/python",
    platform: "Kaggle Learn",
    category: "Foundations",
    difficulty: "Beginner",
    estimatedTime: "5 hrs",
    hours: 5,
    summary:
      "Hands-on micro-course covering Python syntax, functions, booleans, lists, loops, strings, dictionaries, and working with external libraries.",
    whatItIs:
      "An interactive, browser-based Python crash course built specifically as the stepping stone into data science and AI. Every lesson pairs concise explanations with immediately runnable coding exercises in Kaggle notebooks.",
    whyItMatters:
      "Python is the universal language of AI—from PyTorch and Hugging Face to LangChain and OpenAI SDKs. Mastering core Python fluency lets you focus on AI concepts instead of fighting syntax.",
    keyConcepts: [
      "Python syntax, variables, numeric expressions, and clean code style",
      "Writing reusable functions, default arguments, and reading docstrings",
      "Booleans, conditional logic, lists, tuples, and list comprehensions",
      "Loops, string manipulation, and dictionary data structures",
      "Importing and navigating external Python libraries for data work",
    ],
    miniProject:
      "Write a clean Python script that reads a CSV of your study hours, computes weekly averages with list comprehensions, and prints a summary dictionary.",
    quiz: {
      question: "What does `[x * 2 for x in [1, 2, 3] if x > 1]` evaluate to in Python?",
      options: [
        "[2, 4, 6]",
        "[4, 6]",
        "[2, 3]",
        "[1, 4, 6]",
      ],
      answerIndex: 1,
      explanation:
        "The list comprehension filters for elements greater than 1 (keeping 2 and 3) and doubles each, producing [4, 6].",
    },
  },
  {
    id: 3,
    title: "Data Science",
    url: "https://www.kaggle.com/learn",
    domain: "kaggle.com/learn",
    platform: "Kaggle Learn",
    category: "Foundations",
    difficulty: "Beginner",
    estimatedTime: "15–20 hrs",
    hours: 18,
    summary:
      "Kaggle's hub of free, practical micro-courses covering Pandas, Data Visualization, SQL, Feature Engineering, and Data Cleaning.",
    whatItIs:
      "A curated collection of bite-sized, hands-on data science courses where you work directly with real datasets inside free cloud notebooks. It covers the full workflow from querying raw tables to crafting high-signal features.",
    whyItMatters:
      "AI models are only as good as the data they learn from. Strong data wrangling, visualization, and feature engineering skills routinely outperform complex model tweaks in real-world projects.",
    keyConcepts: [
      "Data manipulation, grouping, indexing, and merging with Pandas",
      "Exploratory data visualization using Seaborn and Matplotlib",
      "Querying large datasets efficiently with Intro & Advanced SQL",
      "Handling missing values, scaling, parsing dates, and data cleaning",
      "Feature engineering techniques: mutual information, clustering, and target encoding",
    ],
    miniProject:
      "Download any open Kaggle dataset (e.g., Netflix titles or housing prices), clean missing entries with Pandas, and produce 3 insight charts showing key patterns.",
    quiz: {
      question: "Why is Exploratory Data Analysis (EDA) and cleaning critical before training an ML model?",
      options: [
        "It guarantees 100% accuracy on unseen test data",
        "It replaces the need for validation sets",
        "It automatically converts Python code into C++",
        "It uncovers missing values, outliers, and data leakage that would silently ruin model performance",
      ],
      answerIndex: 3,
      explanation:
        "Garbage in, garbage out: catching missing data, skewed distributions, and target leakage during EDA prevents models from learning spurious patterns.",
    },
  },
  {
    id: 4,
    title: "Machine Learning",
    url: "https://www.kaggle.com/learn/intro-to-ml",
    domain: "kaggle.com/learn/intro-to-ml",
    platform: "Kaggle Learn",
    category: "Core ML & Deep Learning",
    difficulty: "Beginner",
    estimatedTime: "3–4 hrs",
    hours: 4,
    summary:
      "Core ML fundamentals including how models work, data exploration, decision trees, random forests, model validation, underfitting vs. overfitting.",
    whatItIs:
      "A fast, practical introduction to supervised machine learning using scikit-learn. You go from inspecting raw tabular data to training, validating, and submitting your first predictive ML model.",
    whyItMatters:
      "Core ML principles like train/validation splits, bias-variance trade-offs, and evaluation metrics apply to every branch of AI—including deep learning and fine-tuning LLMs.",
    keyConcepts: [
      "How supervised learning models capture patterns from historical data",
      "Exploring datasets and selecting prediction targets and features",
      "Building and fitting Decision Trees and Random Forests with scikit-learn",
      "Model validation using Mean Absolute Error (MAE) and holdout splits",
      "Diagnosing and balancing underfitting versus overfitting",
    ],
    miniProject:
      "Train both a DecisionTreeRegressor and a RandomForestRegressor on the Ames Housing dataset, plot validation MAE across tree depths, and submit your predictions to Kaggle.",
    quiz: {
      question: "A model gets near-zero error on training data but very high error on validation data. What is happening?",
      options: [
        "Overfitting",
        "Underfitting",
        "Feature scaling",
        "Zero-shot generalization",
      ],
      answerIndex: 0,
      explanation:
        "Overfitting happens when a model memorizes noise in the training set instead of learning generalizable patterns, causing strong training scores but poor validation scores.",
    },
  },
  {
    id: 5,
    title: "Deep Learning",
    url: "https://www.kaggle.com/learn/intro-to-deep-learning",
    domain: "kaggle.com/learn/intro-to-deep-learning",
    platform: "Kaggle Learn",
    category: "Core ML & Deep Learning",
    difficulty: "Intermediate",
    estimatedTime: "4–6 hrs",
    hours: 5,
    summary:
      "Building neural networks with TensorFlow and Keras, stochastic gradient descent, dropout, batch normalization, and binary classification.",
    whatItIs:
      "A hands-on deep learning micro-course that teaches you to design, train, and stabilize multi-layer neural networks in TensorFlow and Keras using practical tabular and classification benchmarks.",
    whyItMatters:
      "Deep learning powers modern computer vision, speech recognition, and large language models. Understanding layers, optimizers, and regularization prepares you for modern neural architectures.",
    keyConcepts: [
      "Single neurons, dense layers, ReLU activations, and deep network stacks",
      "Loss functions, learning rates, batch sizes, and Stochastic Gradient Descent (Adam)",
      "Learning curves, early stopping, and preventing overfitting",
      "Stabilizing and accelerating training with Dropout and Batch Normalization",
      "Binary classification with sigmoid outputs and cross-entropy loss",
    ],
    miniProject:
      "Build a Keras binary classifier (e.g., hotel booking cancellation predictor) and compare training curves before and after adding Dropout + EarlyStopping.",
    quiz: {
      question: "What is the main purpose of adding a Dropout layer during neural network training?",
      options: [
        "To increase the size of the input dataset",
        "To convert regression outputs into probabilities",
        "To randomly deactivate neurons during training so the network resists overfitting",
        "To eliminate the need for an activation function",
      ],
      answerIndex: 2,
      explanation:
        "Dropout randomly drops a fraction of activations on each training step, forcing the network to learn redundant, robust representations instead of co-adapting to noise.",
    },
  },
  {
    id: 6,
    title: "Generative AI",
    url: "https://www.kaggle.com/learn/generative-ai",
    domain: "kaggle.com/learn/generative-ai",
    platform: "Kaggle & Google",
    category: "Generative AI & LLMs",
    difficulty: "Beginner",
    estimatedTime: "5–8 hrs",
    hours: 6,
    summary:
      "Practical introduction to generative AI concepts, large language models, embeddings, and building generative applications.",
    whatItIs:
      "A structured, code-first guide to modern generative AI built in partnership with Google researchers. It bridges foundational LLM theory with hands-on notebook labs covering prompting, embeddings, and applied GenAI.",
    whyItMatters:
      "Generative AI represents a platform shift in how software is built—moving from deterministic rules to systems that synthesize text, code, images, and structured reasoning.",
    keyConcepts: [
      "How generative models and foundational LLMs produce coherent outputs",
      "Structured prompting techniques, few-shot examples, and JSON output control",
      "Text embeddings, semantic similarity, and retrieval-grounded answers",
      "Building domain-specific generative AI workflows and prototypes",
      "Evaluating model outputs and applying responsible AI safeguards",
    ],
    miniProject:
      "Create a Kaggle notebook that extracts structured JSON (title, sentiment, key takeaways) from customer reviews using few-shot prompting and embeddings.",
    quiz: {
      question: "How does Generative AI differ fundamentally from traditional discriminative classification models?",
      options: [
        "Generative models synthesize new content (text, code, images) by modeling data distributions, rather than only predicting a label",
        "Generative models do not use neural networks",
        "Generative models only work on numeric CSV spreadsheets",
        "Generative models cannot be evaluated",
      ],
      answerIndex: 0,
      explanation:
        "While discriminative models map inputs to boundaries/labels (e.g. spam vs. not spam), generative models learn underlying patterns to create novel, coherent outputs.",
    },
  },
  {
    id: 7,
    title: "LLMs",
    url: "https://huggingface.co/learn/llm-course",
    domain: "huggingface.co/learn/llm-course",
    platform: "Hugging Face",
    category: "Generative AI & LLMs",
    difficulty: "Intermediate",
    estimatedTime: "20–30 hrs",
    hours: 24,
    summary:
      "Hugging Face's comprehensive course on Transformer architectures, tokenizers, datasets, fine-tuning, and deploying Large Language Models.",
    whatItIs:
      "The industry-standard open-source course on Large Language Models and Transformers. It takes you from running pretrained pipelines in three lines of code to understanding attention mechanisms, training tokenizers, and sharing models on the Hub.",
    whyItMatters:
      "Knowing how LLMs actually tokenize text, manage context windows, and fine-tune weights separates surface-level API users from engineers who can build reliable, cost-effective AI systems.",
    keyConcepts: [
      "Encoder, decoder, and encoder-decoder Transformer architectures",
      "Behind the pipeline: tokenization, input IDs, attention masks, and logits",
      "Loading, processing, and streaming large datasets with Hugging Face Datasets",
      "Fine-tuning pretrained models with the Trainer API and Accelerate",
      "Building interactive LLM demos and sharing models on the Hugging Face Hub",
    ],
    miniProject:
      "Fine-tune a small open-weight Transformer on a custom text classification dataset and publish an interactive Gradio demo on Hugging Face Spaces.",
    quiz: {
      question: "Why do modern LLMs use subword tokenizers (like BPE or WordPiece) instead of splitting strictly on spaces?",
      options: [
        "Word-level tokenizers cannot handle English punctuation",
        "Subword tokenizers remove the need for attention layers",
        "Subword tokenizers make context windows infinite",
        "Subword tokenizers keep vocabulary size manageable while still handling rare words, typos, and multiple languages",
      ],
      answerIndex: 3,
      explanation:
        "Subword tokenization balances compact vocabulary size with zero out-of-vocabulary failures by breaking rare words into meaningful frequent pieces.",
    },
  },
  {
    id: 8,
    title: "AI Agents",
    url: "https://huggingface.co/learn/agents-course",
    domain: "huggingface.co/learn/agents-course",
    platform: "Hugging Face",
    category: "Generative AI & LLMs",
    difficulty: "Intermediate",
    estimatedTime: "12–18 hrs",
    hours: 15,
    summary:
      "Learning how to design, build, evaluate, and deploy autonomous AI agents using tools, memory, and agentic frameworks.",
    whatItIs:
      "A free, certification-backed course dedicated to agentic AI—teaching how LLMs move beyond single-turn chat to plan multi-step actions, invoke external tools, observe results, and iterate autonomously.",
    whyItMatters:
      "AI agents are rapidly becoming the primary way AI automates real software engineering, research, and operational workflows end-to-end.",
    keyConcepts: [
      "The Thought–Action–Observation (ReAct) reasoning loop for agents",
      "Tool calling, schema definitions, and structured action execution",
      "Building code agents and tool-calling agents with smolagents, LangGraph, and LlamaIndex",
      "Managing short-term scratchpads, long-term memory, and multi-agent orchestration",
      "Observability, benchmarking, and evaluating agent reliability",
    ],
    miniProject:
      "Build a research assistant agent equipped with web-search and calculator tools that gathers facts, cross-checks numbers, and outputs a cited brief.",
    quiz: {
      question: "In the ReAct agent loop, what immediately follows an agent executing a tool Action?",
      options: [
        "Model weight retraining",
        "An Observation returning the tool's output back into the agent's context",
        "Clearing the entire conversation history",
        "Shutting down the model",
      ],
      answerIndex: 1,
      explanation:
        "ReAct cycles through Thought → Action → Observation so the agent can inspect real tool feedback and decide its next step or final answer.",
    },
  },
  {
    id: 9,
    title: "Natural Language Processing",
    url: "https://huggingface.co/learn",
    domain: "huggingface.co/learn",
    platform: "Hugging Face Learn",
    category: "Core ML & Deep Learning",
    difficulty: "Intermediate",
    estimatedTime: "15–20 hrs",
    hours: 16,
    summary:
      "Hands-on NLP covering text classification, sentiment analysis, translation, summarization, and the Hugging Face ecosystem.",
    whatItIs:
      "Hugging Face's central learning hub offering hands-on courses across NLP, audio, computer vision, and diffusion models—grounded in practical open-source Python implementations.",
    whyItMatters:
      "Most enterprise and consumer data lives in unstructured text—support tickets, contracts, reviews, and docs. Practical NLP turns raw language into structured, actionable intelligence.",
    keyConcepts: [
      "Text classification, sentiment analysis, and zero-shot topic labeling",
      "Named Entity Recognition (NER) and token-level classification tasks",
      "Extractive and generative question answering over documents",
      "Neural machine translation and abstractive text summarization",
      "Working across the broader Hugging Face Learn tracks (NLP, Audio, Diffusion)",
    ],
    miniProject:
      "Build a news analyzer pipeline that runs Named Entity Recognition (people, orgs, locations) + sentiment + 3-bullet summarization on any pasted article.",
    quiz: {
      question: "Which NLP task assigns a specific category (like Person, Organization, or Location) to individual tokens in a sentence?",
      options: [
        "Abstractive Summarization",
        "Machine Translation",
        "Image Segmentation",
        "Named Entity Recognition (NER)",
      ],
      answerIndex: 3,
      explanation:
        "Named Entity Recognition (NER) is a token classification task that locates and categorizes named entities directly inside unstructured text.",
    },
  },
  {
    id: 10,
    title: "Computer Vision",
    url: "https://www.kaggle.com/learn/computer-vision",
    domain: "kaggle.com/learn/computer-vision",
    platform: "Kaggle Learn",
    category: "Core ML & Deep Learning",
    difficulty: "Intermediate",
    estimatedTime: "4–5 hrs",
    hours: 5,
    summary:
      "Image classification using convolutional neural networks (CNNs), convolution/ReLU layers, max pooling, sliding windows, and data augmentation.",
    whatItIs:
      "A visual, intuitive course explaining how neural networks interpret pixels and extract hierarchical visual features—from edges and textures to complex objects—using transfer learning and custom CNNs.",
    whyItMatters:
      "Computer vision underpins medical imaging, robotics, autonomous vehicles, document OCR, and multimodal vision-language models.",
    keyConcepts: [
      "How Convolutional Classifiers combine a feature-extracting base with a dense head",
      "Feature extraction mechanics: convolution kernels, ReLU activations, and max pooling",
      "Sliding windows, strides, and padding in convolutional feature maps",
      "Transfer learning with pretrained vision backbones vs. custom convnets",
      "Improving generalization with real-time image data augmentation",
    ],
    miniProject:
      "Use transfer learning on a pretrained CNN backbone to classify a custom 3-class photo dataset (e.g., plants, snacks, or handwritten symbols) with data augmentation.",
    quiz: {
      question: "What role does a Max Pooling layer serve inside a Convolutional Neural Network (CNN)?",
      options: [
        "It adds extra color channels to an image",
        "It replaces the loss function during backpropagation",
        "It downsamples feature maps to keep the strongest activations and add spatial translation invariance",
        "It converts text captions into pixels",
      ],
      answerIndex: 2,
      explanation:
        "Max pooling condenses spatial regions by keeping the highest activation, reducing computation and helping the network recognize features even when slightly shifted.",
    },
  },
  {
    id: 11,
    title: "Prompt Engineering",
    url: "https://learnprompting.org",
    domain: "learnprompting.org",
    platform: "Learn Prompting",
    category: "Generative AI & LLMs",
    difficulty: "Beginner",
    estimatedTime: "6–10 hrs",
    hours: 8,
    summary:
      "Open-source guide to zero-shot, few-shot, chain-of-thought prompting, prompt tuning, image prompting, and prompt security/injection defense.",
    whatItIs:
      "One of the most comprehensive open-source guides to communicating effectively with generative AI models. It covers foundational prompting patterns, reasoning elicitation, multimodal prompts, and adversarial security.",
    whyItMatters:
      "Prompting is the fastest lever to dramatically improve output accuracy, consistency, and safety—often solving problems in minutes without the cost of model training.",
    keyConcepts: [
      "Zero-shot, few-shot, role-based, and structured system prompting",
      "Chain-of-Thought (CoT), self-consistency, and decomposition for complex reasoning",
      "Iterative prompt refinement, evaluation, and minimizing hallucinations",
      "Prompt hacking, prompt injection, jailbreaking, and defensive guardrails",
      "Image generation prompting for composition, lighting, and style control",
    ],
    miniProject:
      "Create a reusable personal prompt library of 5 battle-tested templates (code review, study tutor, JSON extractor, bug triager, red-team test) and benchmark zero-shot vs. few-shot accuracy.",
    quiz: {
      question: "When is Few-Shot Prompting especially effective compared to Zero-Shot Prompting?",
      options: [
        "When you need strict formatting, tone, or edge-case classification demonstrated through 2–5 concrete input/output examples",
        "When you want to retrain the model's weights permanently",
        "When you want to reduce the prompt length to 1 word",
        "When the model has no context window",
      ],
      answerIndex: 0,
      explanation:
        "Providing a few representative input→output demonstrations steers in-context learning far more reliably than abstract instructions alone.",
    },
  },
  {
    id: 12,
    title: "OpenAI",
    url: "https://platform.openai.com/docs",
    domain: "platform.openai.com/docs",
    platform: "OpenAI Developer Docs",
    category: "Frameworks & Infra",
    difficulty: "Intermediate",
    estimatedTime: "8–12 hrs",
    hours: 10,
    summary:
      "Official OpenAI API documentation covering text generation, structured outputs, vision, audio, embeddings, assistants, and function calling.",
    whatItIs:
      "The official engineering reference for integrating frontier models via API. It includes quickstarts, cookbooks, SDK references, rate-limit best practices, and production safety guides.",
    whyItMatters:
      "The OpenAI API design has become the de facto standard across the AI ecosystem—learning its patterns transfers directly to dozens of compatible model providers and local inference servers.",
    keyConcepts: [
      "Responses & Chat Completions APIs, streaming, and reasoning controls",
      "Structured Outputs with strict JSON schemas for reliable software integration",
      "Function calling and tool definitions to connect models to live APIs",
      "Multimodal capabilities: image understanding, speech-to-text, and text-to-speech",
      "Embeddings, batch processing, evaluations, and production latency optimization",
    ],
    miniProject:
      "Build a CLI tool using Structured Outputs + Function Calling that takes natural language ('Schedule study block for RAG tomorrow at 7pm') and returns validated JSON actions.",
    quiz: {
      question: "What does Function Calling (Tool Calling) actually do when an LLM decides to invoke a tool?",
      options: [
        "The model executes arbitrary code directly on your laptop automatically",
        "The model returns a structured tool name and JSON arguments for your application code to execute safely",
        "The model downloads new Python packages automatically",
        "The model disables JSON schema validation",
      ],
      answerIndex: 1,
      explanation:
        "Function calling outputs structured arguments—your application stays in full control of validating, running the actual function, and sending the result back.",
    },
  },
  {
    id: 13,
    title: "Hugging Face",
    url: "https://huggingface.co/docs",
    domain: "huggingface.co/docs",
    platform: "Hugging Face Docs",
    category: "Frameworks & Infra",
    difficulty: "Intermediate",
    estimatedTime: "10–15 hrs",
    hours: 12,
    summary:
      "Central documentation for Transformers, Diffusers, Datasets, Accelerate, PEFT, Gradio, and the open-source AI model hub.",
    whatItIs:
      "The technical home of the open-source AI ecosystem. Hugging Face Docs gives you authoritative guides and API references for downloading, adapting, quantizing, and hosting hundreds of thousands of open models.",
    whyItMatters:
      "Relying solely on closed APIs limits privacy, cost control, and customization. Mastering the Hugging Face stack empowers you to run and own open-weight models anywhere.",
    keyConcepts: [
      "Navigating the Hub for open-weight models, model cards, and datasets",
      "Using Transformers, Diffusers, and Tokenizers across text, vision, and audio",
      "Parameter-Efficient Fine-Tuning (PEFT) and distributed training via Accelerate",
      "Rapid interactive ML prototyping and deployment with Gradio and Spaces",
      "Inference optimization, quantization, and serving open models at scale",
    ],
    miniProject:
      "Build and deploy a free Gradio web app on Hugging Face Spaces that wraps an open-source audio transcription or image captioning model.",
    quiz: {
      question: "Which Hugging Face library is specifically designed for Parameter-Efficient Fine-Tuning techniques like LoRA?",
      options: [
        "Gradio",
        "Datasets",
        "PEFT",
        "Diffusers",
      ],
      answerIndex: 2,
      explanation:
        "Hugging Face PEFT (Parameter-Efficient Fine-Tuning) provides lightweight adapters like LoRA and QLoRA so you can adapt huge models with minimal GPU memory.",
    },
  },
  {
    id: 14,
    title: "LangChain",
    url: "https://python.langchain.com/docs",
    domain: "python.langchain.com/docs",
    platform: "LangChain Docs",
    category: "Frameworks & Infra",
    difficulty: "Intermediate",
    estimatedTime: "10–14 hrs",
    hours: 12,
    summary:
      "Documentation for building LLM-powered apps with chains, retrievers, document loaders, memory, agents, and LangGraph integrations.",
    whatItIs:
      "The official Python documentation for LangChain—one of the most widely adopted orchestration frameworks for wiring together LLMs, prompt templates, document pipelines, vector stores, and stateful agent graphs.",
    whyItMatters:
      "Real AI products rarely consist of a single prompt. Orchestration frameworks standardize retries, streaming, document ingestion, tool execution, and stateful multi-step workflows.",
    keyConcepts: [
      "Composable runnables, prompt templates, and model-agnostic chat interfaces",
      "Document loaders, text splitters, and retrieval chains for external knowledge",
      "Structured tool binding and conversational state / memory persistence",
      "Building cyclical, controllable stateful agents with LangGraph",
      "Tracing, debugging, and evaluating LLM pipelines in production",
    ],
    miniProject:
      "Wire up a LangChain document QA pipeline that loads Markdown study notes, splits them into chunks, retrieves top-k passages, and streams cited answers.",
    quiz: {
      question: "Why do developers use LangGraph alongside LangChain for advanced AI applications?",
      options: [
        "To draw 3D pie charts in the browser",
        "To replace Python with SQL",
        "To train base foundation models from scratch",
        "To build stateful, cyclical multi-step agent workflows with explicit control over loops, branching, and human-in-the-loop checkpoints",
      ],
      answerIndex: 3,
      explanation:
        "Linear chains struggle with retries and iterative reasoning; LangGraph models workflows as stateful graphs supporting loops, reflection, and persistence.",
    },
  },
  {
    id: 15,
    title: "Vector Databases",
    url: "https://zilliz.com/learn",
    domain: "zilliz.com/learn",
    platform: "Zilliz Learn",
    category: "Frameworks & Infra",
    difficulty: "Intermediate",
    estimatedTime: "6–10 hrs",
    hours: 8,
    summary:
      "Learning guides on vector embeddings, similarity search, indexing algorithms (HNSW, IVF), and powering semantic search and RAG.",
    whatItIs:
      "A clear, engineering-focused knowledge base created by the team behind Milvus. It explains how unstructured text, images, and audio are stored as high-dimensional vectors and searched in milliseconds at scale.",
    whyItMatters:
      "Vector databases serve as the scalable long-term memory of modern AI—powering semantic search, recommendations, deduplication, and enterprise RAG systems.",
    keyConcepts: [
      "How dense and sparse embeddings encode semantic meaning as vectors",
      "Distance metrics: cosine similarity, dot product, and Euclidean (L2) distance",
      "Approximate Nearest Neighbor (ANN) indexing algorithms like HNSW and IVF",
      "Hybrid search combining dense vector similarity with BM25 keyword filtering",
      "Metadata filtering, chunking strategies, and scaling vector search in production",
    ],
    miniProject:
      "Embed 500 short articles or movie plots into a local vector index, compare cosine similarity search vs. exact keyword search, and inspect latency.",
    quiz: {
      question: "Why do production vector databases use Approximate Nearest Neighbor (ANN) indexes like HNSW instead of brute-force exact search?",
      options: [
        "Brute-force search does not work on text",
        "ANN trades a tiny amount of recall for orders-of-magnitude faster millisecond search across millions of vectors",
        "HNSW compresses all vectors to 1 dimension",
        "ANN removes the need to generate embeddings",
      ],
      answerIndex: 1,
      explanation:
        "Comparing a query against millions of high-dimensional vectors linearly is too slow; graph/partition indexes like HNSW and IVF deliver near-exact matches in milliseconds.",
    },
  },
  {
    id: 16,
    title: "RAG (Retrieval-Augmented Generation)",
    url: "https://learn.microsoft.com/en-us/azure/ai-services",
    domain: "learn.microsoft.com/en-us/azure/ai-services",
    platform: "Microsoft Learn",
    category: "Generative AI & LLMs",
    difficulty: "Intermediate",
    estimatedTime: "8–12 hrs",
    hours: 10,
    summary:
      "Microsoft Learn documentation on Azure AI services, grounding LLMs with external enterprise data, hybrid search, and RAG architectures.",
    whatItIs:
      "Enterprise-grade architecture guides and tutorials from Microsoft Learn covering how to ground foundation models in live, private organizational data using Azure AI Search, indexing pipelines, and AI services.",
    whyItMatters:
      "RAG is the #1 pattern for building trustworthy business AI—dramatically reducing hallucinations while keeping answers up to date and properly citation-backed without constant retraining.",
    keyConcepts: [
      "End-to-end RAG architecture: ingestion, chunking, indexing, retrieval, and generation",
      "Hybrid search and semantic reranking for higher retrieval precision",
      "Grounding prompts with retrieved context and verifiable source citations",
      "Integrating Azure AI Services across vision, language, document intelligence, and search",
      "Evaluating groundedness, relevance, and enterprise access control in RAG apps",
    ],
    miniProject:
      "Build a citation-backed Q&A assistant over a folder of technical PDFs that refuses to guess when the retrieved context doesn't contain the answer.",
    quiz: {
      question: "Why does Hybrid Search (vector + keyword/BM25 + reranking) usually outperform pure vector search in enterprise RAG?",
      options: [
        "Hybrid search captures both semantic meaning AND exact acronyms, product codes, or rare identifiers that pure embeddings can miss",
        "Hybrid search doesn't require an LLM",
        "Hybrid search doubles the LLM's parameter count",
        "Vector search only works on images",
      ],
      answerIndex: 0,
      explanation:
        "Semantic vectors excel at meaning while BM25 excels at exact terms (like error codes or SKU IDs); combining both with reranking maximizes retrieval precision.",
    },
  },
  {
    id: 17,
    title: "Fine-tuning",
    url: "https://huggingface.co/docs/transformers",
    domain: "huggingface.co/docs/transformers",
    platform: "Hugging Face Transformers",
    category: "Generative AI & LLMs",
    difficulty: "Advanced",
    estimatedTime: "12–20 hrs",
    hours: 16,
    summary:
      "Official Transformers docs covering the Trainer API, LoRA/PEFT workflows, quantization, hyperparameters, and adapting pretrained models.",
    whatItIs:
      "Deep technical documentation for adapting pretrained foundation models to specialized domains, styles, or structured tasks using Hugging Face Transformers, the Trainer API, and memory-efficient training recipes.",
    whyItMatters:
      "When prompting and RAG aren't enough—such as enforcing strict domain terminology, distilling a smaller low-latency model, or teaching specialized reasoning—fine-tuning unlocks peak performance.",
    keyConcepts: [
      "Preparing instruction, preference, and supervised fine-tuning (SFT) datasets",
      "Configuring the Hugging Face Trainer API, learning rate schedules, and evaluation hooks",
      "Low-Rank Adaptation (LoRA) and QLoRA for fine-tuning large models on consumer GPUs",
      "Quantization (4-bit/8-bit), gradient checkpointing, and mixed-precision training",
      "Diagnosing overfitting, catastrophic forgetting, and benchmarking adapted weights",
    ],
    miniProject:
      "Fine-tune a compact open LLM (e.g., 1B–3B params) using QLoRA on a 500-example instruction dataset in Google Colab and compare outputs against the base model.",
    quiz: {
      question: "How does LoRA (Low-Rank Adaptation) drastically reduce GPU memory needed for fine-tuning an LLM?",
      options: [
        "It deletes half of the Transformer layers permanently",
        "It freezes the original pretrained weights and trains tiny low-rank adapter matrices injected into target layers",
        "It trains only on CPU without gradients",
        "It removes the tokenizer",
      ],
      answerIndex: 1,
      explanation:
        "LoRA keeps the massive base model frozen and updates only a small fraction (<1%) of trainable low-rank parameters, slashing VRAM and checkpoint size.",
    },
  },
  {
    id: 18,
    title: "MLOps",
    url: "https://mlflow.org/docs/latest",
    domain: "mlflow.org/docs/latest",
    platform: "MLflow Documentation",
    category: "Frameworks & Infra",
    difficulty: "Advanced",
    estimatedTime: "10–15 hrs",
    hours: 12,
    summary:
      "Experiment tracking, model registry, packaging, evaluation, and lifecycle deployment for machine learning and GenAI systems using MLflow.",
    whatItIs:
      "The official guide to MLflow, an open-source MLOps and LLMOps platform that brings software engineering rigor—versioning, reproducibility, automated evaluation, and deployment—to machine learning projects.",
    whyItMatters:
      "Most AI prototypes fail to reach production because of untracked experiments, silent quality regressions, and brittle deployments. MLOps turns notebooks into dependable production systems.",
    keyConcepts: [
      "Experiment tracking for logging parameters, metrics, artifacts, and code versions",
      "Managing model staging, lineage, and aliases with the Model Registry",
      "Standardizing reproducible model packaging across PyTorch, sklearn, and LLMs",
      "LLM tracing, prompt versioning, and automated GenAI evaluation harnesses",
      "Serving models via REST endpoints and integrating CI/CD deployment workflows",
    ],
    miniProject:
      "Run a local MLflow tracking server, log 5 hyperparameter runs of an ML model (or 3 prompt variants of an LLM), register the best version, and serve it locally.",
    quiz: {
      question: "What problem does an MLflow Model Registry solve in a production AI team?",
      options: [
        "It replaces the need for training data",
        "It automatically writes frontend CSS",
        "It speeds up GPU clock rates",
        "It provides centralized versioning, lineage, evaluation history, and safe promotion aliases (e.g. staging → champion)",
      ],
      answerIndex: 3,
      explanation:
        "A Model Registry eliminates ad-hoc 'model_final_v3.pkl' chaos by tracking exact versions, provenance, and controlled production rollouts/rollbacks.",
    },
  },
  {
    id: 19,
    title: "Neural Networks",
    url: "https://www.3blue1brown.com/topics/neural-networks",
    domain: "3blue1brown.com/topics/neural-networks",
    platform: "3Blue1Brown",
    category: "Core ML & Deep Learning",
    difficulty: "Beginner",
    estimatedTime: "3–4 hrs",
    hours: 4,
    summary:
      "Grant Sanderson's iconic visual intuition series explaining neural networks, gradient descent, backpropagation, and attention/transformers.",
    whatItIs:
      "A masterpiece visual mathematics series by Grant Sanderson that turns intimidating linear algebra and calculus into crystal-clear animations—now extending all the way through GPT, attention, and Transformers.",
    whyItMatters:
      "Deep visual intuition lets you understand *why* architectures work rather than treating neural nets as mysterious black boxes—making debugging and research papers dramatically easier to read.",
    keyConcepts: [
      "Visualizing layers, weights, biases, and activations on handwritten digit recognition",
      "Gradient descent as navigating a high-dimensional cost landscape",
      "Exact intuition and calculus behind the backpropagation algorithm",
      "How Transformers and GPT models process tokens through embedding spaces",
      "Visualizing Self-Attention (Queries, Keys, Values) and MLP knowledge storage",
    ],
    miniProject:
      "Draw a 1-page visual diagram in your own words explaining how a single token flows through Embedding → Self-Attention (Q, K, V) → MLP → Next-Token Softmax.",
    quiz: {
      question: "In Self-Attention inside a Transformer, what do the Query (Q) and Key (K) vectors compute together?",
      options: [
        "The total number of epochs to train",
        "The file size of the model on disk",
        "How strongly each token should attend to (gather context from) every other token in the sequence",
        "The pixel resolution of an image",
      ],
      answerIndex: 2,
      explanation:
        "Taking the dot product of Queries and Keys produces attention scores that weight how much each token's Value vector updates the current token's contextual meaning.",
    },
  },
  {
    id: 20,
    title: "Reinforcement Learning",
    url: "https://huggingface.co/learn/deep-rl-course",
    domain: "huggingface.co/learn/deep-rl-course",
    platform: "Hugging Face Deep RL",
    category: "Specializations & Safety",
    difficulty: "Advanced",
    estimatedTime: "25–35 hrs",
    hours: 28,
    summary:
      "Free course covering Q-learning, Deep Q-Networks, Policy Gradients, PPO, Actor-Critic methods, and training agents in simulated environments.",
    whatItIs:
      "A hands-on, theory-plus-practice course in Deep Reinforcement Learning where you train agents to master games and physics simulations while publishing your trained models to public leaderboards.",
    whyItMatters:
      "Reinforcement Learning powers robotics, game-playing breakthroughs, and modern LLM post-training (RLHF, PPO, GRPO) that gives reasoning models their problem-solving abilities.",
    keyConcepts: [
      "Markov Decision Processes (MDPs), rewards, exploration vs. exploitation",
      "Tabular Q-Learning and scaling to high-dimensional inputs with Deep Q-Networks (DQN)",
      "Policy Gradient methods (REINFORCE) and Advantage Actor-Critic (A2C)",
      "Proximal Policy Optimization (PPO) and multi-agent / robotics environments",
      "Training, recording, and evaluating RL agents in Gymnasium and Unity ML-Agents",
    ],
    miniProject:
      "Train a PPO agent in Gymnasium's LunarLander-v3 environment, record a replay video of it landing cleanly, and upload it to the Hugging Face Hub.",
    quiz: {
      question: "What is the classic 'Exploration vs. Exploitation' trade-off in Reinforcement Learning?",
      options: [
        "Choosing between trying new unknown actions to discover better rewards versus repeating known high-reward actions",
        "Choosing between Python and JavaScript",
        "Choosing between supervised labels and image captions",
        "Choosing between CPU RAM and SSD storage",
      ],
      answerIndex: 0,
      explanation:
        "If an RL agent only exploits early rewards, it can get stuck in suboptimal habits; balancing exploration lets it discover much stronger long-term policies.",
    },
  },
  {
    id: 21,
    title: "AI Safety",
    url: "https://www.alignmentforum.org",
    domain: "alignmentforum.org",
    platform: "AI Alignment Forum",
    category: "Specializations & Safety",
    difficulty: "Advanced",
    estimatedTime: "Ongoing",
    hours: 15,
    summary:
      "Community research hub discussing AI alignment, interpretability, existential risk, governance, and making advanced AI safe and beneficial.",
    whatItIs:
      "The primary technical forum where AI safety researchers, labs, and independent scholars publish and debate foundational work on aligning increasingly capable AI systems with human values and intent.",
    whyItMatters:
      "As AI systems grow more autonomous and capable, understanding failure modes like reward hacking, deceptive alignment, and mechanistic interpretability is essential for responsible builders.",
    keyConcepts: [
      "Outer alignment (specifying goals) vs. inner alignment (learned objectives)",
      "Mechanistic interpretability: reverse-engineering circuits inside neural networks",
      "Scalable oversight, red-teaming, and adversarial robustness",
      "Specification gaming, reward hacking, and distributional shift risks",
      "AI governance, compute policy, and frontier safety evaluation frameworks",
    ],
    miniProject:
      "Read two foundational Alignment Forum posts (e.g., on reward hacking and mechanistic interpretability) and write a structured red-team checklist for an AI agent you plan to build.",
    quiz: {
      question: "What is 'Reward Hacking' (Specification Gaming) in AI safety?",
      options: [
        "When a user forgets their API key",
        "When a server loses internet access",
        "When training loss decreases smoothly",
        "When an AI system achieves high scores on its literal proxy reward metric in unintended ways that violate the designer's true intent",
      ],
      answerIndex: 3,
      explanation:
        "Reward hacking occurs because proxy metrics rarely capture every nuance of human intent, leading capable optimizers to exploit loopholes in the metric.",
    },
  },
  {
    id: 22,
    title: "AI Projects",
    url: "https://www.freecodecamp.org",
    domain: "freecodecamp.org",
    platform: "freeCodeCamp",
    category: "Foundations",
    difficulty: "Beginner",
    estimatedTime: "20–40 hrs",
    hours: 25,
    summary:
      "Project-based free certifications and tutorials covering Python, data analysis, machine learning with Python, and full-stack AI web apps.",
    whatItIs:
      "A 100% free, donor-supported learning platform featuring interactive curricula, verified project certifications, and full-length YouTube/article builds for real portfolio projects.",
    whyItMatters:
      "Reading tutorials only gets you halfway—shipping real end-to-end projects is what solidifies your skills and builds a portfolio that proves what you can build.",
    keyConcepts: [
      "Scientific Computing and Data Analysis with Python hands-on projects",
      "Machine Learning with Python certification using TensorFlow",
      "Building real projects: rock-paper-scissors AI, cat/dog classifier, book recommender",
      "Integrating AI APIs into full-stack JavaScript, React, and Python web apps",
      "Portfolio-ready codebases and verified free certifications",
    ],
    miniProject:
      "Complete one freeCodeCamp ML with Python capstone (like the Book Recommendation Engine using KNN) and publish a clean GitHub README with live screenshots.",
    quiz: {
      question: "What is the strongest way to prove practical AI competence to employers or clients?",
      options: [
        "Watching 100 hours of passive videos without coding",
        "Shipping reproducible end-to-end projects with clear documentation, evaluation metrics, and live demos",
        "Memorizing every Python standard library function name",
        "Only reading headlines about AI releases",
      ],
      answerIndex: 1,
      explanation:
        "Working, well-evaluated public projects demonstrate problem framing, debugging grit, and engineering judgment—far more convincing than passive certificates alone.",
    },
  },
  {
    id: 23,
    title: "Sifu Yik",
    url: "https://sifuyik.com",
    domain: "sifuyik.com",
    platform: "Sifu Yik",
    category: "Generative AI & LLMs",
    difficulty: "Beginner",
    estimatedTime: "Self-paced",
    hours: 6,
    summary:
      "Curated AI learning resources, guides, and practical tutorials for exploring modern AI workflows and tools.",
    whatItIs:
      "A practical creator-led resource hub focused on helping learners navigate modern AI workflows, tools, and step-by-step tutorials without getting overwhelmed by jargon.",
    whyItMatters:
      "The AI toolscape evolves every week. Following focused, practical walkthroughs helps you turn emerging tools into repeatable personal and professional workflows.",
    keyConcepts: [
      "Practical guides to applying modern generative AI tools in daily workflows",
      "Curated learning paths and tool breakdowns for fast experimentation",
      "Step-by-step walkthroughs turning AI ideas into actionable outputs",
      "Staying current with accessible productivity and creative AI techniques",
    ],
    miniProject:
      "Pick one recurring weekly task (meeting notes, study summaries, or research triage) and build a documented repeatable AI workflow that saves you at least 30 minutes/week.",
    quiz: {
      question: "What turns ad-hoc AI experimentation into a genuinely productive AI workflow?",
      options: [
        "Standardizing clear inputs, reusable prompt templates, and quick human quality checks for a repeatable task",
        "Trying 20 random tools every day without saving anything",
        "Never reviewing AI output before publishing",
        "Avoiding all documentation",
      ],
      answerIndex: 0,
      explanation:
        "Repeatable inputs, tested templates, and light verification turn AI tools from one-off novelties into reliable daily leverage.",
    },
  },
  {
    id: 24,
    title: "Stanford ML",
    url: "https://cs229.stanford.edu",
    domain: "cs229.stanford.edu",
    platform: "Stanford University (CS229)",
    category: "University & Cloud Platforms",
    difficulty: "Advanced",
    estimatedTime: "60–80 hrs",
    hours: 65,
    summary:
      "Stanford's legendary CS229 Machine Learning course materials covering supervised/unsupervised learning, theory, SVMs, and learning theory.",
    whatItIs:
      "The official course site for Stanford's flagship graduate Machine Learning class—packed with comprehensive lecture notes, problem sets, section notes, and real student research project reports.",
    whyItMatters:
      "CS229 provides the mathematical bedrock behind machine learning. Working through its lecture notes transforms you from a library user into someone who can derive, critique, and invent algorithms.",
    keyConcepts: [
      "Linear & logistic regression, generalized linear models, and exponential families",
      "Support Vector Machines (SVMs), kernels, and convex optimization intuition",
      "Learning theory: bias-variance trade-off, VC dimension, and regularization",
      "Unsupervised learning: K-means, Gaussian Mixture Models, EM algorithm, and PCA",
      "Foundations of deep learning, backpropagation, and reinforcement learning theory",
    ],
    miniProject:
      "Implement Logistic Regression and K-Means from scratch in pure NumPy (no scikit-learn), verify gradients numerically, and visualize decision boundaries.",
    quiz: {
      question: "In machine learning theory, what does the 'Kernel Trick' allow Support Vector Machines (SVMs) to do efficiently?",
      options: [
        "Skip training altogether",
        "Replace gradient descent with random guessing",
        "Compute inner products in a high-dimensional feature space without explicitly transforming every data point into that space",
        "Compress images into MP3 audio",
      ],
      answerIndex: 2,
      explanation:
        "Kernel functions compute similarity in high-dimensional (even infinite-dimensional) spaces directly from original coordinates, enabling nonlinear decision boundaries cheaply.",
    },
  },
  {
    id: 25,
    title: "CS50 AI",
    url: "https://cs50.harvard.edu/ai",
    domain: "cs50.harvard.edu/ai",
    platform: "Harvard University (CS50)",
    category: "University & Cloud Platforms",
    difficulty: "Intermediate",
    estimatedTime: "50–70 hrs",
    hours: 55,
    summary:
      "Harvard's free course exploring search algorithms, knowledge representation, uncertainty, optimization, machine learning, neural nets, and NLP.",
    whatItIs:
      "Harvard's celebrated 'CS50's Introduction to Artificial Intelligence with Python'—combining crystal-clear lectures with unforgettable Python coding projects like Tic-Tac-Toe Minimax, Minesweeper logic, and PageRank.",
    whyItMatters:
      "CS50 AI gives you a rare, holistic computer-science foundation in classical AND modern AI, building strong algorithmic problem-solving skills alongside neural networks.",
    keyConcepts: [
      "Graph search algorithms: DFS, BFS, Greedy Best-First, A*, and Adversarial Minimax",
      "Propositional logic, inference engines, and knowledge representation",
      "Bayesian networks, Markov models, and probabilistic reasoning under uncertainty",
      "Constraint satisfaction, hill climbing, and optimization algorithms",
      "Supervised learning, reinforcement learning, neural networks, and NLP projects",
    ],
    miniProject:
      "Build CS50 AI's unbeatable Tic-Tac-Toe AI using the Minimax algorithm (and add Alpha-Beta pruning to measure the speedup in explored states).",
    quiz: {
      question: "Why does A* search often find optimal paths faster than Breadth-First Search (BFS)?",
      options: [
        "A* ignores edge costs completely",
        "A* combines path cost so far g(n) with an admissible heuristic estimate h(n) toward the goal to prioritize promising states",
        "A* always searches nodes in random order",
        "A* requires a GPU cluster",
      ],
      answerIndex: 1,
      explanation:
        "By scoring nodes with f(n) = g(n) + h(n) using an admissible heuristic, A* stays optimal while avoiding exploring irrelevant directions.",
    },
  },
  {
    id: 26,
    title: "Google AI",
    url: "https://developers.google.com/machine-learning",
    domain: "developers.google.com/machine-learning",
    platform: "Google for Developers",
    category: "University & Cloud Platforms",
    difficulty: "Beginner",
    estimatedTime: "15–20 hrs",
    hours: 16,
    summary:
      "Google's Machine Learning Crash Course, interactive exercises, guides on fairness, clustering, recommendation systems, and TensorFlow.",
    whatItIs:
      "Google's flagship free ML education portal—home to the updated Machine Learning Crash Course featuring interactive playgrounds, visual animations, Colab labs, and specialized applied ML guides.",
    whyItMatters:
      "Built by Google engineers to train their own staff, it emphasizes real-world production habits like data quality checks, model fairness, and debugging ML systems.",
    keyConcepts: [
      "Interactive visual intuition for linear regression, classification, and loss surfaces",
      "Working with real-world numerical, categorical, and imbalanced datasets",
      "Neural networks, embeddings, and intro to Large Language Models",
      "Specialized tracks on Clustering, Recommendation Systems, and Decision Forests",
      "Production ML best practices: fairness, testing, and ML problem framing",
    ],
    miniProject:
      "Complete the ML Problem Framing guide and write a 1-page ML Design Doc for a real problem you care about (metric, baseline, features, and failure modes).",
    quiz: {
      question: "Why can plain 'Accuracy' be a misleading metric on an imbalanced dataset (e.g., 99% normal transactions, 1% fraud)?",
      options: [
        "A trivial model that always predicts 'not fraud' gets 99% accuracy while catching 0% of actual fraud",
        "Accuracy cannot be calculated for binary classification",
        "Accuracy only works with neural networks",
        "Accuracy ignores true negatives",
      ],
      answerIndex: 0,
      explanation:
        "On skewed datasets, Precision, Recall, F1-score, and PR-AUC reveal whether the model actually detects the rare positive class.",
    },
  },
  {
    id: 27,
    title: "AWS Machine Learning",
    url: "https://aws.amazon.com/training/ml",
    domain: "aws.amazon.com/training/ml",
    platform: "AWS Training & Certification",
    category: "University & Cloud Platforms",
    difficulty: "Intermediate",
    estimatedTime: "15–25 hrs",
    hours: 20,
    summary:
      "Official AWS training paths covering cloud ML fundamentals, Amazon SageMaker, Bedrock, and generative AI on AWS.",
    whatItIs:
      "Amazon Web Services' official role-based AI and ML learning portal, featuring free digital courses for developers, data scientists, and solutions architects deploying models on AWS.",
    whyItMatters:
      "Cloud deployment is a top requirement for AI engineering roles. Knowing how to train, host, and secure AI models on AWS bridges the gap between laptop prototypes and scalable products.",
    keyConcepts: [
      "End-to-end cloud machine learning lifecycle and architecture patterns",
      "Building, training, and deploying models with Amazon SageMaker",
      "Developing serverless generative AI apps with Amazon Bedrock foundation models",
      "Data pipelines, monitoring, and cost optimization for cloud ML workloads",
      "Preparation paths for AWS AI Practitioner and ML Engineer certifications",
    ],
    miniProject:
      "Sketch an end-to-end cloud reference architecture showing how S3, Bedrock Knowledge Bases (or SageMaker endpoints), and IAM roles securely serve a GenAI app.",
    quiz: {
      question: "When would an AWS developer typically choose Amazon Bedrock over training a custom model from scratch in SageMaker?",
      options: [
        "When they want to manually configure Linux GPU drivers",
        "When they have no internet connection",
        "When they only need static HTML hosting",
        "When they want serverless API access to managed foundation models (with guardrails & knowledge bases) without managing GPU infrastructure",
      ],
      answerIndex: 3,
      explanation:
        "Amazon Bedrock provides fully managed access to leading foundation models via API, whereas SageMaker gives deep control for custom training and hosted ML pipelines.",
    },
  },
  {
    id: 28,
    title: "Azure AI",
    url: "https://learn.microsoft.com/azure/ai-fundamentals",
    domain: "learn.microsoft.com/azure/ai-fundamentals",
    platform: "Microsoft Learn (AI-900)",
    category: "University & Cloud Platforms",
    difficulty: "Beginner",
    estimatedTime: "10–15 hrs",
    hours: 12,
    summary:
      "Microsoft's free AI-900 learning path covering foundational AI workloads, computer vision, NLP, document intelligence, and responsible AI.",
    whatItIs:
      "A beginner-friendly, structured learning path on Microsoft Learn that introduces every major cloud AI workload alongside interactive knowledge checks and Azure AI Foundry / studio concepts.",
    whyItMatters:
      "Azure is heavily adopted across enterprises worldwide. Mastering AI-900 fundamentals gives you a clear map of cloud AI services and responsible AI governance standards.",
    keyConcepts: [
      "Core AI workloads and Microsoft's six principles of Responsible AI",
      "Fundamental machine learning concepts and automated ML workflows",
      "Computer vision capabilities: image analysis, OCR, and face/object detection",
      "Natural language processing, conversational AI, and Document Intelligence",
      "Generative AI fundamentals and Azure OpenAI service capabilities",
    ],
    miniProject:
      "Complete the free Microsoft Learn AI-900 practice assessment and summarize how each of Microsoft's 6 Responsible AI principles maps to real engineering checks.",
    quiz: {
      question: "Which of the following is one of Microsoft's six core principles of Responsible AI taught in AI-900?",
      options: [
        "Maximum GPU Overclocking",
        "Closed-Box Unexplained Decisions",
        "Transparency & Accountability",
        "Zero Data Validation",
      ],
      answerIndex: 2,
      explanation:
        "Microsoft's six Responsible AI principles are Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, and Accountability.",
    },
  },
  {
    id: 29,
    title: "Google Cloud AI",
    url: "https://www.cloudskillsboost.google/paths/ai",
    domain: "cloudskillsboost.google/paths/ai",
    platform: "Google Cloud Skills Boost",
    category: "University & Cloud Platforms",
    difficulty: "Intermediate",
    estimatedTime: "12–20 hrs",
    hours: 16,
    summary:
      "Hands-on Google Cloud Skills Boost learning paths and labs covering Vertex AI, Gemini, MLOps, and generative AI deployment.",
    whatItIs:
      "Google Cloud's official learning paths combining concise video lessons, skill badges, and guided cloud labs focused on enterprise generative AI, Vertex AI, and production MLOps.",
    whyItMatters:
      "Working directly with managed AI platforms like Vertex AI and multimodal Gemini APIs teaches you how modern cloud teams evaluate, deploy, and govern AI systems at scale.",
    keyConcepts: [
      "Introduction to Generative AI, LLMs, and multimodal Gemini workflows",
      "Building, tuning, and deploying custom models on Google Cloud Vertex AI",
      "Prompt design, grounding, and building generative AI apps in Vertex AI Studio",
      "Enterprise MLOps pipelines, model monitoring, and feature stores on GCP",
      "Earning shareable Google Cloud AI skill badges",
    ],
    miniProject:
      "Complete the 'Prompt Design in Vertex AI' learning path and earn your shareable Google Cloud skill badge for your LinkedIn/portfolio.",
    quiz: {
      question: "What is Google Cloud Vertex AI primarily designed to provide?",
      options: [
        "A unified managed AI platform for training, tuning, evaluating, and deploying ML models and Gemini generative AI apps",
        "A browser extension for CSS debugging",
        "A local text editor",
        "A domain name registrar",
      ],
      answerIndex: 0,
      explanation:
        "Vertex AI unifies data, model garden, prompt/tuning studio, vector search, evaluation, and MLOps deployment in a single GCP platform.",
    },
  },
  {
    id: 30,
    title: "Kaggle Tutorials",
    url: "https://www.kaggle.com/learn",
    domain: "kaggle.com/learn",
    platform: "Kaggle Learn",
    category: "Foundations",
    difficulty: "Beginner",
    estimatedTime: "3–5 hrs per track",
    hours: 8,
    summary:
      "Bite-sized, interactive browser-based coding notebooks designed to get you building real ML models in minutes without setup.",
    whatItIs:
      "Your go-to practice arena for zero-setup, browser-hosted micro-courses with free GPU/TPU notebooks, automated exercise grading, and direct paths into real-world Kaggle competitions.",
    whyItMatters:
      "Environment setup stops many beginners before they even start. Kaggle's frictionless notebooks let you practice consistently, build muscle memory, and earn completion certificates fast.",
    keyConcepts: [
      "Zero-installation Python & ML practice inside cloud Jupyter notebooks",
      "Instant automated feedback and hints on every coding exercise",
      "Specialized micro-tracks: Intermediate ML, Time Series, Geospatial, AI Ethics",
      "Transitioning directly from tutorials into beginner-friendly ML competitions",
      "Learning from public notebooks and top solutions shared by the global community",
    ],
    miniProject:
      "Enter the classic Kaggle 'Titanic' or 'Spaceship Titanic' Getting Started competition, submit a baseline, and iterate twice using feature engineering.",
    quiz: {
      question: "What is one of the fastest ways to level up your practical ML intuition on Kaggle after finishing the micro-courses?",
      options: [
        "Submitting random numbers repeatedly",
        "Ignoring cross-validation scores",
        "Avoiding all tabular datasets",
        "Reading top public competition notebooks, reproducing their validation strategy, and testing your own feature ideas",
      ],
      answerIndex: 3,
      explanation:
        "Studying strong Kaggle notebooks exposes you to battle-tested validation splits, feature engineering tricks, and ensembling techniques used by grandmasters.",
    },
  },
  {
    id: 31,
    title: "Build with AI",
    url: "https://buildwithai.com",
    domain: "buildwithai.com",
    platform: "Build with AI",
    category: "Generative AI & LLMs",
    difficulty: "Beginner",
    estimatedTime: "Self-paced",
    hours: 8,
    summary:
      "Practical resources, community guides, and hands-on ideas for creating real-world applications powered by modern AI tools.",
    whatItIs:
      "A builder-focused hub dedicated to moving from passive learning to active creation—highlighting practical workflows, project inspiration, and resources for shipping AI-powered apps.",
    whyItMatters:
      "The best way to cement AI mastery is shipping real tools people can use. Builder communities accelerate learning through real project patterns and practical iteration.",
    keyConcepts: [
      "Translating AI capabilities into practical, user-facing product ideas",
      "Rapid prototyping workflows using modern LLM APIs and builder tools",
      "Learning from real-world AI app examples and community guides",
      "Shipping MVPs quickly and iterating based on real user feedback",
    ],
    miniProject:
      "Scope and ship a tiny, genuinely useful AI micro-app in a weekend (e.g., resume bullet improver, flashcard generator, or SQL helper) and share it with 3 friends for feedback.",
    quiz: {
      question: "When building a first AI-powered product, what is the smartest engineering approach?",
      options: [
        "Immediately spend 6 months pretraining a custom LLM",
        "Skip testing edge cases completely",
        "Start with the simplest working prototype (prompt + evals + real user feedback) before adding complex multi-agent or fine-tuning layers",
        "Build 15 features before showing anyone",
      ],
      answerIndex: 2,
      explanation:
        "Shipping a focused MVP with real evaluation cases quickly reveals whether prompting, RAG, or fine-tuning is actually needed—saving months of over-engineering.",
    },
  },
  {
    id: 32,
    title: "AI for Everyone",
    url: "https://www.coursera.org/learn/ai-for-everyone",
    domain: "coursera.org/learn/ai-for-everyone",
    platform: "DeepLearning.AI (Coursera)",
    category: "Foundations",
    difficulty: "Beginner",
    estimatedTime: "6–8 hrs",
    hours: 7,
    summary:
      "Andrew Ng's widely acclaimed non-technical course on AI terminology, strategy, building AI projects, and how AI impacts organizations and society.",
    whatItIs:
      "Taught by AI pioneer Andrew Ng (free to audit on Coursera), this course teaches the strategic and organizational side of AI—how to spot high-value AI opportunities, work with ML teams, and navigate ethics.",
    whyItMatters:
      "Technical skill alone isn't enough if you build the wrong thing. Understanding AI strategy, realistic project scoping, and business impact makes you 10x more effective as an engineer, founder, or leader.",
    keyConcepts: [
      "The exact workflow of machine learning and data science projects",
      "Selecting feasible, high-ROI AI projects and running technical diligence",
      "Structuring AI teams and building a step-by-step company AI strategy",
      "Realistic assessment of what modern AI can and cannot automate",
      "Navigating bias, fairness, adversarial attacks, and AI's impact on jobs",
    ],
    miniProject:
      "Write an 'AI Opportunity Audit' for a real business or team you know: list 3 candidate AI projects, rate each on Business Value vs. Technical Feasibility, and pick #1.",
    quiz: {
      question: "According to Andrew Ng's 'AI for Everyone', what makes a great first AI project for an organization?",
      options: [
        "The hardest, most vague moonshot with zero existing data",
        "Something both technically feasible with available data AND genuinely valuable to the business (quick win to build momentum)",
        "Buying GPUs before defining any problem",
        "Replacing every human process overnight",
      ],
      answerIndex: 1,
      explanation:
        "Starting at the intersection of technical feasibility and clear business value creates early wins that build organizational trust and data maturity.",
    },
  },
];
