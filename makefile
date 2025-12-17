.PHONY:  install db run-backend run-frontend run-all stop

install:
	cd Backend && npm install

db:
	docker compose up -d db

run-backend:
	cd Backend && npm run dev

run-frontend:
	npx http-server ./Frontend/public -p 8080 --cors

run-all:
	docker compose up --build

stop:
	docker compose down