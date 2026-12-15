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
    C --> B
```

### Layer Responsibilities
- **React.js Frontend (`frontend/`):** Renders the multi-page product website (`/`, `/about`, `/technologies`, `/workflow`, `/contact`) and the conversational creative workspace (`/studio`), managing prompt inputs, platform selection, template previews, and PNG downloads.
- **Spring Boot REST API (`backend/`):** Exposes REST endpoints, validates incoming requests, orchestrates AI inference and Cloudinary uploads, and enforces transactional consistency during asset creation and deletion.
- **Cloudflare Workers AI:** Executes **FLUX.2 Klein 4B** for image synthesis and **Llama 3.2 11B Vision Instruct** for generating captions and hashtags from the generated visual.
- **Cloudinary:** Stores actual binary image files for both generated posts and uploaded reference templates, returning secure URLs and `public_id` keys for delivery and deletion.
- **Supabase PostgreSQL:** Stores all structured application records (`conversations`, `generated_images`, `reference_images`, `custom_design_prompts`), linking each record to its Cloudinary URL and `public_id` without storing raw image binaries in the database.

---

## 5. Complete Project Folder Structure

<!-- VERIFY AGAINST REPO: Ensure exact class and file names match your latest GitHub tree -->

```text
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
```

### Package & Module Responsibilities
- **`frontend/src/components/landing/` & `pages/landing/`:** Implements the public product website (**Home**, **About**, **Technologies**, **Workflow**, **Contact**) with responsive navigation to `/studio`.
- **`frontend/src/components/` & `pages/`:** Implements the AI Studio workspace, conversation sidebar, platform selector, custom design prompt controls, and reference template gallery.
- **`frontend/src/services/api.js`:** Centralizes all HTTP calls to the Spring Boot REST API.
- **`backend/.../config/`:** Configures `WebClient` beans for Cloudflare Workers AI, the `Cloudinary` SDK client, and cross-origin resource sharing (CORS).
- **`backend/.../controller/`:** Exposes REST endpoints for AI generation, conversations, generated images, reference templates, and custom design prompts.
- **`backend/.../service/`:** Implements AI orchestration, Cloudinary upload/deletion, image download streaming, and transactional JPA operations.
- **`backend/.../entity/` & `repository/`:** Defines PostgreSQL table mappings and Spring Data JPA repositories.

---

## 6. Backend API Documentation

<!-- VERIFY AGAINST REPO: Confirm exact endpoint paths and request parameter names in your controller classes -->

### AI Post Generation (`/api/cloudflare`)

| HTTP Method | Endpoint | Description | Request Parameters / Body | Response Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/cloudflare/generate-post` | Generates a social media image using a custom design prompt, generates caption/hashtags, uploads to Cloudinary, and saves metadata. | Form params: `contentPrompt`, `designPrompt`, `platform`, `conversationId` (optional) | `200 OK` — Generated post metadata (`GeneratedImageResponse` with Cloudinary URL, caption, hashtags) or PNG stream. |
| `POST` | `/api/cloudflare/generate-post-with-reference` | Generates a social media image guided by a stored reference image template along with caption and hashtags. | Form params: `contentPrompt`, `platform`, `referenceImageId`, `conversationId` (optional) | `200 OK` — Generated post metadata (`GeneratedImageResponse`) or PNG stream. |

### Generated Images (`/api/generated-images`)

| HTTP Method | Endpoint | Description | Request Parameters / Body | Response Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/generated-images` | Lists all generated post records with Cloudinary URLs, captions, and hashtags. | None | `200 OK` — JSON array of `GeneratedImageResponse`. |
| `GET` | `/api/generated-images/{id}` | Retrieves metadata for a single generated image by ID. | Path variable: `id` (`Long`) | `200 OK` — `GeneratedImageResponse` JSON object. |
| `GET` | `/api/generated-images/{id}/download` | Fetches the image via `WebClient` and returns it as a downloadable PNG attachment. | Path variable: `id` (`Long`) | `200 OK` — `image/png` binary stream with `Content-Disposition: attachment`. |
| `DELETE` | `/api/generated-images/{id}` | Deletes an individual generated image record from Supabase PostgreSQL and removes the asset from Cloudinary. | Path variable: `id` (`Long`) | `200 OK` / `204 No Content` — Deletion confirmation. |

### Reference Images (`/api/reference-images`)

| HTTP Method | Endpoint | Description | Request Parameters / Body | Response Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/reference-images` | Uploads a named reference template image to Cloudinary and saves its URL and `public_id` in PostgreSQL. | `multipart/form-data`: `name` (`String`), `image` (`MultipartFile`) | `201 Created` — Saved `ReferenceImageResponse` or confirmation message. |
| `GET` | `/api/reference-images` | Lists all saved reference image templates (`id`, `name`, `imageUrl`, `publicId`). | None | `200 OK` — JSON array of `ReferenceImageResponse`. |
| `GET` | `/api/reference-images/{id}` | Retrieves a single reference template record by ID. | Path variable: `id` (`Long`) | `200 OK` — `ReferenceImageResponse` JSON object. |
| `DELETE` | `/api/reference-images/{id}` | Deletes a reference image template from both Cloudinary and Supabase PostgreSQL. | Path variable: `id` (`Long`) | `200 OK` — Deletion confirmation. |

### Conversations (`/api/conversations`)

| HTTP Method | Endpoint | Description | Request Parameters / Body | Response Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/conversations` | Creates a new conversation thread. | JSON body: `{ "title": "..." }` | `201 Created` — Created `ConversationResponse`. |
| `GET` | `/api/conversations` | Retrieves all conversation threads ordered by recent activity. | None | `200 OK` — JSON array of `ConversationResponse`. |
| `GET` | `/api/conversations/{id}` | Retrieves a conversation along with its associated generated images. | Path variable: `id` (`Long`) | `200 OK` — Conversation details and generated image list. |
| `DELETE` | `/api/conversations/{id}` | Deletes a conversation and removes all associated generated images from Cloudinary and Supabase PostgreSQL. | Path variable: `id` (`Long`) | `200 OK` / `204 No Content` — Deletion confirmation. |

### Custom Design Prompts (`/api/custom-design-prompts`)

| HTTP Method | Endpoint | Description | Request Parameters / Body | Response Description |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/custom-design-prompts` | Saves a new reusable custom visual design prompt. | JSON body: `{ "name": "...", "promptText": "..." }` | `201 Created` — Saved prompt record. |
| `GET` | `/api/custom-design-prompts` | Lists all saved custom design prompts. | None | `200 OK` — JSON array of saved design prompts. |
| `DELETE` | `/api/custom-design-prompts/{id}` | Deletes a saved custom design prompt by ID. | Path variable: `id` (`Long`) | `200 OK` — Deletion confirmation. |

---

## 7. Database Structure

FlareAI uses **Supabase PostgreSQL** to persist structured metadata, prompts, and Cloudinary asset references. Binary image files are stored exclusively in **Cloudinary**, while PostgreSQL stores the `image_url` and `public_id` for delivery and lifecycle management.

```mermaid
erDiagram
    CONVERSATIONS ||--o{ GENERATED_IMAGES : "contains"
    REFERENCE_IMAGES ||--o{ GENERATED_IMAGES : "optionally guides"

    CONVERSATIONS {
        bigint id PK
        varchar title
        timestamp created_at
        timestamp updated_at
    }

    GENERATED_IMAGES {
        bigint id PK
        bigint conversation_id FK
        bigint reference_image_id FK
        text content_prompt
        text design_prompt
        varchar platform
        varchar model
        text image_url
        varchar public_id
        text post_description
        text hashtags
        timestamp created_at
    }

    REFERENCE_IMAGES {
        bigint id PK
        varchar name
        text image_url
        varchar public_id
        varchar content_type
        timestamp created_at
    }

    CUSTOM_DESIGN_PROMPTS {
        bigint id PK
        varchar name
        text prompt_text
        timestamp created_at
    }
```

### Key Relational & Lifecycle Rules
- **Conversation Ownership (`conversations` → `generated_images`):** Each generated post belongs to a conversation thread. Deleting a conversation deletes all linked `generated_images` records from PostgreSQL and removes their corresponding image files from Cloudinary.
- **Reusable Reference Templates (`reference_images` → `generated_images`):** Generated images may optionally reference a `reference_images` record (`reference_image_id`). Reference templates remain reusable across multiple conversations and are **not** deleted when a conversation is deleted.
- **Standalone Design Presets (`custom_design_prompts`):** Stores reusable visual style prompts independently of individual conversations.

---

## 8. Application Working Flow

1. **Enter Topic:** The user enters the post subject or educational content in the AI Studio prompt input.
2. **Select Platform:** The user selects a target social network (**LinkedIn**, **Instagram**, **Facebook**, **YouTube Community**, or **X (Twitter)**).
3. **Select Reference Image (Optional):** The user uploads a new named reference image or selects an existing template stored in Cloudinary and PostgreSQL.
4. **Select Custom Design Prompt:** The user selects a saved custom design prompt or enters visual styling instructions.
5. **REST Request to Spring Boot:** The React frontend sends the request parameters to the Spring Boot REST API.
6. **Cloudflare Workers AI Invocation:** Spring Boot communicates with Cloudflare Workers AI via `WebClient`.
7. **Image Generation:** **FLUX.2 Klein 4B** generates the social media visual using the user's content and selected design guidance.
8. **Caption & Hashtag Generation:** **Llama 3.2 11B Vision Instruct** analyzes the generated visual and topic to produce the post description and hashtags.
9. **Cloudinary Upload:** Spring Boot uploads the generated image to **Cloudinary**, receiving a secure `image_url` and `public_id`.
10. **Supabase PostgreSQL Persistence:** Spring Boot saves the Cloudinary URL, `public_id`, prompts, platform, caption, hashtags, and conversation link in **Supabase PostgreSQL**.
11. **Response Delivery:** The backend returns the persisted record to the React client.
12. **Retrieve, Download & Individual Delete:** Users view the image in the chat feed, copy captions/hashtags, download the PNG file, or delete individual generated posts.
13. **Conversation Deletion:** Users can delete an entire conversation thread, removing its associated generated images from both Cloudinary and Supabase PostgreSQL.

---

## 9. Installation and Setup

### Prerequisites
- **Java 21 (JDK 21)**
- **Apache Maven 3.9+**
- **Node.js 18+** and **npm**
- **Git**
- **Cloudflare Account** with Workers AI API Token and Account ID
- **Cloudinary Account** (Cloud Name, API Key, API Secret)
- **Supabase Project** with PostgreSQL connection credentials

### 1. Clone the Repository
```bash
git clone [https://github.com/Jagadesh152004/AI-Powered-Social-Media-Post-Generation-Platform.git](https://github.com/Jagadesh152004/AI-Powered-Social-Media-Post-Generation-Platform.git)
cd AI-Powered-Social-Media-Post-Generation-Platform
```

### 2. Backend Configuration (`backend/`)
Configure the required environment variables in your system environment, IDE run configuration, or an untracked `application-local.properties` file:

```env
SUPABASE_DB_URL=jdbc:postgresql://your-supabase-host:5432/postgres
SUPABASE_DB_USERNAME=your_supabase_db_username
SUPABASE_DB_PASSWORD=your_supabase_db_password

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
CLOUDFLARE_API_TOKEN=your_cloudflare_api_token
```

### 3. Backend Execution
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
The Spring Boot REST API starts on `http://localhost:8080`.

### 4. Frontend Setup (`frontend/`)
Open a new terminal window from the repository root:

```bash
cd frontend
npm install
```

Optionally create `frontend/.env` to point to your backend URL:
```env
VITE_API_BASE_URL=http://localhost:8080
```

Start the Vite development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser. To create a production bundle, run `npm run build`.

---

## 10. Deployment

| Component | Platform / Status | Details |
| :--- | :--- | :--- |
| **Frontend** | **Vercel** (Deployed) | Publicly hosted at [https://ai-powered-social-media-post-genera.vercel.app/](https://ai-powered-social-media-post-genera.vercel.app/). |
| **Backend** | **Local Development** | Runs locally via Spring Boot (`http://localhost:8080`); not yet deployed to a public cloud host. |
| **Database** | **Supabase PostgreSQL** | Cloud-hosted PostgreSQL database connected to the Spring Boot backend. |
| **Image Storage** | **Cloudinary** | Cloud media storage hosting uploaded reference templates and generated images. |
| **AI Services** | **Cloudflare Workers AI** | Serverless inference endpoints for FLUX.2 Klein 4B and Llama 3.2 11B Vision Instruct. |

---

## 11. Screenshots

> Capture real screenshots from your running application and place them in a `screenshots/` folder at the repository root using the filenames below.

| Screen | Screenshot Placeholder |
| :--- | :--- |
| **Home Page** | `![Home Page](screenshots/home-page.png)` |
| **AI Studio** | `![AI Studio](screenshots/ai-studio.png)` |
| **Image Generation** | `![Image Generation](screenshots/image-generation.png)` |
| **Generated Image Results** | `![Generated Image Results](screenshots/generated-image-results.png)` |
| **Conversation History** | `![Conversation History](screenshots/conversation-history.png)` |
| **Reference Image Management** | `![Reference Image Management](screenshots/reference-image-management.png)` |
| **Custom Design Prompts** | `![Custom Design Prompts](screenshots/custom-design-prompts.png)` |

---

## 12. Future Enhancements

*(Planned enhancements — not currently implemented)*

- **User Authentication & Multi-User Workspaces:** Add JWT or OAuth2 authentication so individual users have private conversations, templates, and design prompts.
- **Public Cloud Deployment for Backend:** Deploy the Spring Boot API to a cloud platform so the Vercel frontend connects out-of-the-box without local setup.
- **Advanced Image Editing:** Support post-generation refinements such as text adjustments, background variations, and aspect-ratio resizing.
- **Additional AI Image-Generation Models:** Allow users to switch between multiple Cloudflare Workers AI diffusion models.
- **Additional Social Media Platforms:** Expand platform presets to include Pinterest, Threads, and LinkedIn Carousel formats.
- **Batch Image Generation:** Generate multiple visual variants from a single prompt in one request.
- **Advanced Generation History Filtering:** Filter past generations by platform, date range, or reference template used.

---

## 13. Developer and Project Information

- **Project Name:** FlareAI (`AI-Powered Social Media Content & Visual Generation Platform`)
- **Project Type:** Full-Stack AI-Powered Web Application
- **Core Stack:** React.js, Java 21, Spring Boot, Cloudflare Workers AI, Cloudinary, Supabase PostgreSQL
- **Live Frontend:** [https://ai-powered-social-media-post-genera.vercel.app/](https://ai-powered-social-media-post-genera.vercel.app/)
- **GitHub Repository:** [https://github.com/Jagadesh152004/AI-Powered-Social-Media-Post-Generation-Platform](https://github.com/Jagadesh152004/AI-Powered-Social-Media-Post-Generation-Platform)
- **Author:** Jagadesh ([GitHub: @Jagadesh152004](https://github.com/Jagadesh152004))
