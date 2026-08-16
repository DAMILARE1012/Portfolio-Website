export const skillPillars = [
  {
    id: 'production-ml',
    icon: 'cpu',
    title: 'Production ML systems',
    description:
      'Classical ML and deep learning with PyTorch, TensorFlow, and Scikit-learn — feature engineering, hyperparameter optimization, and inference-optimized model serving.',
  },
  {
    id: 'genai',
    icon: 'sparkles',
    title: 'Generative AI & LLMs',
    description:
      'RAG pipelines, embeddings, and vector search (FAISS, OpenSearch) with LangChain and LangGraph — prompt engineering, multi-agent workflows, and LLM evaluation.',
  },
  {
    id: 'cloud-mlops',
    icon: 'cloud',
    title: 'Cloud-native MLOps',
    description:
      'AWS and Azure services, Docker/Kubernetes orchestration, and CI/CD for ML with MLflow, DVC, and Kubeflow — plus Prometheus/Grafana observability.',
  },
]

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages & Data',
    items: ['Python', 'SQL', 'Bash', 'Git', 'PostgreSQL', 'Redis', 'Pandas/NumPy'],
  },
  {
    id: 'ml-dl',
    title: 'ML & Deep Learning',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'XGBoost',
      'ONNX',
      'Isolation Forest',
      'Feature engineering',
      'Hyperparameter optimization (Optuna, Hyperopt)',
      'Model compression & inference optimization',
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI & LLMs',
    items: [
      'LLM APIs',
      'Prompt engineering',
      'Retrieval-Augmented Generation (RAG)',
      'Embeddings',
      'Vector databases (FAISS, OpenSearch)',
      'LangChain',
      'LangGraph',
      'Multi-agent workflows',
      'LLM evaluation & guardrails',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud AI/ML Platforms',
    items: [
      'AWS (SageMaker, Bedrock-compatible workflows, ECS Fargate, EC2, EKS, S3, RDS, SQS, Lambda, API Gateway, VPC, CloudWatch)',
      'Azure (Azure ML, AKS, ACR, Key Vault, Blob Storage)',
    ],
  },
  {
    id: 'mlops',
    title: 'MLOps & Pipelines',
    items: [
      'MLflow (tracking, model registry, aliases)',
      'DVC',
      'Kubeflow',
      'Prefect',
      'Feast feature store',
      'Great Expectations',
      'Model versioning',
      'CI/CD for ML',
    ],
  },
  {
    id: 'containers',
    title: 'Containers & Orchestration',
    items: ['Docker (multi-stage builds)', 'Kubernetes', 'Helm', 'ArgoCD'],
  },
  {
    id: 'cicd',
    title: 'CI/CD & IaC',
    items: ['GitHub Actions', 'Jenkins', 'Terraform'],
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Responsible AI',
    items: [
      'Prometheus',
      'Grafana',
      'Loki',
      'Evidently AI',
      'Drift detection',
      'Model calibration',
      'Uncertainty quantification (conformal prediction)',
      'Explainability',
    ],
  },
]
