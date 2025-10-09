@echo off
echo Setting up AI Chat Backend...
echo.

echo Creating backend directory...
if not exist "backend" mkdir backend

echo Installing backend dependencies...
cd backend
npm install

echo.
echo Backend setup complete!
echo.
echo To start the backend server:
echo 1. Open a new terminal/command prompt
echo 2. Navigate to the backend directory: cd backend
echo 3. Start the server: npm start
echo.
echo The server will run on http://localhost:5000
echo.
pause
