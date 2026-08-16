export const projects = [
  {
    id: 'spectral-fakeprint',
    kind: 'Production service',
    title: 'Spectral Fakeprint Detection Service for AI-Generated Music',
    description:
      'A production inference service that detects AI-generated audio from platforms like Suno and Udio. Extracts fakeprint features from the 1–8 kHz spectral band and serves predictions via an async, queue-based architecture on AWS Fargate.',
    stack: ['Python', 'FastAPI', 'ONNX', 'AWS Fargate', 'S3', 'SQS', 'RDS', 'API Gateway', 'Terraform'],
    // TODO: replace with this project's actual repo URL
    github: 'https://github.com/DAMILARE1012',
  },
  {
    id: 'blockchain-anomaly',
    kind: 'MLOps pipeline',
    title: 'Real-Time Blockchain Anomaly Detection System',
    description:
      'A production-grade MLOps pipeline that ingests live Bitcoin transactions via WebSocket with sub-second latency, engineers features through a Feast feature store, detects anomalies and whale movements with Isolation Forest models tracked in MLflow, orchestrates automated retraining with Prefect, and delivers real-time alerts via Telegram — fully containerized on Terraform-provisioned infrastructure with Prometheus/Grafana observability and GitHub Actions CI/CD.',
    stack: ['FastAPI', 'Scikit-learn', 'Prefect', 'MLflow', 'Docker', 'PostgreSQL', 'Redis', 'Prometheus', 'Grafana', 'GitHub Actions'],
    // TODO: replace with this project's actual repo URL
    github: 'https://github.com/DAMILARE1012',
  },
  {
    id: 'fraud-acl',
    kind: 'Fraud detection system',
    title: 'Intelligent Cross-Platform Fraud Prevention & Anti-Corruption Layer (ACL)',
    description:
      'A production-ready fraud detection system using the Anti-Corruption Layer pattern to ingest transactions from heterogeneous banking sources (COBOL mainframes, REST APIs, fintech aggregators), translate them into a canonical domain model via isolated adapters, engineer temporal/entity/aggregate features, and detect anomalies using Isolation Forest — enabling multi-source fraud screening without coupling core ML logic to external system formats.',
    stack: ['Python', 'FastAPI', 'Scikit-learn', 'Docker', 'MLflow', 'API Gateway'],
    // TODO: replace with this project's actual repo URL
    github: 'https://github.com/DAMILARE1012',
  },
]
