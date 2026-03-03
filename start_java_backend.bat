@echo off
title Polytechnic CMS Java Backend
echo Starting Spring Boot Backend...
echo.
cd backend-java
if not exist "mvnw" (
    echo [ERROR] Maven Wrapper (mvnw) not found.
    echo Please ensure you have Maven installed and run 'mvn wrapper:wrapper' to generate it,
    echo or run 'mvn spring-boot:run' directly.
    pause
    exit /b
)
.\mvnw spring-boot:run
pause
