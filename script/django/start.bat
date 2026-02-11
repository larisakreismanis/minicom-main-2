@echo off
echo Starting Django minicom app...

REM Check if virtual environment exists
if not exist "django\venv" (
    echo Error: Virtual environment not found. Please run script\django\setup.bat first.
    pause
    exit /b 1
)

REM Activate virtual environment
CALL django\venv\Scripts\activate.bat

REM Start Django development server
echo Starting Django development server on port 3001...
python django\manage.py runserver 3001
