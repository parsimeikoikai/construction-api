# Constuction API – Bids & Milestones

A sample backend API connecting homeowners, contractors, and construction professionals to manage projects, bids, and milestones. 

This project is a Node.js + Express + Sequelize API connected to PostgreSQL.  
It manages **Bids** and their related **Milestones**, with functionality to return milestones ordered by bid `price`.

---

## Folder Structure

```
project-root/
├── src/
│   ├── config/
│   │   └── database.js        # Sequelize connection config
│   ├── middleware/
│   │   └── auth.js            # Auth Middleware
│   │   └── roles.js           # Roles Middleware
│   │   └── validate.js        # Validator Middleware
│   ├── models/
│   │   ├── Bid.js             # Bid model
│   │   ├── Milestone.js       # Milestone model
│   │   ├── Project.js         # Project model
│   │   ├── User.js            # User model
│   │   └── index.js           # Sequelize model initialization
│   ├── routes/
│   │   └── auth.js            # Auth API routes
│   │   └── bids.js            # Bids API routes
│   │   └── milestones.js      # Milestones API routes
│   │   └── projects.js        # Projects API routes
│   ├── app.js                 # Express app setup
├── .env                       # Environment variables
├── Dockerfile                 # Project Docker File
├── package.json
└── README.md

```

## Folder Structure

1. **Clone the repo**

   ```bash
   git clone <repo-url>
   cd project-root

   ```

2. **Install Dependancies**

```bash
    npm install
```

3. **Create a .env file**

```bash
  DB_HOST=localhost
  DB_PORT=5432
  DB_USER=postgres
  DB_PASS=yourpassword
  DB_NAME=myappdb
```

4. **Start the server**
```bash
  DB_HOST=localhost
  DB_PORT=5432
  DB_USER=postgres
  DB_PASS=yourpassword
  DB_NAME=myappdb
````

4. **ER Diagram**
```bash
User (id, name, email, role, password, timestamps)
    |
    | 1 : N
    |
Project (id, title, description, location, homeownerId, timestamps)
    |
    | 1 : N
    |
Bid (id, price, duration, contractorId, projectId, timestamps)

Project (id) 1 : N Milestone (id, title, description, completed, projectId, timestamps)
````
5. **Screenshots**

**Login**
![Description](./screenshots/login.png)
**Register**
![Description](./screenshots/register.png)
**Create Project**
![Description](./screenshots/createProjects.png)
**Get Project By ID**
![Description](./screenshots/getProjectByID.png)
**create Bid**
![Description](./screenshots/createBid.png)
**Create Milestone**
![Description](./screenshots/createMilestone.png)
**Get Milestone by ProjectID**
![Description](./screenshots/getMilestoneByProjectID.png)

