# Healthy Oil Branding And Order Management Website

This repository is the parent workspace for the Healthy Oil end-to-end web application. The goal is to build a branded healthy oil shopping website with user registration, login, oil product cards, quantity selection, cart, checkout, and customer order history.

The project should be built as separately deployable applications, similar to microservices, under this parent project:

- `healthy-oil-web`: Angular frontend website and customer experience.
- `healthy-oil-api`: Java Spring Boot REST API, authentication integration, business logic, and database access.
- `healthy-oil-infra`: Infrastructure as code for AWS deployment.

For local development, Docker Compose should run the API, database, and optional frontend dependencies together. For production, the frontend should be hosted on AWS behind CloudFront, the backend API should run on AWS ECS Fargate, and PostgreSQL should run on Amazon RDS.

## Development Prompt

Use this prompt when asking an AI coding assistant to build the project step by step:

```text
You are a senior full-stack software engineer helping me build the Healthy Oil Branding and Order Management Website from scratch.

Build the project as an end-to-end production-style application with separate frontend and backend repositories/folders under the parent HealthyOilUI workspace.

Project requirements:
- Frontend app: healthy-oil-web using Angular.
- Backend API app: healthy-oil-api using Java and Spring Boot.
- Infrastructure app: healthy-oil-infra.
- Frontend should show a professional healthy oil brand experience.
- Users must be able to register, log in, view oil product cards, choose quantities, add items to cart, checkout, and view their orders.
- Backend API must connect to a database containing oil products, health information, user profiles, carts, orders, and order items.
- Use Docker wherever needed to make local setup repeatable.
- Include database migrations and seed data for initial oils and health information.
- Prepare the app for AWS hosting.
- Keep the code clean, typed, tested, and easy for a new software engineer to learn from.

Preferred technology:
- Frontend: Angular, TypeScript, Angular Router, Angular Reactive Forms, Angular HttpClient, RxJS, Tailwind CSS or Angular Material.
- Backend: Java 21, Spring Boot, Spring Web, Spring Security, Spring Data JPA, Hibernate, PostgreSQL, Flyway or Liquibase, JWT/Cognito-compatible auth design.
- Local infrastructure: Docker Compose.
- Cloud: AWS S3, CloudFront, ECS Fargate, ECR, RDS PostgreSQL, Secrets Manager, CloudWatch, Route 53, ACM, and Terraform or AWS CDK.
- CI/CD: GitHub Actions.

Implementation style:
- Work in small milestones.
- Add tests for important backend services, API routes, and frontend flows.
- Keep README setup instructions updated.
- Add clear environment variable examples.
- Do not skip Docker, database schema, seed data, authentication, cart, checkout, orders page, or deployment preparation.

Start by creating the repository structure, then implement the Java Spring Boot backend API, then the Angular frontend, then local Docker Compose, then AWS deployment infrastructure.
```

## Product Scope

### Customer Features

- Brand homepage for Healthy Oil.
- User registration.
- User login and logout.
- Product catalog with oil cards.
- Product card content:
  - Oil name.
  - Image.
  - Short description.
  - Health benefits.
  - Nutrition or usage highlights.
  - Price.
  - Available stock.
  - Quantity selector.
  - Add to cart button.
- Cart page.
- Checkout page.
- Order confirmation page.
- Orders page showing current and previous orders.
- User profile page for saved customer details.

### Admin And Operations Features

These can be added after the customer MVP:

- Admin login.
- Add, edit, deactivate oil products.
- Manage stock quantity.
- View all customer orders.
- Update order status.
- Export orders.
- View customer details.

### MVP Checkout Scope

For the first version, checkout can be implemented as a mock or cash-on-delivery flow:

- User enters shipping address.
- User reviews cart.
- User confirms order.
- API creates an order with status `PENDING`.
- Payment provider integration can be added later with Stripe, Razorpay, or another provider.

## Recommended Tech Stack

### Frontend

- Angular.
- TypeScript.
- Angular Router.
- Angular Reactive Forms.
- Angular HttpClient for API calls.
- RxJS and Angular services/signals for state management.
- Tailwind CSS.
- Jasmine/Karma or Jest for unit/component tests.
- Playwright for end-to-end tests.

### Backend

- Java 21.
- Spring Boot.
- Spring Web for REST APIs.
- Spring Security for authentication and authorization.
- Spring Data JPA and Hibernate.
- PostgreSQL.
- Flyway or Liquibase for database migrations.
- JWT authentication for local MVP.
- AWS Cognito-ready auth boundary for production.
- JUnit 5, Mockito, and Testcontainers for unit and integration tests.
- springdoc-openapi for Swagger/OpenAPI documentation.

### Database

- PostgreSQL locally through Docker.
- Amazon RDS PostgreSQL in production.
- Flyway or Liquibase migrations for schema changes.
- Seed migration or Spring Boot data loader for initial oil products and health information.

### Infrastructure

- Docker and Docker Compose for local development.
- AWS ECR for API container image storage.
- AWS ECS Fargate for backend API hosting.
- AWS Application Load Balancer for routing to the API.
- AWS S3 and CloudFront for Angular static frontend hosting.
- AWS RDS PostgreSQL for production database.
- AWS Secrets Manager for secrets.
- AWS CloudWatch for logs and monitoring.
- AWS Route 53 for DNS.
- AWS ACM for TLS certificates.
- Terraform or AWS CDK for infrastructure as code.

## Repository Structure

```text
HealthyOilUI/
  README.md
  docker-compose.yml
  .gitignore
  .env.example

  healthy-oil-web/
    README.md
    package.json
    angular.json
    tsconfig.json
    src/
      app/
        core/
        shared/
        features/
          auth/
          oils/
          cart/
          checkout/
          orders/
          profile/
        app.routes.ts
      assets/
      styles.css
    tests/
    Dockerfile
    .env.example

  healthy-oil-api/
    README.md
    pom.xml
    src/
      main/
        java/
          com/
            healthyoil/
              api/
                HealthyOilApiApplication.java
                auth/
                users/
                oils/
                cart/
                checkout/
                orders/
                health/
                common/
        resources/
          application.yml
          db/
            migration/
      test/
        java/
          com/
            healthyoil/
              api/
    Dockerfile
    .env.example

  healthy-oil-infra/
    README.md
    environments/
      dev/
      prod/
    modules/
      network/
      database/
      api/
      frontend/
      observability/
```

## High-Level Architecture

```text
User Browser
  |
  | HTTPS
  v
CloudFront
  |
  | serves frontend assets
  v
S3 or Amplify Hosting

User Browser
  |
  | HTTPS API calls
  v
Application Load Balancer
  |
  v
ECS Fargate - healthy-oil-api
  |
  v
Amazon RDS PostgreSQL

ECS Fargate also reads secrets from AWS Secrets Manager and writes logs to CloudWatch.
```

## Core Data Model

### `users`

Stores registered customer profile data.

Fields:

- `id`
- `email`
- `passwordHash` for local MVP auth, or `cognitoSub` for AWS Cognito production auth.
- `firstName`
- `lastName`
- `phone`
- `role`
- `createdAt`
- `updatedAt`

### `oils`

Stores sellable oil products.

Fields:

- `id`
- `name`
- `slug`
- `description`
- `imageUrl`
- `price`
- `currency`
- `stockQuantity`
- `isActive`
- `createdAt`
- `updatedAt`

### `oil_health_infos`

Stores health and nutrition information for each oil.

Fields:

- `id`
- `oilId`
- `benefitTitle`
- `benefitDescription`
- `nutritionNotes`
- `usageNotes`
- `createdAt`
- `updatedAt`

### `carts`

Stores active cart per user.

Fields:

- `id`
- `userId`
- `status`
- `createdAt`
- `updatedAt`

### `cart_items`

Stores cart line items.

Fields:

- `id`
- `cartId`
- `oilId`
- `quantity`
- `unitPrice`
- `createdAt`
- `updatedAt`

### `orders`

Stores completed checkout orders.

Fields:

- `id`
- `userId`
- `orderNumber`
- `status`
- `subtotal`
- `tax`
- `shippingFee`
- `total`
- `shippingName`
- `shippingPhone`
- `shippingAddressLine1`
- `shippingAddressLine2`
- `shippingCity`
- `shippingState`
- `shippingPostalCode`
- `shippingCountry`
- `createdAt`
- `updatedAt`

### `order_items`

Stores products purchased in each order.

Fields:

- `id`
- `orderId`
- `oilId`
- `oilNameSnapshot`
- `quantity`
- `unitPrice`
- `lineTotal`
- `createdAt`

## Backend API Design

Base URL for local development:

```text
http://localhost:4000/api
```

### Auth APIs

- `POST /auth/register`
  - Creates a new user.
  - Request: email, password, first name, last name, phone.
  - Response: user profile and access token.

- `POST /auth/login`
  - Logs in a user.
  - Request: email and password.
  - Response: user profile and access token.

- `GET /auth/me`
  - Returns the current authenticated user.

### Oil Catalog APIs

- `GET /oils`
  - Returns active oils with health information.

- `GET /oils/:slug`
  - Returns one oil with complete details.

- `POST /oils`
  - Admin only. Creates an oil product.

- `PATCH /oils/:id`
  - Admin only. Updates oil product data.

### Cart APIs

- `GET /cart`
  - Returns the current user's active cart.

- `POST /cart/items`
  - Adds an oil to cart.
  - Request: oilId and quantity.

- `PATCH /cart/items/:id`
  - Updates cart item quantity.

- `DELETE /cart/items/:id`
  - Removes item from cart.

### Checkout APIs

- `POST /checkout`
  - Converts cart into order.
  - Request: shipping details and payment mode.
  - Response: created order.

### Orders APIs

- `GET /orders`
  - Returns current user's orders.

- `GET /orders/:id`
  - Returns one order for current user.

- `GET /admin/orders`
  - Admin only. Returns all orders.

- `PATCH /admin/orders/:id/status`
  - Admin only. Updates order status.

## Frontend Page Plan

### Public Pages

- `/`
  - Branded home/catalog experience.
  - Shows featured oils and product cards.

- `/login`
  - Login form.

- `/register`
  - Registration form.

- `/oils/:slug`
  - Product detail page with health information and add-to-cart.

### Authenticated Customer Pages

- `/cart`
  - Cart review.
  - Quantity update.
  - Remove item.
  - Order summary.

- `/checkout`
  - Shipping information.
  - Review order.
  - Confirm checkout.

- `/orders`
  - Customer order list.

- `/orders/:id`
  - Order details.

- `/profile`
  - Customer profile.

### Admin Pages For Later Phase

- `/admin/oils`
  - Manage oil products.

- `/admin/orders`
  - Manage customer orders.

## Local Development Plan

### Prerequisites

- Node.js LTS.
- Angular CLI.
- Java 21.
- Maven.
- Docker Desktop.
- Git.
- AWS CLI for deployment phase.
- Terraform CLI or AWS CDK CLI for infrastructure phase.

### Local Services

The root `docker-compose.yml` should eventually run:

- PostgreSQL database.
- Backend API.
- Optional frontend container.
- Optional database admin tool such as pgAdmin.

Example local ports:

- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:4000/api`
- PostgreSQL: `localhost:5432`

### Environment Variables

Root `.env.example`:

```text
POSTGRES_USER=healthy_oil
POSTGRES_PASSWORD=healthy_oil_password
POSTGRES_DB=healthy_oil_db
POSTGRES_PORT=5432

API_PORT=4000
SPRING_DATASOURCE_URL=jdbc:postgresql://postgres:5432/healthy_oil_db
SPRING_DATASOURCE_USERNAME=healthy_oil
SPRING_DATASOURCE_PASSWORD=healthy_oil_password
JWT_SECRET=replace_me_for_local_development
JWT_EXPIRES_IN=1d
CORS_ALLOWED_ORIGINS=http://localhost:4200

API_BASE_URL=http://localhost:4000/api
```

Backend `.env.example`:

```text
SERVER_PORT=4000
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/healthy_oil_db
SPRING_DATASOURCE_USERNAME=healthy_oil
SPRING_DATASOURCE_PASSWORD=healthy_oil_password
JWT_SECRET=replace_me_for_local_development
JWT_EXPIRES_IN=1d
CORS_ALLOWED_ORIGINS=http://localhost:4200
```

Frontend `.env.example`:

```text
API_BASE_URL=http://localhost:4000/api
```

## Implementation Plan

### Phase 1: Foundation

Goal: Create the project skeleton and make development repeatable.

Steps:

1. Create root Git repository.
2. Create `healthy-oil-api`.
3. Create `healthy-oil-web`.
4. Create `healthy-oil-infra`.
5. Add root `.gitignore`.
6. Add root `.env.example`.
7. Add Docker Compose file for local PostgreSQL.
8. Add basic README files in each app.
9. Add formatting and linting standards.
10. Add GitHub Actions workflow skeleton.

Deliverable:

- A developer can clone the repo, install dependencies, and start local services.

### Phase 2: Backend API Setup

Goal: Build the backend foundation.

Steps:

1. Initialize Spring Boot backend with Java 21.
2. Add Spring Web, Spring Security, Spring Data JPA, PostgreSQL driver, and validation dependencies.
3. Add PostgreSQL connection.
4. Create JPA entities and repositories.
5. Add first database migration.
6. Add database seed migration or data loader.
7. Add Swagger/OpenAPI docs.
8. Add health check route.
9. Add request DTO validation.
10. Add global error response structure.

Deliverable:

- API starts locally and connects to PostgreSQL.

### Phase 3: Database And Seed Data

Goal: Create the oil, health information, user, cart, and order schema.

Steps:

1. Create `User` entity.
2. Create `Oil` entity.
3. Create `OilHealthInfo` entity.
4. Create `Cart` entity.
5. Create `CartItem` entity.
6. Create `Order` entity.
7. Create `OrderItem` entity.
8. Add indexes for email, oil slug, user orders, and cart lookup.
9. Add seed oils:
   - Cold Pressed Coconut Oil.
   - Cold Pressed Groundnut Oil.
   - Cold Pressed Sesame Oil.
   - Extra Virgin Olive Oil.
   - Mustard Oil.
10. Add health information seed records.

Deliverable:

- Running the seed command fills the database with useful catalog data.

### Phase 4: Authentication

Goal: Allow customers to register, log in, and access protected APIs.

Steps:

1. Add password hashing with BCrypt.
2. Create registration API.
3. Create login API.
4. Create JWT access token generation.
5. Create Spring Security JWT filter.
6. Create current-user helper/service.
7. Create `GET /auth/me`.
8. Add backend validation for auth DTOs.
9. Add tests for register and login.
10. Document auth APIs in Swagger.

Deliverable:

- A user can register, log in, and call protected endpoints.

### Phase 5: Oil Catalog API

Goal: Serve oil product cards and health information.

Steps:

1. Create oils controller, service, repository, and DTOs.
2. Create `GET /oils`.
3. Create `GET /oils/:slug`.
4. Include health information in oil responses.
5. Add pagination or basic limit support.
6. Add admin create oil API.
7. Add admin update oil API.
8. Add validation for price, stock, and slug.
9. Add tests for catalog APIs.

Deliverable:

- Frontend can display oil cards from the database.

### Phase 6: Cart API

Goal: Let users build a cart before checkout.

Steps:

1. Create cart controller, service, repository, and DTOs.
2. Create active cart lookup per user.
3. Add item to cart.
4. Update item quantity.
5. Remove item from cart.
6. Recalculate subtotal.
7. Prevent adding inactive oils.
8. Prevent quantity greater than available stock.
9. Add tests for cart behavior.

Deliverable:

- Authenticated users can manage a cart through API calls.

### Phase 7: Checkout And Orders API

Goal: Convert a cart into an order.

Steps:

1. Create checkout controller, service, repository, and DTOs.
2. Validate shipping address.
3. Calculate subtotal, tax, shipping fee, and total.
4. Create order.
5. Create order items using product snapshots.
6. Reduce inventory stock.
7. Mark cart as checked out.
8. Create new active cart after checkout if needed.
9. Create customer orders API.
10. Create order detail API.
11. Add tests for checkout and order creation.

Deliverable:

- A user can complete checkout and see the order on the orders page.

### Phase 8: Frontend Setup

Goal: Create the customer-facing web app foundation.

Steps:

1. Initialize Angular with TypeScript.
2. Add Tailwind CSS.
3. Add app shell layout and Angular routes.
4. Add brand colors, typography, and spacing rules.
5. Add Angular API services using HttpClient.
6. Add RxJS-based data loading and caching helpers.
7. Add Reactive Forms setup.
8. Add auth token storage strategy.
9. Add Angular route guards.
10. Add basic test setup.

Deliverable:

- Frontend runs locally and can call the backend.

### Phase 9: Branding And Catalog UI

Goal: Build the first customer experience.

Steps:

1. Create navigation header.
2. Create brand home/catalog page.
3. Create oil card component.
4. Show oil image, name, description, health benefit summary, price, stock, and quantity selector.
5. Add product detail page.
6. Add loading state.
7. Add empty state.
8. Add error state.
9. Add responsive layout for mobile and desktop.
10. Add component tests for oil card.

Deliverable:

- Visitors can browse oils and understand brand value.

### Phase 10: Frontend Auth

Goal: Connect registration and login screens to the API.

Steps:

1. Build registration page.
2. Build login page.
3. Add validation messages.
4. Store access token after login.
5. Load current user.
6. Add logout.
7. Protect cart, checkout, orders, and profile pages.
8. Add logged-in navigation state.
9. Add tests for auth forms.

Deliverable:

- Customers can register, log in, and access protected pages.

### Phase 11: Cart UI

Goal: Allow customers to add oils to cart and update quantities.

Steps:

1. Add "Add to cart" action on oil cards.
2. Create cart state or cart query.
3. Create cart page.
4. Show cart items.
5. Add quantity update controls.
6. Add remove item button.
7. Show subtotal and estimated total.
8. Handle out-of-stock errors.
9. Add cart badge in navigation.
10. Add tests for cart interactions.

Deliverable:

- Customers can build and edit a cart.

### Phase 12: Checkout UI

Goal: Build the checkout flow.

Steps:

1. Create checkout page.
2. Add shipping address form.
3. Add order summary.
4. Add confirm order button.
5. Call checkout API.
6. Redirect to order confirmation.
7. Clear cart state after successful checkout.
8. Show validation and API errors.
9. Add tests for checkout flow.

Deliverable:

- Customers can place an order.

### Phase 13: Orders UI

Goal: Let customers view previous orders.

Steps:

1. Create orders list page.
2. Create order detail page.
3. Show order number, date, status, items, and total.
4. Show shipping details.
5. Add empty state for no orders.
6. Add tests for orders page.

Deliverable:

- Customers can view their order history.

### Phase 14: Admin Order Management

Goal: Add simple business operations support.

Steps:

1. Add admin role.
2. Add admin-only backend guards.
3. Create admin orders API.
4. Create update order status API.
5. Create admin orders page.
6. Add order status filters.
7. Add status update controls.
8. Add tests for admin authorization.

Deliverable:

- Admin users can view and update customer orders.

### Phase 15: Dockerization

Goal: Make the project portable across machines.

Steps:

1. Add backend Dockerfile.
2. Add frontend Dockerfile.
3. Add root Docker Compose for local database and API.
4. Add frontend service if useful for fully containerized development.
5. Add database volume.
6. Add health checks.
7. Add documented commands for startup, migration, seed, and shutdown.

Deliverable:

- A developer can run the system locally with Docker.

### Phase 16: Testing And Quality

Goal: Build confidence before deployment.

Steps:

1. Add backend unit tests.
2. Add backend integration tests.
3. Add frontend component tests.
4. Add Playwright end-to-end tests.
5. Add linting.
6. Add formatting.
7. Add type checking.
8. Add test scripts to CI.
9. Add API contract checks.

Deliverable:

- Pull requests are checked automatically before merge.

### Phase 17: CI/CD

Goal: Automate build and deployment.

Steps:

1. Create GitHub Actions workflow for backend tests.
2. Create GitHub Actions workflow for frontend tests.
3. Create backend Docker image build workflow.
4. Push backend image to ECR.
5. Create frontend build workflow.
6. Deploy frontend assets to S3 or Amplify.
7. Run database migrations safely.
8. Add environment-specific secrets.

Deliverable:

- Code can be tested and deployed repeatably.

### Phase 18: AWS Infrastructure

Goal: Host the website publicly on AWS.

Steps:

1. Create AWS account or choose existing account.
2. Create IAM deployment role.
3. Create VPC.
4. Create public and private subnets.
5. Create security groups.
6. Create RDS PostgreSQL.
7. Create ECR repository.
8. Create ECS cluster.
9. Create ECS task definition.
10. Create ECS service.
11. Create Application Load Balancer.
12. Create S3 bucket or Amplify app for frontend.
13. Create CloudFront distribution.
14. Create Route 53 hosted zone or DNS records.
15. Create ACM certificate.
16. Create CloudWatch log groups and alarms.
17. Store secrets in Secrets Manager.

Deliverable:

- Healthy Oil website is accessible through a public HTTPS URL.

### Phase 19: Production Readiness

Goal: Prepare the app for real users.

Steps:

1. Add structured logging.
2. Add request IDs.
3. Add rate limiting.
4. Add secure CORS configuration.
5. Add secure cookie or token strategy.
6. Add database backup policy.
7. Add monitoring alarms.
8. Add error tracking.
9. Add privacy policy and terms pages.
10. Add production seed/admin setup process.

Deliverable:

- The application is safer, observable, and easier to operate.

## JIRA Tracking Plan

Use the following structure in JIRA:

- Project: `HOB` for Healthy Oil Branding.
- Issue hierarchy: Initiative > Epic > Story > Sub-task.
- Suggested sprints: 2 weeks each.
- Priority levels: Highest, High, Medium, Low.
- Labels:
  - `frontend`
  - `backend`
  - `database`
  - `devops`
  - `aws`
  - `auth`
  - `cart`
  - `checkout`
  - `orders`
  - `testing`

## JIRA Epics And Stories

### Epic HOB-1: Project Foundation

Stories:

- HOB-1.1: Create parent repository structure.
- HOB-1.2: Create frontend app folder.
- HOB-1.3: Create backend API folder.
- HOB-1.4: Create infrastructure folder.
- HOB-1.5: Add root README and setup documentation.
- HOB-1.6: Add `.gitignore` and environment examples.
- HOB-1.7: Add Docker Compose database service.
- HOB-1.8: Add CI workflow skeleton.

Acceptance criteria:

- Repository structure matches the planned folder layout.
- A new engineer can understand the project from the README.
- Local database can be started with Docker.

### Epic HOB-2: Backend Foundation

Stories:

- HOB-2.1: Initialize Spring Boot API.
- HOB-2.2: Configure Java formatting, linting, and build standards.
- HOB-2.3: Configure Flyway or Liquibase migrations.
- HOB-2.4: Connect API to PostgreSQL.
- HOB-2.5: Add health check endpoint.
- HOB-2.6: Add Swagger/OpenAPI.
- HOB-2.7: Add global validation and error handling.

Acceptance criteria:

- API starts locally.
- API can connect to the database.
- Swagger docs are available.
- Health check returns success.

### Epic HOB-3: Database And Seed Data

Stories:

- HOB-3.1: Design relational database schema and JPA entities.
- HOB-3.2: Add user table.
- HOB-3.3: Add oil table.
- HOB-3.4: Add oil health information table.
- HOB-3.5: Add cart and cart item tables.
- HOB-3.6: Add order and order item tables.
- HOB-3.7: Add database migration.
- HOB-3.8: Add seed data for oils.
- HOB-3.9: Add seed data for health information.

Acceptance criteria:

- Migrations run successfully.
- Seed command creates initial product catalog.
- Database schema supports user registration, catalog, cart, checkout, and orders.

### Epic HOB-4: User Authentication

Stories:

- HOB-4.1: Add password hashing.
- HOB-4.2: Build register endpoint.
- HOB-4.3: Build login endpoint.
- HOB-4.4: Build current user endpoint.
- HOB-4.5: Add JWT auth guard.
- HOB-4.6: Add auth DTO validation.
- HOB-4.7: Add auth tests.

Acceptance criteria:

- New users can register.
- Existing users can log in.
- Protected routes reject unauthenticated requests.
- Auth tests pass.

### Epic HOB-5: Oil Catalog API

Stories:

- HOB-5.1: Build oils module.
- HOB-5.2: Build list oils endpoint.
- HOB-5.3: Build oil detail endpoint.
- HOB-5.4: Include health information in oil response.
- HOB-5.5: Add admin create oil endpoint.
- HOB-5.6: Add admin update oil endpoint.
- HOB-5.7: Add catalog API tests.

Acceptance criteria:

- Frontend can fetch all active oils.
- Product details include relevant health information.
- Admin-only APIs are protected.

### Epic HOB-6: Cart API

Stories:

- HOB-6.1: Build cart module.
- HOB-6.2: Build get cart endpoint.
- HOB-6.3: Build add cart item endpoint.
- HOB-6.4: Build update quantity endpoint.
- HOB-6.5: Build remove cart item endpoint.
- HOB-6.6: Add stock validation.
- HOB-6.7: Add cart tests.

Acceptance criteria:

- Authenticated users can add oils to cart.
- Cart total is calculated correctly.
- Invalid quantities are rejected.

### Epic HOB-7: Checkout And Orders API

Stories:

- HOB-7.1: Build checkout endpoint.
- HOB-7.2: Validate shipping details.
- HOB-7.3: Create order from cart.
- HOB-7.4: Create order items from cart items.
- HOB-7.5: Update inventory after checkout.
- HOB-7.6: Build customer orders list endpoint.
- HOB-7.7: Build customer order detail endpoint.
- HOB-7.8: Add checkout and orders tests.

Acceptance criteria:

- Checkout creates an order.
- Order total is correct.
- Customer can see their order history.
- Cart is no longer active after checkout.

### Epic HOB-8: Frontend Foundation

Stories:

- HOB-8.1: Initialize Angular frontend.
- HOB-8.2: Add Tailwind CSS.
- HOB-8.3: Create app layout.
- HOB-8.4: Create API client.
- HOB-8.5: Add query/data fetching setup.
- HOB-8.6: Add form validation setup.
- HOB-8.7: Add frontend test setup.

Acceptance criteria:

- Frontend runs locally.
- Frontend can call backend API.
- Styling system is ready.

### Epic HOB-9: Branding And Catalog UI

Stories:

- HOB-9.1: Design Healthy Oil visual direction.
- HOB-9.2: Build navigation header.
- HOB-9.3: Build catalog page.
- HOB-9.4: Build oil card component.
- HOB-9.5: Add quantity selector.
- HOB-9.6: Add add-to-cart button.
- HOB-9.7: Build oil detail page.
- HOB-9.8: Add responsive states.
- HOB-9.9: Add loading, empty, and error states.

Acceptance criteria:

- Oil products are displayed from API data.
- Quantity selector works.
- Layout works on mobile and desktop.

### Epic HOB-10: Frontend Authentication

Stories:

- HOB-10.1: Build register page.
- HOB-10.2: Build login page.
- HOB-10.3: Connect auth forms to backend.
- HOB-10.4: Store and load auth token.
- HOB-10.5: Add logout.
- HOB-10.6: Protect authenticated pages.
- HOB-10.7: Show logged-in navigation state.

Acceptance criteria:

- User can register from frontend.
- User can log in from frontend.
- Protected pages redirect unauthenticated users.

### Epic HOB-11: Cart UI

Stories:

- HOB-11.1: Connect add-to-cart action.
- HOB-11.2: Build cart page.
- HOB-11.3: Show cart item list.
- HOB-11.4: Add quantity update controls.
- HOB-11.5: Add remove item action.
- HOB-11.6: Show cart totals.
- HOB-11.7: Add cart badge in navigation.

Acceptance criteria:

- User can add oil to cart.
- User can update cart quantities.
- User can remove cart items.
- Cart total updates correctly.

### Epic HOB-12: Checkout UI

Stories:

- HOB-12.1: Build checkout page.
- HOB-12.2: Build shipping form.
- HOB-12.3: Show checkout order summary.
- HOB-12.4: Connect checkout API.
- HOB-12.5: Build order confirmation page.
- HOB-12.6: Add checkout validation and error states.

Acceptance criteria:

- User can complete checkout.
- User sees confirmation after order creation.
- Checkout errors are clear.

### Epic HOB-13: Orders UI

Stories:

- HOB-13.1: Build orders page.
- HOB-13.2: Build order detail page.
- HOB-13.3: Show order status.
- HOB-13.4: Show ordered items.
- HOB-13.5: Show shipping details.
- HOB-13.6: Add empty state.

Acceptance criteria:

- User can see past orders.
- User can open order details.

### Epic HOB-14: Admin Order Management

Stories:

- HOB-14.1: Add admin role support.
- HOB-14.2: Add admin route protection.
- HOB-14.3: Build admin order API.
- HOB-14.4: Build admin order status update API.
- HOB-14.5: Build admin orders page.
- HOB-14.6: Add order status filter.

Acceptance criteria:

- Only admins can access admin APIs.
- Admin can update order status.

### Epic HOB-15: Docker And Local Developer Experience

Stories:

- HOB-15.1: Add backend Dockerfile.
- HOB-15.2: Add frontend Dockerfile.
- HOB-15.3: Add Docker Compose API service.
- HOB-15.4: Add Docker Compose frontend service.
- HOB-15.5: Add Docker Compose database volume.
- HOB-15.6: Document Docker commands.

Acceptance criteria:

- Full local app can run with Docker Compose.
- README explains setup clearly.

### Epic HOB-16: Testing And Quality

Stories:

- HOB-16.1: Add backend unit tests.
- HOB-16.2: Add backend integration tests.
- HOB-16.3: Add frontend component tests.
- HOB-16.4: Add Playwright checkout flow test.
- HOB-16.5: Add lint checks.
- HOB-16.6: Add type checks.
- HOB-16.7: Add test reports in CI.

Acceptance criteria:

- CI runs tests before merge.
- Main user flow is covered by automated tests.

### Epic HOB-17: AWS Infrastructure

Stories:

- HOB-17.1: Create infrastructure project.
- HOB-17.2: Create network resources.
- HOB-17.3: Create RDS PostgreSQL.
- HOB-17.4: Create ECR repository.
- HOB-17.5: Create ECS Fargate service.
- HOB-17.6: Create Application Load Balancer.
- HOB-17.7: Create frontend S3 bucket or Amplify app.
- HOB-17.8: Create CloudFront distribution.
- HOB-17.9: Create Route 53 DNS records.
- HOB-17.10: Create ACM certificate.
- HOB-17.11: Create Secrets Manager entries.
- HOB-17.12: Create CloudWatch logs and alarms.

Acceptance criteria:

- Infrastructure can be created from code.
- API and frontend are reachable in AWS.
- Secrets are not stored in source code.

### Epic HOB-18: CI/CD And Deployment

Stories:

- HOB-18.1: Build frontend in GitHub Actions.
- HOB-18.2: Build backend in GitHub Actions.
- HOB-18.3: Run tests in GitHub Actions.
- HOB-18.4: Build backend Docker image.
- HOB-18.5: Push backend image to ECR.
- HOB-18.6: Deploy API to ECS.
- HOB-18.7: Deploy frontend to S3 or Amplify.
- HOB-18.8: Run production database migrations.

Acceptance criteria:

- Deployment can be triggered from CI.
- Successful deployment updates the public website.

### Epic HOB-19: Production Readiness

Stories:

- HOB-19.1: Add production CORS configuration.
- HOB-19.2: Add rate limiting.
- HOB-19.3: Add structured API logging.
- HOB-19.4: Add request ID tracking.
- HOB-19.5: Add database backup policy.
- HOB-19.6: Add API alarms.
- HOB-19.7: Add frontend error monitoring.
- HOB-19.8: Add privacy policy page.
- HOB-19.9: Add terms page.

Acceptance criteria:

- Production app has basic security, logging, monitoring, and legal pages.

## Suggested Sprint Plan

### Sprint 1

- Project foundation.
- Backend setup.
- Database schema.
- Seed data.

### Sprint 2

- Auth APIs.
- Oil catalog APIs.
- Frontend setup.
- Branding and catalog page.

### Sprint 3

- Cart API.
- Cart UI.
- Checkout API.
- Checkout UI.

### Sprint 4

- Orders API.
- Orders UI.
- Admin order management.
- Testing improvements.

### Sprint 5

- Docker polish.
- CI/CD.
- AWS infrastructure.
- First cloud deployment.

### Sprint 6

- Production readiness.
- Monitoring.
- Security hardening.
- Final QA.

## Definition Of Done

Every story should meet these conditions before it is marked done:

- Code is implemented.
- Code is reviewed.
- Tests are added or the reason for no test is documented.
- Linting passes.
- Type checking passes.
- Feature works locally.
- README or related documentation is updated if setup or behavior changed.
- No secrets are committed.
- Acceptance criteria are met.

## Security Notes

- Never commit real passwords, JWT secrets, database URLs, AWS keys, or payment keys.
- Use `.env` files locally and `.env.example` for documentation.
- Use AWS Secrets Manager in production.
- Hash passwords with a strong hashing algorithm.
- Use HTTPS only in production.
- Restrict CORS to the production frontend domain.
- Validate all API inputs.
- Check authorization on every protected API.

## Future Enhancements

- Payment gateway integration.
- Coupons and discounts.
- Product reviews.
- Subscription orders.
- Admin dashboard analytics.
- Email order confirmation.
- SMS notifications.
- Inventory alerts.
- Delivery tracking.
- Multi-language support.
- Mobile app.

## First Implementation Checklist

Start with these immediate tasks:

1. Create `.gitignore`.
2. Create root `.env.example`.
3. Create `docker-compose.yml` with PostgreSQL.
4. Scaffold `healthy-oil-api`.
5. Add JPA entities and database migrations.
6. Seed oil product data.
7. Scaffold `healthy-oil-web`.
8. Build catalog page from API.
9. Add auth.
10. Add cart.
11. Add checkout.
12. Add orders.
13. Dockerize apps.
14. Add tests.
15. Add AWS infrastructure.
16. Deploy to AWS.
