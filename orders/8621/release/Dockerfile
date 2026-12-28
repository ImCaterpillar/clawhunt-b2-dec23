FROM python:3.12.8-slim
WORKDIR /srv
COPY dist/ ./dist/
USER 65534:65534
EXPOSE 8080
CMD ["python", "-m", "http.server", "8080", "--directory", "dist"]
