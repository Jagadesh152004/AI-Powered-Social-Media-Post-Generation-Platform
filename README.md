<div align="center">

# FlareAI

### AI Social Media Creative Studio

Generate social-ready visuals, captions, and hashtags from a topic, a visual reference, or a reusable design prompt.

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.2.0-6DB33F?logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Java](https://img.shields.io/badge/Java-21-ED8B00?logo=openjdk&logoColor=white)](https://www.java.com/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supported-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)

[Overview](#overview) · [Features](#features) · [Architecture](#architecture) · [API](#rest-api) · [Setup](#getting-started)

</div>

> **Repository:** [Jagadesh152004/AI-Powered-Social-Media-Post-Generation-Platform](https://github.com/Jagadesh152004/AI-Powered-Social-Media-Post-Generation-Platform)  
> **Project type:** Full-stack AI-powered web application

## Contents

- [Overview](#overview)
- [Features](#features)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [How generation works](#how-generation-works)
- [Repository structure](#repository-structure)
- [REST API](#rest-api)
- [Data model](#data-model)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Planned enhancements](#planned-enhancements)
- [Project information](#project-information)

## Overview

FlareAI brings visual creation and social post copy into one workflow. A user supplies a topic, chooses a platform, then either selects a saved reference image or provides a custom design prompt. The application asks Cloudflare Workers AI to generate the image and, for social post generation, uses a vision-language model to write a matching description and hashtags.

The project demonstrates a full-stack separation of concerns: a React and Vite interface talks to a Spring Boot REST API; backend services coordinate model requests and persistence; PostgreSQL stores the application records and image bytes. This keeps model credentials and generation workflows on the server rather than in browser code.

**Storage note:** The current implementation stores generated and reference image bytes as PostgreSQL `BYTEA`. The backend defaults to a local PostgreSQL datasource; Supabase settings are shown as commented examples in the configuration and can also be supplied through Spring datasource environment variables. There is no Cloudinary integration in the source. Conversation deletion currently detaches generated records from the conversation; it does not delete the images.

## Features

| Capability | Current implementation |
|---|---|
| AI image generation | Calls Cloudflare Workers AI with `@cf/black-forest-labs/flux-2-klein-4b`; supports text prompts and reference-image input. |
| Social post generation | Builds a platform-aware visual prompt, generates an image, then sends the generated image and topic to Cloudflare's vision-language model for post copy. |
| Captions and hashtags | Stores the generated caption and hashtags with the image record. The caption prompt requests exactly three hashtags and applies platform-specific length guidance. |
| Platform selection | Platform choices are provided in the frontend. Caption guidance includes Instagram, LinkedIn, Facebook, YouTube Community, and X/Twitter. |
| Reference image library | Uploads named images, lists metadata, serves image bytes, and supports deleting a reference. Uploaded reference bytes are stored in PostgreSQL. |
| Reusable design prompts | Provides create, list, retrieve, update, and delete operations for saved design prompts. |
| Conversation history | Groups generated image records by conversation and exposes conversation title and image-summary data. |
| Image retrieval and download | Serves stored generated-image bytes inline and through a download endpoint. |
| Conversation deletion | Deletes the conversation row after setting its generated images' conversation relationship to `null`; generated images remain available in the generated-image records. |

**Not implemented in the backend API:** individual generated-image deletion, Cloudinary storage, and cascading deletion of generated images with a conversation. Although the frontend API helper contains a request for deleting an individual image, there is no corresponding controller route in the backend.

## Technology stack

| Area | Technologies found in the repository |
|---|---|
| Frontend | React `^19.3.1`, JavaScript, HTML, CSS, Tailwind CSS `^4.3.5`, Vite `^8.4.0`, Lucide React `^1.91.0` |
| Backend | Java 21, Spring Boot `4.2.0`, Spring Web MVC, Spring WebFlux (`WebClient`), Spring Data JPA, Hibernate (managed by Spring Boot), Maven, Lombok |
| AI | Cloudflare Workers AI; `@cf/black-forest-labs/flux-2-klein-4b` for image generation and `@cf/meta/llama-3.2-11b-vision-instruct` for social content generation |
| Database | PostgreSQL, accessed through the PostgreSQL JDBC driver and Spring Data JPA; Supabase can be configured as the PostgreSQL host |
| Developer tools | Git, GitHub, Maven Wrapper, npm |
| Deployment evidence | Vercel is referenced as an allowed frontend CORS origin. No deployment configuration for the backend or frontend is included in this repository. |

Versions above are the declared versions in `frontend/package.json` and `backend/pom.xml`. Spring Boot manages versions for its dependencies; no separate Hibernate version is pinned in the project POM.

## Architecture

```mermaid
flowchart LR
    U[User] --> FE[React frontend<br/>Vite]
    FE -->|REST requests<br/>multipart form data| API[Spring Boot REST API]
    API --> SVC[Application services]
    SVC -->|Image prompt + optional reference| FLUX[Cloudflare Workers AI<br/>FLUX.2 Klein 4B]
    SVC -->|Generated image + topic + platform| LLAMA[Cloudflare Workers AI<br/>Llama 3.2 11B Vision Instruct]
    SVC -->|JPA entities and image bytes| DB[(PostgreSQL)]
    FLUX -->|Image bytes| SVC
    LLAMA -->|Caption and hashtags| SVC
    DB -->|Records and image bytes| API
    API -->|JSON or image/png| FE
```

- **React frontend:** Provides the landing pages, creative workspace, platform and design-mode selection, reference-image management, prompt presets, and conversation UI. `frontend/src/services/api.js` centralizes calls to the backend.
- **Spring Boot API:** Validates requests, coordinates services, returns JSON or image data, and persists records through Spring Data JPA.
- **Cloudflare Workers AI:** `CloudflareImageService` calls the configured FLUX model. `CloudflareCaptionService` sends the generated image and prompt to Llama 3.2 Vision Instruct for accompanying text.
- **PostgreSQL:** Stores conversations, prompt presets, reference image metadata and bytes, and generated image metadata and bytes. Image binaries are not stored in Cloudinary in the current code.
- **HTTP client:** Spring `WebClient` is configured with the Cloudflare bearer token and used for AI requests. Image retrieval from PostgreSQL is served by Spring MVC from the stored bytes.

## How generation works

```mermaid
sequenceDiagram
    actor User
    participant UI as React UI
    participant API as Spring Boot API
    participant ImageAI as Cloudflare FLUX.2 Klein 4B
    participant TextAI as Cloudflare Llama 3.2 Vision
    participant DB as PostgreSQL

    User->>UI: Enter topic, platform, design/reference, conversation
    UI->>API: POST /api/cloudflare/generate-post or /generate-post-with-reference
    API->>ImageAI: Generate image (reference image is optional)
    ImageAI-->>API: Image bytes
    API->>TextAI: Image + topic + platform
    TextAI-->>API: Caption and hashtags
    API->>DB: Save image bytes and generation metadata
    API-->>UI: Return generated image/png
    UI->>API: Fetch conversation / image history as needed
    API->>DB: Read records and image bytes
    API-->>UI: Return JSON summaries or image bytes
```

In reference-image mode, the backend reads the selected reference from PostgreSQL, resizes it before sending it to the image model, then continues with caption generation and persistence. Social post-generation calls include the conversation ID so the saved image can appear in that conversation. The response to the generation request is the PNG image; the frontend refreshes the conversation to obtain its saved record details.

## Repository structure

```text
.
├── backend/
│   ├── .mvn/wrapper/
│   │   └── maven-wrapper.properties
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/aiimagestudio/
│   │   │   │   ├── AiImageStudioApplication.java
│   │   │   │   ├── config/
│   │   │   │   │   └── CloudflareConfig.java
│   │   │   │   ├── controller/
│   │   │   │   │   ├── CloudflareImageController.java
│   │   │   │   │   ├── ConversationController.java
│   │   │   │   │   ├── CustomDesignPromptController.java
│   │   │   │   │   ├── GeminiImageController.java
│   │   │   │   │   ├── GeneratedImageController.java
│   │   │   │   │   └── ReferenceImageController.java
│   │   │   │   ├── dto/
│   │   │   │   │   ├── ConversationResponse.java
│   │   │   │   │   ├── GeneratedImageResponse.java
│   │   │   │   │   ├── GeneratedImageSummary.java
│   │   │   │   │   └── ReferenceImageResponse.java
│   │   │   │   ├── entity/
│   │   │   │   │   ├── Conversation.java
│   │   │   │   │   ├── CustomDesignPrompt.java
│   │   │   │   │   ├── GeneratedImage.java
│   │   │   │   │   └── ReferenceImage.java
│   │   │   │   ├── repository/
│   │   │   │   │   ├── ConversationRepository.java
│   │   │   │   │   ├── CustomDesignPromptRepository.java
│   │   │   │   │   ├── GeneratedImageRepository.java
│   │   │   │   │   └── ReferenceImageRepository.java
│   │   │   │   └── service/
│   │   │   │       ├── CloudflareCaptionService.java
│   │   │   │       ├── CloudflareImageService.java
│   │   │   │       ├── ConversationService.java
│   │   │   │       ├── CustomDesignPromptService.java
│   │   │   │       ├── GeminiImageService.java
│   │   │   │       ├── GeneratedImageService.java
│   │   │   │       └── ReferenceImageService.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/java/com/aiimagestudio/
│   │       └── AiImageStudioApplicationTests.java
│   ├── .gitattributes
│   ├── .gitignore
│   ├── mvnw
│   ├── mvnw.cmd
│   └── pom.xml
├── frontend/
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── landing/
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── Navbar.jsx
│   │   │   ├── ChatWorkspace.jsx
│   │   │   ├── ConfirmDeleteModal.jsx
│   │   │   ├── CustomDesignPromptModal.jsx
│   │   │   ├── DeleteConversationModal.jsx
│   │   │   ├── DesignModeSelector.jsx
│   │   │   ├── GenerationLoader.jsx
│   │   │   ├── HeadBar.jsx
│   │   │   ├── PlatformSelector.jsx
│   │   │   ├── ReferenceImagePicker.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/
│   │   │   ├── landing/
│   │   │   │   ├── AboutPage.jsx
│   │   │   │   ├── ContactPage.jsx
│   │   │   │   ├── HomePage.jsx
│   │   │   │   ├── TechnologiesPage.jsx
│   │   │   │   └── WorkflowPage.jsx
│   │   │   ├── HelpGuide.jsx
│   │   │   └── Settings.jsx
│   │   ├── services/api.js
│   │   ├── utils/postText.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
└── README.md
```

**Backend responsibilities:** `controller` exposes HTTP routes; `service` handles generation, prompt management, and persistence workflows; `entity` maps the four database tables; `repository` provides JPA access; `dto` shapes API responses; `config/CloudflareConfig.java` configures the authenticated `WebClient`. The older Gemini controller/service files remain in the source tree, but the Gemini controller is commented out and Gemini is not the active generation path.

**Frontend responsibilities:** `components` contains workspace and reusable UI elements; `pages` contains the landing, help, and settings screens; `services/api.js` implements backend requests; `utils/postText.js` contains post text utilities.

## REST API

Unless noted otherwise, endpoints are served from the Spring Boot application at `http://localhost:8080`. `id` path parameters are database record IDs. Generation endpoints return `image/png`; image retrieval endpoints return image bytes.

### Image generation

| Method | Endpoint | Request | Response |
|---|---|---|---|
| `POST` | `/api/cloudflare/generate` | Query/form parameter `prompt` | PNG image; saves a generated-image record. |
| `POST` | `/api/cloudflare/generate-with-reference` | `prompt`, `referenceImageId` | PNG image generated using the stored reference; saves a record. |
| `POST` | `/api/cloudflare/generate-post` | Multipart fields: `contentPrompt`, `designPrompt`, `platform`, optional `conversationId` | PNG image; generates and saves a caption/hashtags with the record. |
| `POST` | `/api/cloudflare/generate-post-with-reference` | Multipart fields: `contentPrompt`, `platform`, `referenceImageId`, optional `conversationId` | PNG image with reference-image styling and saved post copy. |
| `POST` | `/api/cloudflare/generate-post-simple` | `contentPrompt`, `designPrompt`, `platform` | PNG image; no conversation ID parameter. |
| `POST` | `/api/cloudflare/generate-post-reference-simple` | `contentPrompt`, `platform`, `referenceImageId` | PNG image; no conversation ID parameter. |

Example request for the workspace's custom-design mode:

```bash
curl -X POST http://localhost:8080/api/cloudflare/generate-post \
  -F 'contentPrompt=Practical ways to reduce food waste' \
  -F 'designPrompt=Clean editorial layout with warm colors' \
  -F 'platform=Instagram' \
  -F 'conversationId=1' \
  --output generated-post.png
```

### Generated images

| Method | Endpoint | Request | Response |
|---|---|---|---|
| `GET` | `/api/generated-images` | None | JSON array of metadata (`id`, prompts, platform, model, reference ID, content type, created time, caption, hashtags). |
| `GET` | `/api/generated-images/{id}/image` | Path ID | Stored image bytes, served inline. |
| `GET` | `/api/generated-images/{id}/download` | Path ID | Stored image bytes with attachment disposition. |

There is **no generated-image deletion endpoint** in the backend controller at present.

### Reference images

| Method | Endpoint | Request | Response |
|---|---|---|---|
| `POST` | `/api/reference-images` | Multipart fields `name` and `image` | `201 Created` with a text message containing the new ID. |
| `GET` | `/api/reference-images` | None | JSON array of `id`, `name`, and `contentType`. |
| `GET` | `/api/reference-images/{id}/image` | Path ID | Stored image bytes; `404` if not found. |
| `DELETE` | `/api/reference-images/{id}` | Path ID | Text confirmation; `404` if not found. |

### Conversations

| Method | Endpoint | Request | Response |
|---|---|---|---|
| `POST` | `/api/conversations` | JSON: `{"title":"Campaign ideas"}` | `201 Created`, conversation DTO including generated-image summaries. |
| `GET` | `/api/conversations` | None | JSON array of conversation DTOs. |
| `GET` | `/api/conversations/{id}` | Path ID | Conversation DTO with generated-image summaries. |
| `PUT` | `/api/conversations/{id}` | JSON: `{"title":"Updated title"}` | Updated conversation DTO. |
| `DELETE` | `/api/conversations/{id}` | Path ID | `204 No Content`; generated images are retained and become unassigned. |

### Custom design prompts

| Method | Endpoint | Request | Response |
|---|---|---|---|
| `POST` | `/api/custom-design-prompts` | JSON with `name` and `designPrompt` | `201 Created`, saved prompt entity. |
| `GET` | `/api/custom-design-prompts` | None | JSON array of saved prompts. |
| `GET` | `/api/custom-design-prompts/{id}` | Path ID | Prompt entity. |
| `PUT` | `/api/custom-design-prompts/{id}` | JSON with `name` and `designPrompt` | Updated prompt entity. |
| `DELETE` | `/api/custom-design-prompts/{id}` | Path ID | `204 No Content`. |

## Data model

The JPA entities map to four tables. PostgreSQL stores the binary image columns in addition to the records and metadata.

```mermaid
erDiagram
    CONVERSATIONS ||--o{ GENERATED_IMAGES : "has (optional association)"
    GENERATED_IMAGES }o..o| REFERENCE_IMAGES : "referenceImageId value (not a JPA relation)"
    CONVERSATIONS {
        bigint id PK
        string title
        datetime created_at
        datetime updated_at
    }
    GENERATED_IMAGES {
        bigint id PK
        bigint conversation_id FK "nullable"
        bigint reference_image_id "nullable scalar ID"
        text content_prompt
        text design_prompt
        bytea image_data
        string content_type
        text post_description
        text hashtags
        string platform
        string model
        datetime created_at
    }
    REFERENCE_IMAGES {
        bigint id PK
        string name
        bytea image_data
        string content_type
        datetime created_at
    }
    CUSTOM_DESIGN_PROMPTS {
        bigint id PK
        string name
        text design_prompt
        datetime created_at
        datetime updated_at
    }
```

- A conversation can be associated with multiple generated images. The `conversation_id` relationship is nullable; deleting a conversation sets its generated images' conversation to `null` before deleting the conversation.
- A generated image stores its prompt, optional design prompt, platform, model, optional reference image ID, content metadata, generated copy, timestamp, and image bytes.
- `referenceImageId` on `GeneratedImage` is a scalar field, not a declared JPA relationship or foreign key in the entity mapping.
- Reference images are stored independently and can be selected for multiple generations. The conversation deletion workflow does not delete reference images.
- Custom design prompts are standalone reusable records; they do not have a JPA relationship to generated images.
- No Cloudinary URL or public ID is present in the current entity model.

## Getting started

### Prerequisites

- Java 21
- Node.js and npm
- Git
- PostgreSQL (local or hosted, including Supabase PostgreSQL)
- A Cloudflare account with Workers AI access and an API token
- Maven is optional when using the included Maven Wrapper

### 1. Clone the repository

```bash
git clone https://github.com/Jagadesh152004/AI-Powered-Social-Media-Post-Generation-Platform.git
cd AI-Powered-Social-Media-Post-Generation-Platform
```

### 2. Configure PostgreSQL and Cloudflare

The backend reads the Cloudflare account and token from `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`. Database connection settings use Spring Boot's standard datasource properties, which can be overridden with environment variables. `application.properties` has a local datasource configuration; replace its values or override them as below, and never reuse committed credentials for a shared or production database. Set credentials in your shell or a local, untracked environment file; do not commit secrets.

For a local PostgreSQL database:

```bash
export SPRING_DATASOURCE_URL='jdbc:postgresql://localhost:5432/ai-image-studio'
export SPRING_DATASOURCE_USERNAME='your-postgres-user'
export SPRING_DATASOURCE_PASSWORD='your-postgres-password'

export CLOUDFLARE_ACCOUNT_ID='your-cloudflare-account-id'
export CLOUDFLARE_API_TOKEN='your-cloudflare-api-token'
```

For Supabase PostgreSQL, set the datasource URL and credentials for your project, for example:

```bash
export SPRING_DATASOURCE_URL='jdbc:postgresql://<host>:5432/postgres?sslmode=require'
export SPRING_DATASOURCE_USERNAME='your-database-user'
export SPRING_DATASOURCE_PASSWORD='your-database-password'
```

The configured image model is `@cf/black-forest-labs/flux-2-klein-4b`; the caption service uses `@cf/meta/llama-3.2-11b-vision-instruct`. The application currently sets Hibernate `ddl-auto=update`; review database migration and schema-management needs before deploying to a production database. Multipart uploads are limited to 10 MB by the current application properties.

### 3. Start the backend

In a terminal with the environment variables above and PostgreSQL available:

```bash
cd backend
./mvnw spring-boot:run
```

The API starts on port `8080` by default.

### 4. Start the frontend

In another terminal:

```bash
cd frontend
npm ci
npm run dev
```

Vite prints the local frontend URL (normally `http://localhost:5173`). The frontend defaults to the backend URL `http://localhost:8080`. To override it, create `frontend/.env.local`:

```dotenv
VITE_API_BASE_URL=http://localhost:8080
```

### Useful commands

```bash
# Frontend production build and lint
cd frontend
npm run build
npm run lint

# Backend tests
cd ../backend
./mvnw test
```

## Deployment

The repository does not include deployment manifests or infrastructure configuration. The backend is configured to run as a Spring Boot service on port `8080`; no backend hosting platform or production deployment is verified here. A Vercel frontend URL is listed as an allowed CORS origin in the controllers, but that alone does not establish a current deployment. PostgreSQL is the persistence layer, and Cloudflare Workers AI provides the model APIs. Cloudinary is not integrated in the current implementation.

For a deployment, configure the frontend's `VITE_API_BASE_URL` to the reachable API base URL, configure the API's datasource and Cloudflare credentials in the hosting environment, and align CORS settings with the frontend's actual domain.

## Screenshots

No screenshots are currently present in the repository. Replace these paths with project captures when available:

### Home page

![Home Page](docs/screenshots/home-page.png)

### AI studio

![AI Studio](docs/screenshots/ai-studio.png)

### Image generation

![Image Generation](docs/screenshots/image-generation.png)

### Generated image results

![Generated Image Results](docs/screenshots/generated-results.png)

### Conversation history

![Conversation History](docs/screenshots/conversation-history.png)

### Reference image management

![Reference Image Management](docs/screenshots/reference-images.png)

### Custom design prompts

![Custom Design Prompts](docs/screenshots/custom-design-prompts.png)

## Planned enhancements

These are ideas for future development, not implemented features:

- Add individual generated-image deletion and decide whether conversation deletion should also remove its images.
- Move image binaries to object storage (for example, Cloudinary) and keep their storage references in PostgreSQL.
- Add user authentication and per-user access controls for conversations, references, and prompts.
- Add more generation models and optional image editing.
- Expand the set of supported platforms and add batch generation.
- Add search, filtering, and sorting to generation history.

## Project information

- **Name:** FlareAI
- **Title:** AI-Powered Social Media Content & Visual Generation Platform
- **Type:** Full-stack AI-powered web application
- **Primary technologies:** React, Java 21, Spring Boot, Cloudflare Workers AI, PostgreSQL
- **Repository:** [GitHub](https://github.com/Jagadesh152004/AI-Powered-Social-Media-Post-Generation-Platform)
- **License:** No license file is present in the repository.
