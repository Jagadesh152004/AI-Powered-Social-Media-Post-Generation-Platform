# FlareAI — AI-Powered Social Media Content & Visual Generation Platform

**AI Social Media Creative Studio**

[![Live Frontend](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://ai-powered-social-media-post-genera.vercel.app/)
[![Java](https://img.shields.io/badge/Java-21-ED8B00?style=flat-square&logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-REST%20API-6DB33F?style=flat-square&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React.js-Vite-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-Styling-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Media%20Storage-3448C5?style=flat-square&logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Cloudflare Workers AI](https://img.shields.io/badge/Cloudflare-Workers%20AI-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://developers.cloudflare.com/workers-ai/)

---

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Key Features](#2-key-features)
- [3. Complete Technology Stack](#3-complete-technology-stack)
- [4. System Architecture](#4-system-architecture)
- [5. Complete Project Folder Structure](#5-complete-project-folder-structure)
- [6. Backend API Documentation](#6-backend-api-documentation)
- [7. Database Structure](#7-database-structure)
- [8. Application Working Flow](#8-application-working-flow)
- [9. Installation and Setup](#9-installation-and-setup)
- [10. Deployment](#10-deployment)
- [11. Screenshots](#11-screenshots)
- [12. Future Enhancements](#12-future-enhancements)
- [13. Developer and Project Information](#13-developer-and-project-information)

---

## 1. Project Overview

**FlareAI** (`AI Social Media Creative Studio`) is a full-stack AI-powered web application that integrates visual asset generation and social media copywriting into a single workspace. Users enter a content topic, choose a target social media platform, optionally select a reusable reference image or custom design prompt, and generate a cohesive post graphic accompanied by a tailored caption and hashtags.

### Why It Was Developed & Problem Solved
Creating engaging social media posts typically requires switching between graphic design software, prompt tools, and copywriting utilities—while manually maintaining visual consistency across posts. FlareAI centralizes this workflow into one platform:
- **Unified Visual & Text Pipeline:** Chains text/image-conditioned visual generation (**FLUX.2 Klein 4B**) with multimodal vision-to-text generation (**Llama 3.2 11B Vision Instruct**) so generated captions reflect the actual rendered image.
- **Separation of Content and Design:** Decouples the post subject (`contentPrompt`) from reusable styling instructions (`custom_design_prompts`) and visual templates (`reference_images`).
- **Cloud-Backed Asset Persistence:** Offloads image file hosting to **Cloudinary** while maintaining relational metadata, conversation history, and asset references in **Supabase PostgreSQL**.

---

## 2. Key Features

| # | Feature | Technical Implementation |
| :- | :--- | :--- |
| 1 | **AI Image Generation (FLUX.2 Klein 4B)** | Spring Boot invokes Cloudflare Workers AI (`@cf/black-forest-labs/flux-2-klein-4b`) via `WebClient` using assembled content and design prompts. |
| 2 | **AI Social Media Content Generation** | Passes the generated image and post topic to `@cf/meta/llama-3.2-11b-vision-instruct` to generate context-aware social copy. |
| 3 | **Post Descriptions and Captions** | Parses structured model output to extract platform-appropriate post descriptions stored alongside each generation record. |
| 4 | **Hashtag Generation** | Extracts relevant topic and platform hashtags for one-click copying in the frontend workspace. |
| 5 | **Multiple Social Media Platform Support** | Tailors generation context and copy formatting for **LinkedIn**, **Instagram**, **Facebook**, **YouTube Community**, and **X (Twitter)**. |
| 6 | **Reference Image Upload and Management** | Uploads named template images to Cloudinary, stores the URL, public ID, and template name in `reference_images`, and reuses them across generations. |
| 7 | **Reusable Custom Design Prompts** | Persists reusable visual styling instructions in `custom_design_prompts` so users can apply consistent styles without rewriting prompts. |
| 8 | **Conversation-Based Image History** | Groups generated posts under persistent `conversations` threads in the studio sidebar for easy switching and review. |
| 9 | **Generated Image Retrieval** | Fetches stored image metadata and Cloudinary URLs from Supabase PostgreSQL to render previews in the chat feed. |
| 10 | **Image Download** | Retrieves the generated image via `WebClient`/browser fetch and triggers a local PNG file download. |
| 11 | **Individual Generated Image Deletion** | Deletes a single generated post record from Supabase PostgreSQL and removes its corresponding asset from Cloudinary via its `public_id`. |
| 12 | **Complete Conversation Deletion** | Removes a conversation thread along with all associated generated images from both Cloudinary and Supabase PostgreSQL while preserving reusable reference templates. |
| 13 | **Cloudinary Image Storage** | Stores all uploaded reference templates and AI-generated images in Cloudinary, returning secure delivery URLs and `public_id` identifiers. |
| 14 | **Supabase PostgreSQL Metadata Storage** | Persists structured relational records (`conversations`, `generated_images`, `reference_images`, `custom_design_prompts`) via Spring Data JPA and Hibernate. |

---

## 3. Complete Technology Stack

<!-- VERIFY AGAINST REPO: Confirm exact dependency versions in frontend/package.json and backend/pom.xml -->

### Frontend
- **React.js** — Component-based user interface and interactive studio state management.
- **JavaScript (ES6+)** — Client-side application logic, routing, and REST API communication.
- **HTML5 & CSS3** — Semantic document structure and custom styling rules.
- **Tailwind CSS** — Utility-first styling, responsive grid layouts, and dark Solar Flare theme.
- **Vite** — Frontend development server and production asset bundler.

### Backend
- **Java 21** — Core backend programming language.
- **Spring Boot** — Application framework, dependency injection, and configuration management.
- **Spring Web / REST APIs** — RESTful controllers handling JSON and multipart requests.
- **Spring Data JPA** — Repository abstraction for relational database operations.
- **Hibernate** — Object-Relational Mapping (ORM) provider.
- **Maven** — Dependency management and build lifecycle tool.
- **Lombok** — Annotation-based boilerplate reduction for entities and DTOs.
- **WebClient** — Reactive HTTP client used for Cloudflare Workers AI requests and image retrieval.

### AI Integration
- **Cloudflare Workers AI** — Serverless GPU inference platform.
- **FLUX.2 Klein 4B (`@cf/black-forest-labs/flux-2-klein-4b`)** — AI image generation model.
- **Llama 3.2 11B Vision Instruct (`@cf/meta/llama-3.2-11b-vision-instruct`)** — Multimodal vision-language model for caption and hashtag generation.

### Database & Cloud Storage
- **Supabase PostgreSQL** — Managed PostgreSQL database storing relational metadata, image URLs, Cloudinary public IDs, prompts, and conversations.
- **Cloudinary** — Cloud media storage for reference templates and generated images.

### Development & Deployment
- **Git & GitHub** — Version control and source code hosting.
- **IntelliJ IDEA & Visual Studio Code** — Backend and frontend development environments.
- **Postman** — REST API endpoint testing and verification.
- **Vercel** — Frontend cloud hosting and continuous deployment.

---

## 4. System Architecture

```mermaid
flowchart TD
    A[User] --> B[React.js Frontend]
    B --> C[Spring Boot REST API]
    C --> D[Cloudflare Workers AI]
    D --> E[FLUX.2 Klein 4B]
    D --> F[Llama 3.2 11B Vision Instruct]
    E --> G[Generated Image]
    F --> H[Post Description and Hashtags]
    G --> I[Cloudinary]
    I --> J[Image URL and Public ID]
    J --> K[Supabase PostgreSQL]
    H --> K
    K --> C
    C --> B```

    ---

    ##5. Complete Project Folder Structure

    AI-Powered-Social-Media-Post-Generation-Platform/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── landing/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── Footer.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── TopBar.jsx
│   │   │   ├── ChatWorkspace.jsx
│   │   │   ├── PlatformSelector.jsx
│   │   │   ├── DesignModeSelector.jsx
│   │   │   └── ReferenceImagePicker.jsx
│   │   ├── pages/
│   │   │   ├── landing/
│   │   │   │   ├── HomePage.jsx
│   │   │   │   ├── AboutPage.jsx
│   │   │   │   ├── TechnologiesPage.jsx
│   │   │   │   ├── WorkflowPage.jsx
│   │   │   │   └── ContactPage.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── HelpGuide.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/aiimagestudio/
│   │   │   │       ├── config/
│   │   │   │       │   ├── CloudflareConfig.java
│   │   │   │       │   ├── CloudinaryConfig.java
│   │   │   │       │   └── CorsConfig.java
│   │   │   │       ├── controller/
│   │   │   │       │   ├── CloudflareImageController.java
│   │   │   │       │   ├── ConversationController.java
│   │   │   │       │   ├── CustomDesignPromptController.java
│   │   │   │       │   ├── GeneratedImageController.java
│   │   │   │       │   └── ReferenceImageController.java
│   │   │   │       ├── dto/
│   │   │   │       │   ├── ConversationResponse.java
│   │   │   │       │   ├── CustomDesignPromptRequest.java
│   │   │   │       │   ├── GeneratedImageResponse.java
│   │   │   │       │   └── ReferenceImageResponse.java
│   │   │   │       ├── entity/
│   │   │   │       │   ├── Conversation.java
│   │   │   │       │   ├── CustomDesignPrompt.java
│   │   │   │       │   ├── GeneratedImage.java
│   │   │   │       │   └── ReferenceImage.java
│   │   │   │       ├── repository/
│   │   │   │       │   ├── ConversationRepository.java
│   │   │   │       │   ├── CustomDesignPromptRepository.java
│   │   │   │       │   ├── GeneratedImageRepository.java
│   │   │   │       │   └── ReferenceImageRepository.java
│   │   │   │       └── service/
│   │   │   │           ├── CloudflareCaptionService.java
│   │   │   │           ├── CloudflareImageService.java
│   │   │   │           ├── CloudinaryService.java
│   │   │   │           ├── ConversationService.java
│   │   │   │           ├── CustomDesignPromptService.java
│   │   │   │           ├── GeneratedImageService.java
│   │   │   │           └── ReferenceImageService.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
│
└── README.md
