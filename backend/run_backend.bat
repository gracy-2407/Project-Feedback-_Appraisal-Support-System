@echo off
set "JAVA_HOME=C:\Program Files\Java\jdk-17.0.1"
set "PATH=%JAVA_HOME%\bin;%PATH%"

echo Using JAVA_HOME: %JAVA_HOME%
java -version

echo.
echo Starting Spring Boot...
call mvnw.cmd spring-boot:run
pause
