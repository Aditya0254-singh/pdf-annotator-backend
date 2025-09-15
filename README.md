# PDF Annotator Backend

##  Overview
This is the backend for the PDF Annotator full-stack app.  
It handles:

- User authentication (JWT)
- PDF upload and local storage
- Highlight saving and retrieval
- MongoDB database with Mongoose

---

##  Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- Multer for file uploads
- JWT for authentication

---

##  Setup Instructions

1. Clone this repo:
   ```bash
   git clone https://github.com/Aditya0254-singh/pdf-annotator-backend.git
   cd pdf-annotator-backend
   
2. Install dependencies:
   npm install
   
3. Create a .env file:
   PORT=4000
   MONGO_URI=mongodb://localhost:27017/pdf-annotator
   JWT_SECRET=your_jwt_secret
   UPLOAD_DIR=./uploads
   TOKEN_EXPIRES_IN=7d
   
4. Make sure MongoDB is running locally:
   Mongod
   
5. Start the development server:
   npx nodemon src/index.js

---

Notes:
-> Uploaded PDF files are stored locally in the uploads/ directory.
-> Each file is tracked with a UUID.
-> Only authenticated users can upload or view their PDFs and highlights.

---

### Push the README

```bash
git add README.md
git commit -m "Add README"
git push


