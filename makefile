.PHONY: install db run-backend run-frontend run-all stop clean

install:
	cd Backend && npm install

db:
	docker compose up -d db

backend: install
	cd Backend && npm run dev

frontend:
	npx http-server ./Frontend/public -p 8080 --cors

dev: db backend frontend

run-docker:
	docker compose up --build

stop:
	docker compose down

clean:
	docker compose down -v
