# 🐳 Spring Boot + Docker Multi-Stage Build

## Conteinerização de Aplicações Java para Ambientes de Produção

Este repositório demonstra o processo de empacotamento (dockerização) de uma aplicação Backend Spring Boot. O foco principal é a utilização do **Multi-Stage Build** para criar uma imagem final otimizada, leve e segura.

---

## 🚀 Conceitos e Habilidades Demonstradas

* **Linguagem & Framework:** Java, Spring Boot.
* **Conteinerização:** Docker e `Dockerfile`.
* **Otimização:** Uso de *Multi-Stage Build* (separando a fase de **Build** da fase de **Runtime**).
* **Build Tool:** Maven.

## 📄 O Dockerfile (Multi-Stage)

Este é o arquivo que define a construção da imagem, garantindo que apenas os arquivos essenciais de execução (.jar e JRE) estejam na imagem final.

```dockerfile
# FASE 1: BUILD
FROM maven:3.8.8-eclipse-temurin-21-AS-BUILD AS BUILD
# Copia o pom.xml e o código-fonte
COPY pom.xml .
COPY src /src
# Limpa e instala o JAR, pulando testes
RUN mvn clean install -DskipTests

# FASE 2: RUNTIME
# Usa uma imagem JRE (Java Runtime Environment) menor e mais leve
FROM eclipse-temurin:21-jre-alpine
# Define o diretório de trabalho
WORKDIR /app
# Copia o JAR do estágio de build para o estágio de runtime
COPY --from=BUILD /target/to_docker-0.0.1-SNAPSHOT.jar /to_docker.jar
# Expõe a porta que o Spring Boot usa
EXPOSE 8080
# Comando para rodar a aplicação JAR
CMD ["java", "-jar", "/to_docker.jar"]
