# Ad-Challenge-BE

Backend infrastrucure built with NestJS, composed of an Auth microservice and a Gateway microservice.

## Project setup (Docker)

- From the root of the project, simply run:

```bash
docker-compose up --build -d
```

## Project setup (local)

- Have a MongoDB instance running on you machine, the easiest way is to use docker:

```bash
docker run --name my-mongo \
  -p 27017:27017 \
  -v mongodb_data:/data/db \
  -d mongo:latest
```

- Install dependencies and build the commons library:

```bash
pnpm install
pnpm build:commons
```

- Run Auth microservice with:

```bash
$ pnpm start:auth
```

- Run Gateway microservice with:

```bash
$ pnpm start:gateway
```

The Gateway is now reachable at `localhost:3001/` with a swagger documentation found at `localhost:3001/swagger`. You can customize the `.env` file to use different ports.
