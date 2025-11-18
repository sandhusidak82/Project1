
# Project Setup Guide


## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (for running the server)
- **npm** (Node package manager)
- **PostgreSQL** (local database setup)
- **pgAdmin 4** (for managing your PostgreSQL database)
- **VS Code** (for code editing)
- **Live Server Extension** (for running HTML files locally)

## Step-by-Step Setup

### 1. Install Project Dependencies

In the terminal, navigate to the project directory and run:

```bash
npm install
```

This will install all the necessary dependencies listed in the `package.json` file.

### 2. Set Up PostgreSQL Database

1. **Install PostgreSQL**: Download and install [PostgreSQL], and [pgAdmin4] for database management.
   
2. **Create a Database**: Once PostgreSQL and pgAdmin are set up, create a new database named `register`.

3. **Create Tables**: Use the following SQL commands to create the necessary tables in the `register` database.

```sql
-- Create Registrations Table
CREATE TABLE registrations (
    id SERIAL PRIMARY KEY,
    firstname VARCHAR(100),
    lastname VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(15),
    address TEXT,
    state VARCHAR(100),
    country VARCHAR(100),
    post VARCHAR(20),
    area VARCHAR(20)
);

-- Create Donations Table
CREATE TABLE donations (
    id SERIAL PRIMARY KEY,
    donor_name VARCHAR(255),
    email VARCHAR(255),
    donation_amount INTEGER,
    message TEXT,
    donation_type VARCHAR(50),
    receipt VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Update Database Credentials

In your `Database.js` file, update the following credentials to match your local PostgreSQL setup:

```javascript
// PostgreSQL client setup
const con = new Client({
    host: "localhost",
    user: "postgres",          // Your PostgreSQL username
    port: 5432,                // Default PostgreSQL port
    password: 'yourpswd',      // Your PostgreSQL password
    database: "register"       // Database name you created
});
```

### 4. Run the Backend

To run the backend and initialize the database connection, run the following command in the terminal:

```bash
node Database.js
```

This will establish the connection to your PostgreSQL database and allow the backend to process requests.

### 5. Open the Frontend

You can start with either the **Login Page** or the **Home Page**:

- **Login Page**: Open `home1.html` if you want to begin with the login process.
- **Home Page**: Alternatively, open `index.html` to directly begin with the donation form.

To run the frontend locally, you can use the **Live Server Extension** in VS Code.

- Right-click on the `index.html` or `home1.html` file in VS Code and click **"Open with Live Server"**.


## Final Setup

You should now have the backend and frontend running. Here is a quick overview of the system:

- **Database**: Stores registration and donation details.
- **Backend**: Handles form submissions and data insertion into the database.
- **Frontend**: Provides forms for user input and displays a confirmation page after submission.
