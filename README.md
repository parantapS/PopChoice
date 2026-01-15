# PopChoice - Movie Recommendation App

A web application that recommends movies based on user preferences using AI-powered embeddings and semantic search. The app takes user input about their favorite movies, preferred era, and tone, then uses OpenAI embeddings and Supabase to find the most relevant movie recommendations.

## Project Structure

```
PopChoice/
├── docker-compose.yml          # Docker Compose configuration
├── Dockerfile                  # Docker image configuration
├── nodemon.json               # Nodemon development server config
├── package.json               # Project dependencies and scripts
├── server.js                  # Express server entry point
│
├── public/                    # Static assets (frontend)
│   ├── css/
│   │   ├── question.css       # Styles for question page
│   │   ├── result.css         # Styles for result page
│   │   └── styles.css         # Global styles
│   ├── images/                # Image assets
│   └── js/
│       └── script.js          # Frontend JavaScript
│
├── routes/                    # Express route handlers
│   ├── question.routes.js     # Question form routes
│   └── result.routes.js       # Result/recommendation routes
│
├── services/                  # Business logic and external APIs
│   ├── config.js              # Configuration for OpenAI and Supabase
│   └── processData.js         # Data processing and embedding logic
│
├── utils/                     # Utility functions and data
│   ├── content.js             # Movie data array
│   ├── movies.txt             # Movies text file for embeddings
│   └── tables.sql             # Database schema for Supabase
│
└── views/                     # EJS template files
    ├── index.ejs              # Home/landing page
    ├── question.ejs           # User preference form
    └── result.ejs             # Movie recommendations display
```

## File Utilities by Section

### Root Configuration Files

| File | Purpose |
|------|---------|
| `server.js` | Main Express server setup with middleware configuration, session management, and route definitions |
| `package.json` | Project metadata, dependencies, and npm scripts |
| `nodemon.json` | Development server auto-reload configuration |
| `Dockerfile` | Container configuration for deploying the application |
| `docker-compose.yml` | Multi-container orchestration for local development |

### Routes (API Endpoints)

| File | Purpose |
|------|---------|
| `routes/question.routes.js` | Handles GET request for the question form page and POST request to submit user preferences to the session |
| `routes/result.routes.js` | Handles GET request to display movie recommendations based on user query and session data |

### Services (Core Business Logic)

| File | Purpose |
|------|---------|
| `services/config.js` | Initializes and exports OpenAI and Supabase client configurations with environment variable validation |
| `services/processData.js` | Contains functions for creating embeddings, semantic search, and extracting movie recommendations from AI responses |

### Utils (Helper Functions & Data)

| File | Purpose |
|------|---------|
| `utils/content.js` | Exports an array of movie objects with metadata (title, release year, content description) |
| `utils/movies.txt` | Text file containing movie descriptions used to generate embeddings for semantic search |
| `utils/tables.sql` | SQL schema definition for the Supabase `movies` table to store embeddings |

### Views (Frontend Templates)

| File | Purpose |
|------|---------|
| `views/question.ejs` | Form template for collecting user preferences (favorite movie, era, tone) |
| `views/result.ejs` | Results template displaying recommended movies based on user input |
| `views/index.ejs` | Home/landing page template |

### Public Assets (Frontend)

| Directory/File | Purpose |
|--------|---------|
| `public/css/styles.css` | Global styling applied across all pages |
| `public/css/question.css` | Specific styles for the question/form page |
| `public/css/result.css` | Specific styles for the results/recommendations page |
| `public/images/` | Directory for image assets used in templates |
| `public/js/script.js` | Client-side JavaScript for interactive features |

## Key Features

- **User Preference Collection**: Collects user input about favorite movies, preferred era, and tone
- **AI-Powered Recommendations**: Uses OpenAI embeddings for semantic understanding of movie preferences
- **Supabase Integration**: Stores and retrieves movie embeddings from a Supabase database
- **Session Management**: Maintains user session data across page navigation
- **Dynamic Rendering**: Uses EJS templates for server-side rendering

## Technology Stack

- **Backend**: Express.js (Node.js)
- **Frontend**: EJS templates with vanilla JavaScript
- **Styling**: CSS
- **AI/ML**: OpenAI API (embeddings)
- **Database**: Supabase (PostgreSQL)
- **Text Processing**: LangChain Text Splitter
- **Development**: Nodemon
- **Containerization**: Docker & Docker Compose

## Dependencies

- `express` - Web framework
- `express-session` - Session management
- `ejs` - Template engine
- `openai` - OpenAI API client
- `@supabase/supabase-js` - Supabase client
- `@langchain/textsplitters` - Text chunking for embeddings
- `dotenv` - Environment variable management

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with hot-reload (nodemon)

## Environment Variables

Required environment variables (should be in `.env` file):
- `OPENAI_API_KEY` - OpenAI API key for embeddings
- `SUPABASE_API_KEY` - Supabase API key
- `SUPABASE_URL` - Supabase project URL
- `SESSION_SECRET` - Secret key for session encryption
- `PORT` - Server port (default: 3000)

## Future Enhancements

- **Create Dedicated Content Table in Supabase**: Implement a new table schema to store structured movie data from `content.js` with proper relationships and indexing. This will provide a more reliable and scalable schema for embeddings, allowing better data organization, improved query performance, and the ability to link embeddings directly to structured movie metadata rather than relying solely on text-based descriptions.

- **Include nginx as a Reverse Proxy**: Set up nginx as a reverse proxy to improve performance, security, and load balancing. This will allow for better request routing, caching of static assets, SSL/TLS termination, and improved handling of concurrent connections in production environments.


