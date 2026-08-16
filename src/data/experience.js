export const experience = [
  {
    id: 'cmu',
    role: 'Research Associate (MLOps Engineer)',
    org: 'Carnegie Mellon University (AI4Healthcare Research Lab)',
    period: 'November 2025 to present',
    summary:
      'Designing and training deep learning models for cardiovascular screening on multimodal physiological signals, and building LLM-powered clinical workflows.',
    bullets: [
      'Designed and trained deep learning models (PyTorch) for cardiovascular screening on multimodal physiological signals, covering the full lifecycle: data preparation, feature engineering, training, evaluation, and deployment.',
      'Built LLM-powered multi-agent clinical workflows using LangGraph, integrating LLM APIs, structured prompting, and retrieval over domain corpora to produce auditable diagnostic reasoning traces.',
      'Applied uncertainty quantification and calibration methods (conformal prediction) to guarantee model reliability under distribution shift — a core responsible-AI requirement for clinical deployment.',
      'Containerized and served 8+ ML inference pipelines with Docker (multi-stage builds, resource constraints), improving reproducibility by 60% and service scalability by 40%.',
      'Debugged end-to-end failures across ingestion, model serving, and API layers with ML and clinical teams, cutting mean resolution time by 45%.',
    ],
  },
  {
    id: 'smartagro',
    role: 'Machine Learning Engineer (Computer Vision)',
    org: 'SmartAgro Robotics Engineering Limited',
    period: 'May 2026 to June 2026',
    summary:
      'Built end-to-end CV pipelines on field-collected imagery for crop detection.',
    bullets: [
      'Built end-to-end CV pipelines (data ingestion, annotation, augmentation, training, and inference) on field-collected imagery, improving detection accuracy to 91% mAP / 89% precision on target crops.',
    ],
  },
  {
    id: 'songdis',
    role: 'Machine Learning Engineer',
    org: 'SongDis',
    period: 'March 2026 to April 2026',
    summary:
      'Engineered a production-grade service to detect AI-generated music via spectral artifact analysis.',
    bullets: [
      'Engineered a production-grade, cloud-native service to detect AI-generated music from platforms like Suno and Udio, achieving 0.96 AUROC (94% accuracy) via spectral deconvolution artifact analysis and ONNX-based inference.',
      'Designed and implemented an asynchronous, queue-based inference pipeline (pre-signed S3 uploads, SQS FIFO job queue, ECS Fargate workers, and RDS persistence) processing ~200 audio files per hour by decoupling ingestion from compute.',
    ],
  },
  {
    id: 'kataza',
    role: 'AI Engineer (LLM Operations)',
    org: 'KATAZA Technologies Limited',
    period: 'July 2025 to November 2025',
    summary:
      'Owned the full GenAI lifecycle for enterprise RAG applications, from retrieval tuning to CI/CD and observability.',
    bullets: [
      'Built and shipped production LLM applications for multiple enterprise use cases, owning the full GenAI lifecycle: prompt engineering, embeddings, vector retrieval, RAG pipeline design, evaluation, and serving.',
      'Tuned retrieval quality through chunking strategy, embedding model selection, and re-ranking, improving answer relevance and reducing hallucination on client document corpora.',
      'Built and maintained Jenkins CI/CD pipelines (multibranch, webhooks, automated test stages), cutting development-to-production cycle time by 20%.',
      'Implemented observability and alerting across AI workloads (CloudWatch, Prometheus, Grafana), sustaining 99.9% uptime.',
    ],
  },
  {
    id: 'luuke45',
    role: 'LLM Engineer (Internship)',
    org: 'Luuke45',
    period: 'March 2025 to June 2025',
    summary:
      'Built agentic GenAI features and the cloud-native infrastructure behind them.',
    bullets: [
      'Contributed to developing LLM-powered features for a generative business-intelligence platform, building agentic workflows that translate natural-language queries into data insights, visualizations, and recommendations.',
      'Designed and deployed the supporting cloud-native infrastructure — Kubernetes, Helm, and GitOps (ArgoCD) on AWS — with GitHub Actions CI/CD and Prometheus/Grafana/Loki observability for reliable, automated delivery.',
    ],
  },
]

export const education = [
  {
    id: 'cmu-msc',
    school: 'Carnegie Mellon University',
    program: 'M.Sc. — Engineering Artificial Intelligence',
    period: 'July 2023 to December 2024',
  },
  {
    id: 'futminna',
    school: 'Federal University of Technology, Minna, Nigeria',
    program: 'B.Tech — Pure and Applied Physics',
    period: 'September 2013 to October 2018',
  },
]
