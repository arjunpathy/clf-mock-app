import { DomainCode, DomainInfo, Question } from "@/lib/types";

export const DOMAIN_INFO: Record<DomainCode, DomainInfo> = {
  CC: { name: "Cloud Concepts", weight: 24, color: "#5C8DF0" },
  SEC: { name: "Security and Compliance", weight: 30, color: "#C9862A" },
  TECH: { name: "Cloud Technology & Services", weight: 34, color: "#1F8F63" },
  BILL: { name: "Billing, Pricing & Support", weight: 12, color: "#8B6BD1" }
};

export const QUESTIONS: Question[] = [
  {
    id: "CC-1",
    domain: "CC",
    type: "single",
    prompt:
      "Which of the following BEST describes the AWS shared responsibility model as it applies to security for Amazon EC2?",
    options: [
      "AWS is responsible for security \u201cof\u201d the cloud; the customer is responsible for security \u201cin\u201d the cloud",
      "AWS is responsible for securing the guest operating system and all data",
      "The customer is responsible for the physical security of the data center",
      "AWS assumes full security responsibility once an instance is launched"
    ],
    answer: [0],
    explanation:
      "AWS secures the underlying infrastructure (hardware, facilities, networking), while the customer secures what they put in the cloud \u2014 guest OS, data, and access configuration."
  },
  {
    id: "CC-2",
    domain: "CC",
    type: "single",
    prompt:
      "A company currently spends weeks procuring and configuring physical servers before a new project can start. After moving to AWS, the same resources can be provisioned in minutes. Which cloud characteristic does this illustrate?",
    options: ["Economies of scale", "Agility", "Elasticity", "Fault tolerance"],
    answer: [1],
    explanation:
      "Agility refers to the increased speed and ease with which cloud resources can be developed, tested, and provisioned compared to on-premises procurement cycles."
  },
  {
    id: "CC-3",
    domain: "CC",
    type: "multi",
    prompt: "Which TWO of the following are pillars of the AWS Well-Architected Framework?",
    options: [
      "Operational excellence",
      "Performance efficiency",
      "Marketing efficiency",
      "Financial excellence",
      "Sales enablement"
    ],
    answer: [0, 1],
    explanation:
      "The AWS Well-Architected Framework has six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability. \u201cMarketing efficiency,\u201d \u201cfinancial excellence,\u201d and \u201csales enablement\u201d are not pillars."
  },
  {
    id: "CC-4",
    domain: "CC",
    type: "single",
    prompt:
      "A company previously paid upfront for physical servers regardless of how much capacity was actually used. On AWS, the company pays only for the compute it consumes. Which cloud economic benefit does this describe?",
    options: [
      "Trade capital expense for variable expense",
      "Go global in minutes",
      "Increase speed and agility",
      "Stop spending money running and maintaining data centers"
    ],
    answer: [0],
    explanation:
      "This describes shifting from CapEx (large upfront investment) to OpEx (pay only for what you use), one of AWS's six advantages of cloud computing."
  },
  {
    id: "CC-5",
    domain: "CC",
    type: "single",
    prompt: "Which of the following is an example of vertical scaling?",
    options: [
      "Adding more Amazon EC2 instances behind a load balancer",
      "Increasing an EC2 instance's type from t3.medium to t3.xlarge",
      "Distributing traffic across multiple Availability Zones",
      "Adding read replicas to a database"
    ],
    answer: [1],
    explanation:
      "Vertical scaling means increasing the resources (CPU, memory) of a single instance. Adding more instances is horizontal scaling."
  },
  {
    id: "CC-6",
    domain: "CC",
    type: "single",
    prompt: "What is an AWS Availability Zone (AZ)?",
    options: [
      "A single building that houses all of a Region's servers",
      "One or more discrete data centers with redundant power, networking, and connectivity, isolated from failures in other AZs",
      "A logical container for edge locations only",
      "A grouping of countries that share a data residency policy"
    ],
    answer: [1],
    explanation:
      "An AZ consists of one or more physically separate data centers with independent power and networking, designed so that a failure in one AZ does not affect others in the same Region."
  },
  {
    id: "CC-7",
    domain: "CC",
    type: "single",
    prompt: "Which of the following is NOT one of the six advantages of cloud computing as described by AWS?",
    options: [
      "Trade capital expense for variable expense",
      "Stop guessing capacity",
      "Go global in minutes",
      "Eliminate the need for a shared responsibility model"
    ],
    answer: [3],
    explanation:
      "The shared responsibility model still applies in the cloud \u2014 it is not eliminated. It defines which security tasks AWS handles and which the customer handles."
  },
  {
    id: "CC-8",
    domain: "CC",
    type: "single",
    prompt:
      "A company wants to migrate an application to AWS \u201cas-is,\u201d with minimal code changes, to minimize migration time. Which of the 6 R\u2019s migration strategies does this describe?",
    options: ["Refactor", "Rehost", "Replatform", "Repurchase"],
    answer: [1],
    explanation: "Rehosting, often called \u201clift-and-shift,\u201d moves an application to the cloud with little to no modification."
  },
  {
    id: "CC-9",
    domain: "CC",
    type: "single",
    prompt: "Which statement BEST describes elasticity in the context of cloud computing?",
    options: [
      "The ability to permanently over-provision a server so it never runs out of capacity",
      "The ability to automatically scale compute resources up or down to match demand",
      "A guarantee that a workload will never experience downtime",
      "A billing model where AWS estimates future usage on your behalf"
    ],
    answer: [1],
    explanation:
      "Elasticity is the ability of a system to acquire resources as demand increases and release them automatically as demand decreases."
  },
  {
    id: "CC-10",
    domain: "CC",
    type: "single",
    prompt:
      "A startup wants to serve customers in Europe and Asia with low latency, without purchasing or building any physical data centers. Which AWS global infrastructure concept primarily enables this?",
    options: ["Placement groups", "AWS Regions", "Auto Scaling groups", "Dedicated Hosts"],
    answer: [1],
    explanation:
      "Deploying an application into AWS Regions physically closer to end users reduces latency, without the company owning any physical infrastructure."
  },
  {
    id: "SEC-1",
    domain: "SEC",
    type: "single",
    prompt:
      "Which AWS service enables you to centrally create and manage cryptographic keys used to encrypt data across AWS services?",
    options: ["AWS Secrets Manager", "AWS Key Management Service (KMS)", "AWS Certificate Manager", "AWS IAM"],
    answer: [1],
    explanation:
      "AWS KMS lets you create, manage, and control cryptographic keys used to encrypt data across a wide range of AWS services and your own applications."
  },
  {
    id: "SEC-2",
    domain: "SEC",
    type: "single",
    prompt:
      "An auditor asks a company to provide evidence of AWS's compliance certifications, such as ISO 27001 and PCI DSS. Which AWS service should the company use to access these reports?",
    options: ["AWS Artifact", "AWS Config", "Amazon Inspector", "AWS Trusted Advisor"],
    answer: [0],
    explanation:
      "AWS Artifact is a self-service portal for on-demand access to AWS compliance reports and select online agreements."
  },
  {
    id: "SEC-3",
    domain: "SEC",
    type: "single",
    prompt:
      "Which IAM feature allows an application running on an EC2 instance to obtain temporary, automatically rotated credentials instead of storing long-term access keys?",
    options: ["IAM user", "IAM group", "IAM role", "IAM policy"],
    answer: [2],
    explanation:
      "IAM roles provide temporary security credentials that can be assumed by trusted entities, such as an EC2 instance, avoiding the need to embed long-term credentials."
  },
  {
    id: "SEC-4",
    domain: "SEC",
    type: "single",
    prompt:
      "Which AWS service uses machine learning and threat intelligence feeds to continuously monitor an account for malicious or unauthorized activity?",
    options: ["AWS Shield", "Amazon GuardDuty", "AWS WAF", "AWS Config"],
    answer: [1],
    explanation:
      "Amazon GuardDuty is a threat detection service that continuously monitors for malicious activity and unauthorized behavior using machine learning and threat intelligence."
  },
  {
    id: "SEC-5",
    domain: "SEC",
    type: "multi",
    prompt:
      "Which TWO AWS services would help protect a public-facing web application from common exploits (such as SQL injection) and from distributed denial-of-service (DDoS) attacks?",
    options: ["AWS WAF", "AWS Shield", "Amazon Macie", "AWS Config", "Amazon Inspector"],
    answer: [0, 1],
    explanation:
      "AWS WAF filters malicious web traffic patterns such as SQL injection and cross-site scripting, while AWS Shield protects against DDoS attacks. Macie is for sensitive-data discovery, Config is for compliance auditing, and Inspector is for vulnerability scanning."
  },
  {
    id: "SEC-6",
    domain: "SEC",
    type: "single",
    prompt:
      "Under the AWS shared responsibility model, who is responsible for patching the guest operating system on an unmanaged Amazon EC2 instance?",
    options: ["AWS", "The customer", "AWS and the customer, split evenly", "Neither party; patches are optional"],
    answer: [1],
    explanation:
      "For EC2 (an unmanaged/IaaS service), the customer is responsible for guest OS patching, while AWS is responsible for the underlying hardware and hypervisor."
  },
  {
    id: "SEC-7",
    domain: "SEC",
    type: "single",
    prompt: "Which of the following is a security best practice for the AWS account root user?",
    options: [
      "Use the root user for daily administrative operations",
      "Enable multi-factor authentication (MFA) and avoid using the root user for everyday tasks",
      "Share the root user password with the entire engineering team",
      "Disable MFA on the root user for faster sign-in"
    ],
    answer: [1],
    explanation:
      "AWS recommends enabling MFA on the root user, storing its credentials securely, and creating individual IAM users or roles with least-privilege permissions for daily tasks."
  },
  {
    id: "SEC-8",
    domain: "SEC",
    type: "single",
    prompt:
      "Which service helps discover and classify sensitive data, such as personally identifiable information (PII), stored in Amazon S3?",
    options: ["Amazon Macie", "Amazon Inspector", "AWS Config", "Amazon GuardDuty"],
    answer: [0],
    explanation:
      "Amazon Macie uses machine learning and pattern matching to discover, classify, and help protect sensitive data stored in Amazon S3."
  },
  {
    id: "SEC-9",
    domain: "SEC",
    type: "single",
    prompt: "Which AWS DDoS protection is automatically enabled for all AWS customers at no additional cost?",
    options: ["AWS Shield Advanced", "AWS Shield Standard", "AWS WAF", "AWS Firewall Manager"],
    answer: [1],
    explanation:
      "AWS Shield Standard provides automatic protection against common, most frequently occurring network and transport layer DDoS attacks, at no extra charge."
  },
  {
    id: "SEC-10",
    domain: "SEC",
    type: "single",
    prompt:
      "A company wants to continuously evaluate whether resource configurations across its accounts comply with internal rules, such as \u201call S3 buckets must block public access.\u201d Which service is BEST suited for this?",
    options: ["AWS Config", "Amazon CloudWatch", "AWS CloudTrail", "AWS X-Ray"],
    answer: [0],
    explanation:
      "AWS Config continuously assesses, audits, and evaluates the configurations of AWS resources against desired configuration rules."
  },
  {
    id: "SEC-11",
    domain: "SEC",
    type: "single",
    prompt: "Which statement about AWS IAM is correct?",
    options: [
      "IAM policies can only grant permissions and can never deny them",
      "IAM is a global service that is not scoped to a specific AWS Region",
      "Every new IAM user is automatically granted administrator access",
      "IAM roles require a permanent access key and secret access key"
    ],
    answer: [1],
    explanation:
      "IAM is a global service; IAM users, groups, roles, and policies apply across all Regions rather than being tied to one."
  },
  {
    id: "SEC-12",
    domain: "SEC",
    type: "single",
    prompt:
      "Which AWS service records account activity and API calls, providing a history of events for governance, compliance, and operational auditing?",
    options: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "AWS X-Ray"],
    answer: [0],
    explanation:
      "AWS CloudTrail records API calls and account activity, enabling governance, compliance, and operational and risk auditing."
  },
  {
    id: "TECH-1",
    domain: "TECH",
    type: "single",
    prompt:
      "A company needs a fully managed relational database that automates backups, patching, and failover. Which service is the BEST fit?",
    options: ["Amazon DynamoDB", "Amazon RDS", "Amazon Redshift", "Amazon ElastiCache"],
    answer: [1],
    explanation:
      "Amazon RDS is a managed relational database service that handles time-consuming tasks such as provisioning, patching, backup, and failover."
  },
  {
    id: "TECH-2",
    domain: "TECH",
    type: "single",
    prompt:
      "A company has data that is accessed roughly once a year, but when it is needed it must be retrievable within minutes. Which S3 storage class is the MOST cost-effective choice?",
    options: ["S3 Standard", "S3 Standard-Infrequent Access", "S3 Glacier Instant Retrieval", "S3 Intelligent-Tiering"],
    answer: [2],
    explanation:
      "S3 Glacier Instant Retrieval is designed for rarely accessed data that still needs millisecond retrieval, at a lower cost than S3 Standard-IA for this access pattern."
  },
  {
    id: "TECH-3",
    domain: "TECH",
    type: "single",
    prompt:
      "A company wants to run containerized applications without provisioning or managing the underlying EC2 instances. Which option is the BEST fit?",
    options: ["Amazon EC2 with Auto Scaling", "AWS Fargate", "Amazon EMR", "AWS OpsWorks"],
    answer: [1],
    explanation:
      "AWS Fargate is a serverless compute engine for containers that removes the need to provision or manage servers for ECS or EKS workloads."
  },
  {
    id: "TECH-4",
    domain: "TECH",
    type: "single",
    prompt: "Which AWS service lets developers run code in response to events without provisioning or managing servers?",
    options: ["Amazon EC2", "AWS Lambda", "AWS Elastic Beanstalk", "Amazon Lightsail"],
    answer: [1],
    explanation:
      "AWS Lambda is a serverless compute service that runs code in response to triggers and automatically manages the underlying compute resources."
  },
  {
    id: "TECH-5",
    domain: "TECH",
    type: "single",
    prompt:
      "Which service distributes incoming application traffic across multiple EC2 instances in one or more Availability Zones?",
    options: ["Amazon Route 53", "Elastic Load Balancing", "Amazon CloudFront", "AWS Direct Connect"],
    answer: [1],
    explanation:
      "Elastic Load Balancing automatically distributes incoming traffic across multiple targets, such as EC2 instances, in multiple Availability Zones."
  },
  {
    id: "TECH-6",
    domain: "TECH",
    type: "single",
    prompt:
      "A company wants to reduce latency for users accessing static and dynamic web content globally by caching copies of the content closer to users. Which service should it use?",
    options: ["Amazon CloudFront", "AWS Direct Connect", "AWS Transit Gateway", "Amazon S3 Transfer Acceleration"],
    answer: [0],
    explanation:
      "Amazon CloudFront is a content delivery network (CDN) that caches content at edge locations around the world to reduce latency."
  },
  {
    id: "TECH-7",
    domain: "TECH",
    type: "single",
    prompt:
      "Which networking service provides a dedicated, private network connection between an on-premises data center and AWS that bypasses the public internet?",
    options: ["AWS Site-to-Site VPN", "AWS Direct Connect", "AWS Transit Gateway", "Amazon VPC Peering"],
    answer: [1],
    explanation:
      "AWS Direct Connect establishes a dedicated physical network connection between an on-premises environment and AWS, improving consistency and reducing reliance on the public internet."
  },
  {
    id: "TECH-8",
    domain: "TECH",
    type: "single",
    prompt:
      "Which AWS database service is a key-value and document NoSQL database that delivers single-digit-millisecond performance at any scale?",
    options: ["Amazon RDS", "Amazon Aurora", "Amazon DynamoDB", "Amazon Redshift"],
    answer: [2],
    explanation:
      "Amazon DynamoDB is a fully managed, serverless NoSQL key-value and document database built for high performance at any scale."
  },
  {
    id: "TECH-9",
    domain: "TECH",
    type: "multi",
    prompt:
      "Which TWO AWS services work together to automatically add or remove EC2 instances based on demand while maintaining application availability?",
    options: ["Amazon EC2 Auto Scaling", "Elastic Load Balancing", "AWS Direct Connect", "Amazon S3 Versioning", "AWS Snowball"],
    answer: [0, 1],
    explanation:
      "EC2 Auto Scaling adjusts the number of instances based on demand, while Elastic Load Balancing distributes traffic across those instances, together maintaining availability and performance."
  },
  {
    id: "TECH-10",
    domain: "TECH",
    type: "single",
    prompt:
      "Which AWS service lets a developer deploy a web application by uploading code, while AWS automatically handles capacity provisioning, load balancing, and scaling?",
    options: ["AWS CloudFormation", "AWS Elastic Beanstalk", "AWS Service Catalog", "Amazon Lightsail"],
    answer: [1],
    explanation:
      "AWS Elastic Beanstalk is an orchestration service that automatically handles deployment details like capacity provisioning, load balancing, and scaling for uploaded application code."
  },
  {
    id: "TECH-11",
    domain: "TECH",
    type: "single",
    prompt:
      "Which AWS service lets you define and provision infrastructure using declarative templates, commonly known as infrastructure as code?",
    options: ["AWS Config", "AWS CloudFormation", "AWS Systems Manager", "AWS Trusted Advisor"],
    answer: [1],
    explanation:
      "AWS CloudFormation allows you to model, provision, and manage AWS resources by describing them in template files."
  },
  {
    id: "TECH-12",
    domain: "TECH",
    type: "single",
    prompt:
      "A company wants a fully managed message queuing service to decouple microservices and process messages asynchronously. Which service is the BEST fit?",
    options: ["Amazon SNS", "Amazon SQS", "AWS Step Functions", "Amazon EventBridge"],
    answer: [1],
    explanation:
      "Amazon SQS is a fully managed message queuing service that decouples and scales microservices, distributed systems, and serverless applications."
  },
  {
    id: "TECH-13",
    domain: "TECH",
    type: "single",
    prompt:
      "Which AWS service provides a hybrid storage integration, including virtual tape library and volume/file gateway options, to connect on-premises environments with AWS cloud storage?",
    options: ["AWS Storage Gateway", "AWS Snowball", "Amazon FSx", "Amazon EFS"],
    answer: [0],
    explanation:
      "AWS Storage Gateway is a hybrid cloud storage service that connects on-premises environments to AWS storage through file, volume, and tape gateway interfaces."
  },
  {
    id: "BILL-1",
    domain: "BILL",
    type: "single",
    prompt:
      "Which AWS pricing model allows a company to commit to a consistent amount of compute usage (measured in $/hour) for a 1- or 3-year term, in exchange for a lower price, while retaining flexibility to change instance families, sizes, OS, and Regions?",
    options: ["Reserved Instances", "Savings Plans", "Spot Instances", "On-Demand Instances"],
    answer: [1],
    explanation:
      "Savings Plans offer reduced prices in exchange for a commitment to a consistent amount of usage, with more flexibility across instance families and Regions than Reserved Instances."
  },
  {
    id: "BILL-2",
    domain: "BILL",
    type: "single",
    prompt: "Which AWS Support plan is the only one that includes a designated Technical Account Manager (TAM)?",
    options: ["Basic", "Developer", "Business", "Enterprise"],
    answer: [3],
    explanation:
      "Only the Enterprise Support plan (and Enterprise On-Ramp, to a lesser degree) includes a Technical Account Manager; Business Support does not."
  },
  {
    id: "BILL-3",
    domain: "BILL",
    type: "multi",
    prompt: "Which TWO categories does AWS Trusted Advisor provide automated best-practice checks for?",
    options: [
      "Cost optimization",
      "Security",
      "Machine learning model accuracy",
      "Video transcoding quality",
      "Genomics workflow tuning"
    ],
    answer: [0, 1],
    explanation:
      "Trusted Advisor inspects your environment across categories including cost optimization, performance, security, fault tolerance, and service limits \u2014 not domain-specific workloads like ML accuracy or video transcoding."
  },
  {
    id: "BILL-4",
    domain: "BILL",
    type: "single",
    prompt: "Which service helps a company visualize, understand, and forecast its AWS costs and usage over time?",
    options: ["AWS Budgets", "AWS Cost Explorer", "AWS Organizations", "AWS Billing Conductor"],
    answer: [1],
    explanation:
      "AWS Cost Explorer provides an interface to visualize, understand, and manage AWS costs and usage over time, including forecasting."
  },
  {
    id: "BILL-5",
    domain: "BILL",
    type: "single",
    prompt:
      "Which feature allows a company with multiple AWS accounts to combine usage to potentially reach volume pricing tiers, while receiving a single consolidated bill?",
    options: ["AWS Organizations consolidated billing", "AWS IAM Identity Center", "AWS Control Tower", "AWS Resource Access Manager"],
    answer: [0],
    explanation:
      "Consolidated billing, a feature of AWS Organizations, combines usage across member accounts, which can help reach volume discount thresholds faster, and produces one bill for the whole organization."
  }
];
