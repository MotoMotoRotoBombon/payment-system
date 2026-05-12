infra/
├── modules/
│   ├── networking/      # VPC, subnets, security groups
│   ├── database/        # RDS PostgreSQL
│   ├── compute/         # ECS Fargate + ECR (or Lambda)
│   ├── api-gateway/     # REST API
│   ├── storage/         # S3 buckets
│   ├── messaging/       # SQS queues, SNS topics
│   ├── monitoring/      # CloudWatch, alarms
│   └── iam/             # Roles, policies
├── environments/
│   ├── dev/
│   ├── staging/
│   └── prod/
├── backend.tf          # S3 state + DynamoDB lock
└── providers.tf


Key resources:
- ECS Fargate for backend (more interview-relevant than Lambda for a persistent API)
- RDS PostgreSQL with read replicas
- API Gateway as entry point
- SQS for async webhooks delivery
- SNS for domain events
- S3 for evidence uploads (disputes)
- IAM least-privilege roles per service
- WAF on API Gateway