@echo off

REM Start Eureka service
cd eureka
start cmd /k "mvn spring-boot:run"
cd ..

REM Start Address Service
cd address-service
start cmd /k "mvn spring-boot:run"
cd ..

REM Start Contact Service
cd contact-service
start cmd /k "mvn spring-boot:run"
cd ..

REM Start Person Service
cd person-service
start cmd /k "mvn spring-boot:run"
cd ..

REM Start Role Service
cd role-service
start cmd /k "mvn spring-boot:run"
cd ..

REM Start User Service
cd user-service
start cmd /k "mvn spring-boot:run"
cd ..

REM Start API Gateway
cd apiGateway
start cmd /k "mvn spring-boot:run"
cd ..

REM Start Web App
cd web-app
start cmd /k "mvn spring-boot:run"
cd ..

@echo All services started.