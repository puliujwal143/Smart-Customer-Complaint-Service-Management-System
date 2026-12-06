# ServiceHub – Smart Customer Complaint & Service Management System

ServiceHub is a Salesforce-powered customer complaint and service management platform designed to streamline complaint submission, automated assignment, status tracking, customer communication, and administrative monitoring.

Built using Salesforce Service Cloud and Experience Cloud, ServiceHub provides a unified platform connecting customers, support teams, and administrators.

## Project Objectives

- Simplify customer complaint submission and tracking.
- Automate complaint assignment to support teams.
- Improve transparency through status updates and email notifications.
- Provide customers with a personalized self-service portal.
- Enable administrators to monitor service performance through reports and dashboards.

## Key Features

### Customer Portal

- Public landing page
- Customer registration and authentication
- Personalized customer dashboard
- Complaint submission
- Complaint history with search and filters
- Complaint tracking using case numbers
- Complaint acknowledgement emails
- Status and priority update notifications
- Customer profile management
- Contact support with attachments
- Interactive FAQ section
- Password recovery
- Responsive desktop and mobile interface

### Administrator Portal

- Dedicated ServiceHub Admin application
- Centralized complaint management
- Automatic support queue assignment
- Complaint status and priority management
- Customer service reports
- Administrative performance dashboard

## Technology Stack

| Technology | Purpose |
|---|---|
| Salesforce Service Cloud | Complaint and case management |
| Salesforce Experience Cloud | Customer self-service portal |
| Lightning Web Components | Custom frontend components |
| Aura Components | Experience Cloud layouts |
| Apex | Server-side business logic |
| SOQL | Salesforce data retrieval |
| Salesforce Flow | Business process automation |
| Salesforce Reports and Dashboards | Analytics and monitoring |
| HTML, CSS and JavaScript | User interface development |
| Salesforce CLI | Metadata retrieval and deployment |
| Git and GitHub | Version control |

## System Architecture

```mermaid
flowchart TD
    A[Customer] --> B[Experience Cloud Portal]
    B --> C[LWC and Aura Components]
    C --> D[Apex Controllers]
    C --> E[Screen Flows]
    D --> F[Salesforce Case Object]
    E --> F
    F --> G[Record-Triggered Flows]
    G --> H[Support Queue]
    G --> I[Email Notifications]
    H --> J[ServiceHub Admin Application]
    J --> F
    F --> K[Reports and Dashboards]
    I --> A
```

## Complaint Management Workflow

1. Customer registers or logs into ServiceHub.
2. Customer submits a complaint through the portal.
3. Salesforce creates a Case record.
4. Automation assigns the complaint to the ServiceHub Support Team.
5. The customer receives an acknowledgement email.
6. Support staff review and update the complaint.
7. Relevant status or priority changes trigger email notifications.
8. Customers track complaint progress through their portal.
9. Administrators monitor complaint resolution and service performance.

## Custom Components

### Lightning Web Components

| Component | Function |
|---|---|
| serviceHubLanding | Public landing page |
| serviceHubLogin | Custom login interface |
| serviceHubHome | Personalized dashboard |
| serviceHubMyComplaints | Complaint history and filtering |
| serviceHubComplaintDetails | Complaint tracking results |
| serviceHubFAQ | Interactive FAQ interface |
| serviceHubProfile | Customer profile management |
| serviceHubProfileMenu | Customer navigation menu |

### Apex Controllers

| Controller | Function |
|---|---|
| ServiceHubHomeController | Dashboard statistics and recent complaints |
| ServiceHubComplaintsController | Customer complaint retrieval |
| ServiceHubLoginController | Customer authentication |
| ServiceHubProfileController | Profile retrieval and updates |

### Aura Layouts

- ServiceHubThemeLayout
- ServiceHubLandingLayout
- ServiceHubLoginLayout
- ServiceHubRegisterLayout
- ServiceHubForgotPasswordLayout
- ServiceHubCheckEmailLayout

## Salesforce Automation

| Flow | Purpose |
|---|---|
| ServiceHub_Automatic_Case_Assignment | Assign complaints to the support queue |
| ServiceHub_Complaint_Submission | Create customer complaints |
| ServiceHub_Track_Complaint | Retrieve complaint tracking details |
| ServiceHub_Complaint_Acknowledgement_Notification | Send complaint confirmation emails |
| ServiceHub_Complaint_Status_Update_Notification | Notify customers of relevant complaint updates |
| ServiceHub_Customer_Nickname_Automation | Automate customer nickname generation |

## Reports and Analytics

The administrator dashboard includes reports covering:

- Cases by status
- Cases by priority
- Cases by type
- Cases by month
- Open cases
- Case resolution performance

These reports help administrators monitor complaint volumes, identify service trends, and evaluate support operations.

## Security and Access Control

ServiceHub incorporates Salesforce security mechanisms, including:

- Customer and guest access profiles
- Profile-based permissions
- Customer-specific record access
- Sharing sets
- Authenticated customer pages
- Apex sharing and user-mode operations
- Contact-based complaint filtering

Personal email addresses, org-specific usernames, and Salesforce site URLs identified during the repository preparation process have been replaced with example values.

## Repository Structure

```text
ServiceHub/
├── force-app/
│   └── main/
│       └── default/
│           ├── applications/
│           ├── audience/
│           ├── aura/
│           ├── classes/
│           ├── dashboards/
│           ├── email/
│           ├── experiences/
│           ├── flexipages/
│           ├── flows/
│           ├── layouts/
│           ├── lwc/
│           ├── networks/
│           ├── objects/
│           ├── profiles/
│           ├── queues/
│           ├── quickActions/
│           ├── reports/
│           ├── sharingSets/
│           ├── sites/
│           ├── standardValueSets/
│           ├── staticresources/
│           └── workflows/
├── manifest/
│   ├── package.xml
│   └── flows-package.xml
├── config/
├── scripts/
├── .gitignore
├── .forceignore
├── package.json
├── sfdx-project.json
└── README.md
```

## Installation and Configuration

### Prerequisites

- Salesforce org with Service Cloud and Experience Cloud capabilities
- Appropriate Salesforce user licenses
- Salesforce CLI
- Visual Studio Code
- Salesforce Extension Pack
- Git

### Local Setup

Clone this repository and open the project in Visual Studio Code.

Authenticate your Salesforce org:

```bash
sf org login web --alias ServiceHubDev
```

### Org-Specific Configuration

Before attempting deployment, configure the following for your target Salesforce org:

- Experience Cloud site and domain
- Customer and guest profiles
- Customer registration account
- Support queue members
- Dashboard owners and running users
- Report and dashboard folder permissions
- Verified email sender addresses
- Email template links
- Site administrator and default record owner
- Sharing settings and required permissions

Replace the example values used in the sanitized metadata:

- `admin@example.com`
- `support@example.com`
- `your-site.example.com`

The repository contains retrieved Salesforce metadata for reference and further development. Deployment to a fresh Salesforce org may require additional dependencies, configuration, and metadata adjustments.

Do not deploy the sanitized metadata directly to a live production environment.

## Testing

Manual end-to-end functional testing was completed in the original development environment for customer registration, authentication, complaint submission, automatic assignment, email notifications, complaint tracking, profile management, customer record isolation, password recovery, and logout.

Desktop and mobile interface checks were also performed.

Dedicated automated test coverage for the custom Apex controllers and deployment to a fresh Salesforce org have not been verified.

## Future Enhancements

- SLA-based complaint escalation
- In-app notifications
- AI-powered complaint categorization
- Customer satisfaction surveys
- Knowledge base integration
- Enhanced service performance analytics

## Project Status

Functional academic prototype completed and manually tested in its original Salesforce development environment.

## Conclusion

ServiceHub demonstrates the integration of Salesforce Service Cloud, Experience Cloud, custom Lightning components, Apex, and declarative automation to deliver an end-to-end customer complaint management solution.
## Original Project Use Case

Project use case: https://docs.google.com/document/d/1Dwtar8VA060NDbQa7_6orFbnPYnS9VqARjG8DNidkxU/edit?usp=sharing
