FROM ghcr.io/muchobien/pocketbase:latest

COPY pb_hooks/ /pb_hooks/
COPY pb_migrations/ /pb_migrations/

EXPOSE 8080

ENV PORT=8080
CMD ["/bin/sh", "-c", "/usr/local/bin/pocketbase serve --http=0.0.0.0:${PORT} --dir=/pb_data --hooksDir=/pb_hooks --migrationsDir=/pb_migrations"]
