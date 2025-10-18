📝 Resume Builder Backend

A backend API for a Resume Builder system that allows users to register, login, manage resumes, and optionally login via LinkedIn for cross-platform integration. This backend supports profile image upload, resume CRUD operations, and LinkedIn OAuth login.

Features

    1.User registration and login (manual)
    2.JWT authentication middleware
    3.LinkedIn OAuth login for cross-platform integration
    4.Profile image upload using Multer
    5.Full CRUD operations for resumes
    6.Resume sections update and deletion
    7.Secure random password generation for LinkedIn users

Tech Stack

    1.Node.js & Express.js – Backend framework
    2.MongoDB & Mongoose – Database
    3.JWT – Authentication
    4.Multer – File upload (profile images)
    5.Axios – HTTP requests (LinkedIn API)
    6.Crypto – Generate secure random passwords


User Routes & Use Cases

    /api/v1/user/register-user: Allows a new user to register with email, password, and optional profile image. Used when a user signs up manually.

    /api/v1/user/login-user: Authenticates a user with email and password and returns a JWT token for accessing protected routes.

    /api/v1/user/is-login: Checks if the user is logged in by validating the JWT token. Used to maintain user sessions on the frontend.

    /api/v1/user/linkedin-login: Redirects the user to LinkedIn OAuth login page for cross-platform authentication.

    /api/v1/user/linkedin/callback: Handles LinkedIn OAuth callback, creates a new user or fetches an existing one, and returns a JWT token.

Resume Routes

    /api/v1/resume/create-resume: Creates a new resume for the logged-in user. Used after registration or LinkedIn login.

    /api/v1/resume/get-resume: Fetches the resume of the logged-in user for display or editing.

    /api/v1/resume/update-resume/:section: Updates an entire section of the resume (e.g., Education, Skills).

    /api/v1/resume/update-resume/:section/:index: Updates a specific item within a section (e.g., a particular project or skill).

    /api/v1/resume/delete-resume: Deletes the entire resume of the logged-in user.

    /api/v1/resume/delete-section/:section: Deletes a specific section from the user's resume.


Workflow Overview

    Register / Login

        User signs up manually (/register-user) or logs in via LinkedIn (/linkedin-login → /linkedin/callback).

    Session Validation

        JWT token is used with /is-login to verify the session.

    Resume Management

        Create new resume → /create-resume

    Fetch resume → /get-resume

        Update section/item → /update-resume/:section or /update-resume/:section/:index

        Delete section/full resume → /delete-section/:section or /delete-resume

    Cross-Platform Integration

        LinkedIn login fetches name, email, profile photo.

        Future enhancement: fetch courses, projects, and skills to auto-update resumes.



Future Enhancements

    1.Integrate with external platforms: courses, hackathons, internships.

    2.Fetch and auto-update resume sections from LinkedIn (paid plan required).

    3.Add role-based access for multiple types of users.

    4.Enable resume versioning and export to PDF.

Enviroment Variables

    PORT=5000
    MONGOURL=mongodb://127.0.0.1/resume_generate
    JWT_SECRET=<your_jwt_secret>
    LINKEDIN_CLIENT_ID=<your_linkedin_client_id>
    LINKEDIN_CLIENT_SECRET=<your_linkedin_client_secret>
    LINKEDIN_REDIRECT_URI=http://localhost:5000/api/v1/user/linkedin/callback
