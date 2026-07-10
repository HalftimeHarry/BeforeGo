FROM ghcr.io/muchobien/pocketbase:latest

COPY pb_hooks/ /pb_hooks/
COPY pb_migrations/ /pb_migrations/

EXPOSE 8080

ENTRYPOINT []
CMD ["/usr/local/bin/pocketbase", "serve", "--http=0.0.0.0:8080", "--dir=/pb_data", "--hooksDir=/pb_hooks", "--migrationsDir=/pb_migrations"]
