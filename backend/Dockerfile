# syntax=docker/dockerfile:1
FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app

COPY pom.xml .
RUN mvn -q -DskipTests dependency:go-offline

COPY src ./src
RUN mvn -q -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app

ENV PORTFOLIO_CONTENT_PATH=/app/content/portfolio.json \
    PORTFOLIO_CV_PATH=/app/content/cv.pdf \
    FRONTEND_ORIGIN=http://localhost:8081

COPY --from=build /app/target/*.jar /app/app.jar
COPY content /app/content

EXPOSE 8080
ENTRYPOINT ["java","-jar","/app/app.jar"]
