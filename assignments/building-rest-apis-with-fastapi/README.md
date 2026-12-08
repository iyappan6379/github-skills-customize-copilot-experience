# 📘 Assignment: Building REST APIs with FastAPI

## 🎯 Objective

Students will build a REST API using FastAPI that handles CRUD operations for a simple resource. This assignment introduces web APIs, HTTP methods, data validation with Pydantic, and interactive API documentation.

## 📝 Tasks

### 🛠️ Set Up a FastAPI Project

#### Description

Create a new FastAPI project and run a basic app that returns a welcome message from its root endpoint.

#### Requirements

Completed program should:
- Install FastAPI and Uvicorn
- Create a FastAPI app that runs with Uvicorn
- Include a root endpoint that returns a JSON welcome message

### 🛠️ Build CRUD Endpoints

#### Description

Implement GET, POST, PUT, and DELETE endpoints for a simple resource, such as a list of books, with data validation using Pydantic models.

#### Requirements

Completed program should:
- List all items with a GET endpoint
- Create a new item with a POST endpoint
- Retrieve a single item by its ID with a GET endpoint
- Update an item with a PUT endpoint
- Delete an item with a DELETE endpoint
- Validate request data with Pydantic models
- Return appropriate HTTP status codes

### 🛠️ Test and Document the API

#### Description

Test every endpoint and explore the automatic interactive documentation that FastAPI generates.

#### Requirements

Completed program should:
- Verify each endpoint works by sending requests and checking the responses
- Open the interactive API documentation at `/docs` and confirm all endpoints are listed
- Return a clear error response when a requested item does not exist
