# Module 14 – SBA: Secure Web Portal Reflection

## 1. Project Overview

The goal of this project was to build a secure web portal for Innovate Inc. The application allows users to register, log in, authenticate using GitHub OAuth, and manage their personal bookmarks.

The project uses Node.js, Express, MongoDB, and JWT authentication to provide secure user access and bookmark management.

Each user can create, view, update, and delete their own bookmarks. Authentication middleware protects the bookmark routes, and ownership checks prevent users from accessing or modifying another user's bookmarks.

## 2. Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework used to create API routes.
- **MongoDB** – NoSQL database used to store users and bookmarks.
- **Mongoose** – ODM used to define schemas and interact with MongoDB.
- **bcrypt** – Used to hash user passwords before storing them.
- **jsonwebtoken (JWT)** – Used to authenticate users and protect routes.
- **Passport.js** – Authentication middleware.
- **passport-github2** – Used to implement GitHub OAuth authentication.
- **dotenv** – Used to load environment variables.
- **Postman** – Used to test API endpoints.
- **MongoDB Compass** – Used to verify database records.

## 3. Project Features

### 3.1 User Registration
- Users can register with a username, email, and password.
- Duplicate email registrations are prevented.
- Passwords are hashed using bcrypt before being stored in MongoDB.

### 3.2 User Login
- Registered users can log in using their email and password.
- Passwords are verified using bcrypt.
- A JWT is generated after successful authentication.
- The JWT expires after two hours.

### 3.3 GitHub OAuth Authentication
- Users can authenticate through their GitHub account.
- Passport.js and the GitHub OAuth strategy handle authentication.
- Existing GitHub users are identified using their GitHub ID.
- New GitHub users can be created in MongoDB.

### 3.4 Bookmark Management
Authenticated users can:
- Create a bookmark.
- Retrieve all their bookmarks.
- Retrieve a specific bookmark by ID.
- Update an existing bookmark.
- Delete a bookmark.

### 3.5 Route Protection and Ownership Verification
- Bookmark routes are protected using JWT authentication middleware.
- Requests without a valid JWT are rejected.
- Users can only access bookmarks associated with their own account.
- A user cannot update or delete another user's bookmark.

## 4. Project Folder Structure

```text
SBA-14-secure-web-portal/
│
├── config/
│   ├── db.js
│   └── passport.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   └── Bookmark.js
│
├── routes/
│   ├── userRoutes.js
│   └── bookmarkRoutes.js
│
├── screenshots/
│   ├── screenshots
│
├── .env
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── REFLECTION.md
```

**Note:** The `.env` file contains environment variables and is excluded from Git using `.gitignore`.

## 5. API Endpoints

All API endpoints are served from:

`http://localhost:3000`

### 5.1 User Registration

**Endpoint:** `POST /api/users/register`

Registers a new user.

Example request body:

```json
{
  "username": "Student C",
  "email": "studentc@example.com",
  "password": "password123"
}
```

Expected result:
- A new user is created.
- The password is hashed before storage.
- The response does not expose the user's password.

### 5.2 User Login

**Endpoint:** `POST /api/users/login`

Authenticates an existing user.

Example request body:

```json
{
  "email": "studentc@example.com",
  "password": "password123"
}
```

Expected result:
- The credentials are verified.
- A JWT is generated and returned.
- The token is used to access protected bookmark routes.

### 5.3 GitHub OAuth Login

**Endpoint:** `GET /api/users/auth/github`

Initiates authentication through GitHub.

**Callback:** `GET /api/users/auth/github/callback`

Expected result:
- The user is authenticated through GitHub.
- The user is found or created in MongoDB.
- The OAuth login process completes successfully.

### 5.4 Create a Bookmark

**Endpoint:** `POST /api/bookmarks`

Creates a bookmark for the authenticated user.

Example request body:

```json
{
  "title": "MDN JavaScript",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
}
```

Expected result:
- A new bookmark is created.
- The authenticated user's ID is associated with the bookmark.

### 5.5 Retrieve All Bookmarks

**Endpoint:** `GET /api/bookmarks`

Retrieves bookmarks belonging to the authenticated user.

Expected result:
- Only the logged-in user's bookmarks are returned.

### 5.6 Retrieve a Specific Bookmark

**Endpoint:** `GET /api/bookmarks/:id`

Retrieves a bookmark using its ID.

Expected result:
- The requested bookmark is returned if it belongs to the authenticated user.
- A bookmark belonging to another user cannot be accessed.

### 5.7 Update a Bookmark

**Endpoint:** `PUT /api/bookmarks/:id`

Updates an existing bookmark.

Example request body:

```json
{
  "title": "Updated JavaScript Documentation",
  "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
}
```

Expected result:
- The bookmark is updated if it belongs to the authenticated user.
- Other users cannot update the bookmark.

### 5.8 Delete a Bookmark

**Endpoint:** `DELETE /api/bookmarks/:id`

Deletes an existing bookmark.

Expected result:
- The bookmark is deleted if it belongs to the authenticated user.
- Other users cannot delete the bookmark.

## 6. API Testing and Screenshots

The API endpoints were tested using Postman. MongoDB Compass was used to verify that user and bookmark records were stored in the database.

### 6.1 User Registration

**Endpoint:** `POST /api/users/register`

- Expected Result: A new user account should be created successfully.
- Actual Result: Student C was registered successfully.

![User Registration Success](screenshots/01-user-registration-student-c-success.png)

### 6.2 User Login

**Endpoint:** `POST /api/users/login`

- Expected Result: Valid credentials should authenticate the user and return a JWT.
- Actual Result: Student C logged in successfully and received a JWT.

![User Login Success](screenshots/02-user-login-student-c-success.png)

### 6.3 GitHub OAuth Login

**Endpoint:** `GET /api/users/auth/github`

- Expected Result: The user should be able to authenticate using GitHub.
- Actual Result: GitHub OAuth authentication completed successfully.

![GitHub OAuth Login Success](screenshots/03-github-oauth-login-success.png)

### 6.4 MongoDB Users Collection

- Expected Result: Registered users should be stored in the MongoDB users collection.
- Actual Result: The users collection was verified in MongoDB Compass.

![MongoDB Users Collection](screenshots/04-mongodb-users-collection.png)

### 6.5 Create a Bookmark

**Endpoint:** `POST /api/bookmarks`

- Expected Result: A bookmark should be created and associated with the authenticated user.
- Actual Result: Student C successfully created a bookmark.

![Create Bookmark](screenshots/05-create-bookmark-student-c-success.png)

### 6.6 Retrieve All Bookmarks

**Endpoint:** `GET /api/bookmarks`

- Expected Result: Only bookmarks belonging to the authenticated user should be returned.
- Actual Result: Student C's bookmarks were retrieved successfully.

![Retrieve All Bookmarks](screenshots/06-get-bookmarks-student-c-success.png)

### 6.7 Retrieve a Bookmark by ID

**Endpoint:** `GET /api/bookmarks/:id`

- Expected Result: The requested bookmark should be returned if it belongs to the authenticated user.
- Actual Result: The requested bookmark was retrieved successfully.

![Retrieve Bookmark by ID](screenshots/07-get-bookmark-by-id-student-c-success.png)

### 6.8 Update a Bookmark

**Endpoint:** `PUT /api/bookmarks/:id`

- Expected Result: The authenticated user should be able to update their own bookmark.
- Actual Result: Student C successfully updated the bookmark.

![Update Bookmark](screenshots/08-update-bookmark-student-c-success.png)

### 6.9 Delete a Bookmark

**Endpoint:** `DELETE /api/bookmarks/:id`

- Expected Result: The authenticated user should be able to delete their own bookmark.
- Actual Result: Student C successfully deleted the bookmark.

![Delete Bookmark](screenshots/09-delete-bookmark-student-c-success.png)

### 6.10 Unauthorized Access Without a Token

**Endpoint:** `GET /api/bookmarks`

- Expected Result: Requests without an authentication token should be rejected.
- Actual Result: The server returned `401 Unauthorized` with the message that an authentication token is required.

![Unauthorized Access Without Token](screenshots/10-unauthorized-access-no-token.png)

### 6.11 Unauthorized Access to Another User's Bookmark

**Endpoint:** `GET /api/bookmarks/:id`

- Expected Result: Student D should not be able to access a bookmark created by Student C.
- Actual Result: The ownership-protection test was performed using a second user's authentication token.

![Unauthorized Bookmark Access by Second User](screenshots/11-unauthorized-bookmark-access-second-user.png)

### 6.12 MongoDB Database Verification

- Expected Result: The application database and its collections should be available in MongoDB.
- Actual Result: The `secure_web_portal` database and its collections were verified using MongoDB Compass.

![MongoDB Database Verification](screenshots/12-mongodb-secure-web-portal-database.png)

### 6.13 MongoDB Bookmark Document Verification

- Expected Result: The bookmark document should contain its title, URL, creation date, and associated user ID.
- Actual Result: The bookmark document was verified in MongoDB Compass, including its user reference.

![MongoDB Bookmark Document](screenshots/13-mongodb-bookmark-document.png)

### 6.14 Test Results Summary

| Test | Expected Result | Actual Result | Status |
|---|---|---|---|
| User registration | New user account created | Student C registered successfully | ✅ Successful |
| User login | Valid credentials accepted and JWT returned | Login successful; JWT returned | ✅ Successful |
| GitHub OAuth | User authenticated through GitHub | OAuth login completed successfully | ✅ Successful |
| MongoDB users verification | User records stored in database | Users collection verified | ✅ Successful |
| Create bookmark | Bookmark created for logged-in user | Bookmark created successfully | ✅ Successful |
| Retrieve all bookmarks | Only user's bookmarks returned | Bookmarks retrieved successfully | ✅ Successful |
| Retrieve bookmark by ID | Requested bookmark returned | Bookmark retrieved successfully | ✅ Successful |
| Update bookmark | Own bookmark updated | Bookmark updated successfully | ✅ Successful |
| Delete bookmark | Own bookmark deleted | Bookmark deleted successfully | ✅ Successful |
| Access without token | Request rejected | `401 Unauthorized` returned | ✅ Successful |
| Access another user's bookmark | Unauthorized access prevented | Student D received `404 Not Found` when attempting to access Student C's bookmark | ✅ Successful |
| MongoDB database verification | Database and collections visible | Database and collections verified | ✅ Successful |
| MongoDB bookmark verification | Bookmark document stored with user reference | Bookmark document verified | ✅ Successful |

## 7. HTTP Status Codes

The following HTTP status codes were used by the API:

| Status Code | Meaning | Usage |
|---|---|---|
| `200 OK` | Request successful | Login, retrieval, update, and deletion |
| `201 Created` | Resource successfully created | User registration and bookmark creation |
| `400 Bad Request` | Invalid request | Validation or missing required information |
| `401 Unauthorized` | Authentication required or invalid | Missing, invalid, or expired JWT |
| `404 Not Found` | Resource not found | Bookmark does not exist or does not belong to the logged-in user |
| `500 Internal Server Error` | Server-side error | Unexpected server errors |

## 8. Challenges Faced

### 8.1 MongoDB Connection

Initially, I faced connection issues while trying to connect the application to the local MongoDB server.

I investigated the connection issue and used MongoDB Compass to verify the local database connection. After resolving the issue, the application connected successfully to MongoDB.

### 8.2 GitHub OAuth Configuration

Setting up GitHub OAuth required configuring the GitHub Client ID, Client Secret, and callback URL.

I also needed to request the appropriate GitHub email permission using the `user:email` scope so that the application could retrieve the user's email address.

After correcting the configuration, GitHub OAuth authentication worked successfully.

### 8.3 Protecting Bookmark Routes

Another important challenge was ensuring that users could only access their own bookmarks.

I used JWT authentication middleware to identify the logged-in user. I then included the authenticated user's ID in the database queries for retrieving, updating, and deleting bookmarks.

This ensured that a user could not access another user's bookmark simply by providing its ID.

## 9. Security and Screenshot Privacy

Security was an important part of this project.

The following security practices were implemented:

- Passwords are hashed using bcrypt before being stored.
- JWTs are used to authenticate users.
- Protected routes require a valid JWT.
- JWTs have a two-hour expiration period.
- Bookmark operations check the authenticated user's ID to enforce ownership.
- Environment variables are stored in the `.env` file.
- The `.env` file is excluded from Git using `.gitignore`.

For screenshot privacy, personal usernames, passwords, and sensitive credentials were concealed where necessary. Relevant evidence, such as successful API responses, user IDs, database and collection names, and authentication results, was kept visible to demonstrate that the implementation and testing were completed.

## 10. Future Improvements

Some possible improvements for this project include:

- Add pagination when retrieving bookmarks.
- Add search and filtering functionality for bookmarks.
- Implement refresh tokens for improved authentication management.
- Add more comprehensive input validation.
- Improve error handling and logging.
- Add automated API tests.
- Build a frontend interface for users to manage bookmarks.

## 11. Conclusion and Learning Outcomes

This project helped me understand how to build a secure backend application using Node.js, Express, MongoDB, and authentication technologies.

I gained practical experience with:

- Creating REST API endpoints.
- Designing MongoDB schemas and models using Mongoose.
- Hashing passwords with bcrypt.
- Generating and verifying JWTs.
- Protecting routes using authentication middleware.
- Implementing GitHub OAuth authentication using Passport.js.
- Performing CRUD operations.
- Enforcing user ownership of resources.
- Testing APIs using Postman.
- Verifying stored data using MongoDB Compass.

One of the most important things I learned was that authentication alone is not enough to secure  an application. It is also necessary to verify resource ownership so that users can only access and manage their own data.

Overall, this project strengthened my understanding of backend development, authentication, authorization, database operations, and API security.