📊 DataMineX – Smart Learning Platform for Data Warehousing and Mining

DataMineX is an interactive educational web platform designed to help students understand core concepts of Data Warehousing (DWH), Data Mining, and Data Analytics in a practical and engaging way.

The platform integrates learning, practice, visualization, and gamification to simplify complex topics and improve conceptual understanding.

------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

🚀 Key Features

💻 1. SQL Query Playground  
A built-in interface that allows users to write and execute SQL queries directly in the browser.  
Supports: SELECT, WHERE, JOIN  
Helps students gain hands-on experience with database querying.

🧩 2. Star Schema Builder  
An interactive drag-and-drop tool for understanding database schema design.  
Users connect Fact tables with Dimension tables to understand Primary Key (PK) and Foreign Key (FK) relationships.

📈 3. Data Visualization Dashboard  
Users can create charts dynamically using Chart.js.  
Supports Bar charts, Line graphs, and Pie charts.  
Also validates incorrect visualization choices.

🛒 4. Apriori Algorithm Simulator  
Implements Market Basket Analysis using the Apriori algorithm.  
Users can set support and confidence values and generate association rules step-by-step.

🏆 5. Gamification System  
Users earn experience points (XP) by completing activities.  
Progress is tracked through levels such as Beginner, Intermediate, and Expert.

🌗 6. Theme Switching  
Supports both dark and light themes.  
User preferences are stored using local storage.

------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

🛠 Tech Stack

Frontend:
- HTML5  
- CSS3  
- JavaScript (ES Modules)  
- Chart.js  

Backend:
- Node.js  
- Express.js  
- JSON Web Tokens (JWT)  
- Bcrypt  

Database:
- PostgreSQL  
- In-memory fallback mode (if PostgreSQL is not available)

------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

🏃 How to Run the Project

📌 1. Prerequisites  
Make sure Node.js is installed on your system.

📌 2. Install Dependencies  
Run the following command in the project folder:

npm install

📌 3. Start the Server  

npm start

For development mode:

npm run dev

📌 4. Access the Application  
Open your browser and go to:

http://localhost:3000

------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

🗄 Database Configuration (Optional)

📌 Install PostgreSQL  
📌 Create a database named: dataminex  

📌 Create a .env file in the root directory and add:

PORT=3000  
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/dataminex  
NODE_ENV=development  

📌 Restart the server

------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

🎯 Project Objective

- Simplify complex data concepts  
- Provide hands-on learning experience  
- Combine theory with practical implementation  
- Support academic and placement preparation  

------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

📌 Conclusion

DataMineX is a comprehensive platform that enables students to learn, practice, and apply data analytics concepts effectively through interactive tools and real-time feedback.
