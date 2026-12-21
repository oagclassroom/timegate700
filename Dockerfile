FROM python:3.13-slim
WORKDIR /app
COPY site/ /app/site/
COPY server.py /app/server.py
USER 65532:65532
EXPOSE 8080
ENTRYPOINT ["python3","-I","-B","-S","/app/server.py"]
