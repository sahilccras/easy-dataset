# Easy Dataset Agent Guide

## Project Overview

Easy Dataset is an application designed for creating fine-tuning datasets for Large Language Models (LLMs). It provides a complete workflow, from document processing to dataset exporting, supporting multiple file formats and AI models.

## Technology Stack

- **Frontend**: Next.js 14 (App Router), React 18, Material-UI v5
- **Backend**: Node.js, Prisma ORM, SQLite
- **AI Integration**: OpenAI API, Ollama, Zhipu AI, OpenRouter
- **Desktop Application**: Electron
- **Internationalization**: i18next
- **Build Tools**: npm/pnpm, Electron Builder

## Core Architecture

### 1. Data Flow Architecture

```
Document Upload → Text Splitting → Question Generation → Answer Generation → Dataset Export
    ↓           ↓          ↓          ↓          ↓
File Processing    Smart Chunking    LLM Generation    LLM Generation    Format Conversion
```

### 2. Module Structure

```
lib/
├── api/          # API Interface Layer
├── db/           # Data Access Layer
├── file/         # File Processing Module
├── llm/          # AI Model Integration
├── services/     # Business Logic Layer
└── util/         # Utility Functions
```

## Development Guide

### Environment Setup

```bash
# Install dependencies
npm install

# Database initialization
npm run db:push

# Development mode
npm run dev

# Build
npm run build
```

### Code Style

- Use ES6+ syntax
- Modular development
- Use async/await for asynchronous operations
- Use try/catch for error handling
- Use JSDoc format for comments

### Important File Paths

- **Main Entry**: `app/page.js`
- **Project Route**: `app/projects/[projectId]/`
- **API Route**: `app/api/`
- **LLM Core**: `lib/llm/core/index.js`
- **Task Processing**: `lib/services/tasks/`

## Functional Module Details

### 1. Document Processing Module (`lib/file/`)

- **Supported Formats**: PDF, Markdown, DOCX, EPUB, TXT
- **Core Features**:
  - Smart text splitting
  - Table of contents extraction
  - Custom delimiter chunking
  - Multilingual support

### 2. AI Model Integration (`lib/llm/`)

- **Supported Providers**:
  - OpenAI (GPT series)
  - Ollama (Local models)
  - Zhipu AI (GLM series)
  - OpenRouter (Multi-model aggregation)
- **Features**:
  - Unified API interface
  - Streaming output support
  - Multilingual prompts
  - Error retry mechanism

### 3. Task System (`lib/services/tasks/`)

- **Task Types**:
  - File processing tasks
  - Question generation tasks
  - Answer generation tasks
  - Data cleaning tasks
- **State Management**: Pending, Processing, Completed, Failed

### 4. Data Management (`lib/db/`)

- **Data Models**:
  - Project
  - Text/Chunk
  - Question
  - Dataset
  - Tag

## Common Development Tasks

### Adding a New AI Model Provider

1. Create a new provider file in `lib/llm/core/providers/`
2. Implement the basic interface (generate, streamGenerate)
3. Register the provider in `lib/llm/core/index.js`
4. Update the configuration file and UI

### Adding Support for a New File Format

1. Create a format processor in `lib/file/file-process/`
2. Implement content extraction and text conversion logic
3. Update file type detection and validation
4. Add corresponding UI components

### Customizing Prompt Templates

1. Create a new prompt file in `lib/llm/prompts/`
2. Use i18n for multilingual support
3. Add configuration options in the settings interface
4. Test the effects of different models

### Adding a New Export Format

1. Create a new export component in `components/export/`
2. Implement data format conversion logic
3. Update the export dialog interface
4. Add format validation and error handling

## Debugging Tips

### 1. Database Debugging

```bash
# Open Prisma Studio
npm run db:studio

# View database file
sqlite3 prisma/db.sqlite
```

### 2. LLM API Debugging

```javascript
// Add logs in lib/llm/core/index.js
console.log('LLM Request:', { provider, model, prompt });
console.log('LLM Response:', response);
```

### 3. File Processing Debugging

```javascript
// Add debugging information in lib/file/
console.log('File processing:', fileName, fileType);
console.log('Text chunks:', chunks.length, chunks[0]);
```

## Performance Optimization Suggestions

### 1. File Processing Optimization

- Large file chunking
- Asynchronous concurrent processing
- Memory usage monitoring
- Progress bar display

### 2. LLM Call Optimization

- Request caching mechanism
- Batch request processing
- Retry strategy optimization
- Concurrency control

### 3. Frontend Performance Optimization

- Component lazy loading
- Virtual scrolling lists
- Image lazy loading
- Code splitting

## Common Problem Solving

### 1. Database Related Issues

- **Problem**: Database connection failed
- **Solution**: Check Prisma configuration, ensure the database file exists

### 2. LLM API Related Issues

- **Problem**: API call timeout
- **Solution**: Adjust the timeout, check the network connection, add a retry mechanism

### 3. File Processing Issues

- **Problem**: Memory overflow when processing large files
- **Solution**: Use stream processing, read in chunks, increase memory limit

### 4. Electron Packaging Issues

- **Problem**: The application cannot start after packaging
- **Solution**: Check dependency configurations, ensure native modules are packaged correctly

## Deployment Guide

### Docker Deployment

```bash
# Build image
docker build -t easy-dataset .

# Run container
docker run -d -p 1717:1717 -v ./local-db:/app/local-db easy-dataset
```

### Desktop Application Build

```bash
# Build installation packages for each platform
npm run electron-build-mac    # macOS
npm run electron-build-win    # Windows
npm run electron-build-linux  # Linux
```

## Contribution Guide

### Submission Standards

- Use conventional commits format
- Run lint check before submission
- Update relevant documentation
- Add test cases

### Branching Strategy

- `main`: Main branch, stable version
- `dev`: Development branch, integrates new features
- `feature/*`: Feature branches
- `fix/*`: Bug fix branches

---
