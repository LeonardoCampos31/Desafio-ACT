#!/bin/bash

# Start Backend
echo "Starting Backend..."
cd backend
dotnet run --urls=http://localhost:5122 &
BACKEND_PID=$!
cd ..

# Start Frontend
echo "Starting Frontend..."
cd frontend
npm start -- --port 4200 &
FRONTEND_PID=$!
cd ..

echo "Both projects started."
echo "Backend: http://localhost:5122"
echo "Frontend: http://localhost:4200"
echo "Press Ctrl+C to stop both."

# Wait for both processes
trap "kill $BACKEND_PID $FRONTEND_PID" EXIT
wait
