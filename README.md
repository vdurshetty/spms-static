# Sri Property Management Services - Static Website

Static public website for Sri Property Management Services.

## Updates included

- Added the generated Sri Property Management Services logo at `public/logo.png`.
- Header and footer now use the logo.
- Added separate static pages:
  - `/services`
  - `/owners`
  - `/tenants`
  - `/contact`

## Local setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
```

Because `next.config.ts` uses `output: 'export'`, the static website is generated in the `out/` folder.

## Render Static Site settings

```text
Build Command: npm install && npm run build
Publish Directory: out
```

## Environment variables

```env
NEXT_PUBLIC_APP_BASE_URL=https://www.venu-sri.com
NEXT_PUBLIC_APP_LOGIN_URL=https://www.venu-sri.com/auth/login
NEXT_PUBLIC_SEARCH_PROPERTIES_URL=https://www.venu-sri.com/search
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_CONTACT_EMAIL=info@sripropertymanagement.com
NEXT_PUBLIC_CONTACT_PHONE=+91 90000 00000
```


## Docker build and run

Build the static site Docker image:

```bash
docker build -t sri-property-management-static .
```

Run the container locally:

```bash
docker run --rm -p 3000:80 sri-property-management-static
```

Open:

```text
http://localhost:3000
```

Or use Docker Compose:

```bash
docker compose up --build
```

The Docker image builds the Next.js static export and serves the generated `out` directory using Nginx.

## Production notes

For Render, you can still deploy this as a Static Site using:

```text
Build Command: npm ci && npm run build
Publish Directory: out
```

For Docker-based hosting, deploy the included `Dockerfile` and expose port `80`.


### Docker network not found

```bash
docker network create my-hub-network
```

# docker build -t mph-ui-app-cloud .
docker build -t mph-ui-app .
docker run -p <host_port>:<container_port> <image_name>
docker run -p 10000:10000 mph-ui-app
docker image rm mph-ui-app 
docker-compose up -d
docker-compose down 
docker-compose stop | start 

# Upload docker image to docker hub 
1. Login to docker hub (Loging from dock)
2. Change the name fo the image,  as per the compatability or syntaxt 
3. docker tag image_name:version username/imagename 
4. docker push imagename 

example:
 $ docker login 
 $ docker image rm spms-site-cloud
 $ docker image rm vdurshetty/spms-site-cloud:v1.0
 $ docker build -t spms-site-cloud .
   (build with arguments)
 $ docker build --build-arg NEXT_PUBLIC_API_URL=https://mph-api-app-cloud-v1-0.onrender.com --build-arg NEXT_PUBLIC_GOOGLE_CLIENT_ID=139961609833-5itukd9du7dqc82e9il7bn85kpci5gql.apps.googleusercontent.com --build-arg NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyAIgNu7qtCbqEtBBSrCB25PlDM4DeN9Ty8 -t mph-ui-app-cloud . 



 $ docker run -d --name spms-site -p 3000:3000 spms-site-cloud
 $ docker tag <image_name> <username>/<image_name>:<version_number>
   docker tag spms-site-cloud vdurshetty/spms-site-cloud:v1.0
 $ docker push <username>/<image_name>:<version_number>
   docker push vdurshetty/spms-site-cloud:v1.0 

docker image rm vdurshetty/spms-site-cloud:v1.0 
docker image rm spms-site-cloud 


docker exec -it mph-ui-app sh
docker container stop mph-ui-app
docker container rm mph-ui-app
docker logs -f mph-ui-app


