@echo off
echo ==========================================
echo      Initializing Portfolio Project
echo ==========================================

echo [1/5] Creating Vite Project...
call npm create vite@latest portfolio -- --template react
if %ERRORLEVEL% NEQ 0 (
    echo Error creating project.
    pause
    exit /b %ERRORLEVEL%
)

cd portfolio

echo [2/5] Installing Dependencies (this may take a few minutes)...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo Error installing core dependencies.
    pause
    exit /b %ERRORLEVEL%
)

echo [3/5] Installing Additional Libraries (Tailwind, Framer Motion, Three.js)...
call npm install tailwindcss postcss autoprefixer framer-motion three @react-three/fiber @react-three/drei react-icons
if %ERRORLEVEL% NEQ 0 (
    echo Error installing additional dependencies.
    pause
    exit /b %ERRORLEVEL%
)

echo [4/5] Initializing Tailwind CSS...
call npx tailwindcss init -p
if %ERRORLEVEL% NEQ 0 (
    echo Error initializing Tailwind.
    pause
    exit /b %ERRORLEVEL%
)

echo ==========================================
echo        Setup Complete!
echo ==========================================
echo You can now return to the AI assistant.
pause
