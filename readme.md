# StackForge Backend – Microservices (Node.js)

A simple microservices-based backend system built using Node.js and Express to practice core backend architecture concepts like API Gateway, authentication, service separation, and reusable modules.

---

## Project Structure

![Architecture Diagram](./assets/folder-structure.png)

---

## Architecture Flow


![Architecture Flow](./assets/architecure-flow.png)

---

## Services

### User Service
- Register user
- Login user
- Generates JWT token

### Post Service
- Create post (authenticated)
- Delete own post
- Get logged-in user posts

### API Gateway
- Single entry point
- Routes requests to services
- Forwards headers (Authorization)

---

## Authentication Flow

1. User logs in via User Service  
2. Receives JWT token  
3. Token sent in headers:  
   Authorization: Bearer <token>  
4. Post Service verifies token  
5. Extracts userId from token  
6. Performs authorized actions  

---

## API Endpoints

### User Service
POST /api/users/register  
POST /api/users/login  

### Post Service
POST /api/posts  
DELETE /api/posts/:id  
GET /api/posts/my-posts  

---

## Example Flow

POST /api/users/login  
→ returns token  

POST /api/posts  
Authorization: Bearer <token>  
→ creates post with userId  

GET /api/posts/my-posts  
→ returns only logged-in user's posts  

---

## Key Concepts

- Microservices architecture  
- API Gateway pattern  
- JWT authentication  
- Service-level responsibility  
- Shared reusable modules  
- Secure resource ownership  

---

## Notes

- Each service runs independently  
- Shared folder used for common utilities  
- Authentication handled via JWT  
- Users can only access their own data  