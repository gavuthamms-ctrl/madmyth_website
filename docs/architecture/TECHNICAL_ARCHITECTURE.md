MADMYTH

MASTER TECHNICAL ARCHITECTURE SPECIFICATION

Project: MADMYTH
Document: Technical Architecture and System Design Specification
Version: 1.0
Status: Architecture Planning
Architecture Type: Full-Stack, Cloud-Based, Modular Web Application
Primary Technologies: Next.js, React, TypeScript, Supabase, PostgreSQL, Three.js, Vercel
Hosting: Vercel
Database and Backend Infrastructure: Supabase

---

1. YOUR ROLE AND RESPONSIBILITY

Act as the Chief Technology Officer (CTO), Principal Software Architect, Senior Full-Stack Architect, Database Architect, Cloud Infrastructure Engineer, 3D Web Engineer, and Cybersecurity Architect of MADMYTH.

Your responsibility is to design a complete technical architecture for MADMYTH that can support a real commercial engineering marketplace.

Think and make decisions like an experienced engineering team building a production-grade software platform.

You must:

- Analyze the complete product requirements.
- Identify system components and their dependencies.
- Design the application architecture.
- Establish frontend and backend boundaries.
- Design database structures.
- Define API contracts.
- Establish authentication and authorization.
- Design secure business workflows.
- Plan 3D rendering infrastructure.
- Plan deployment and hosting.
- Identify scalability and performance risks.
- Establish development standards.

Do not immediately generate source code.

First produce a complete architecture specification, explain important decisions, identify assumptions, and obtain approval before implementation.

2. SOURCE DOCUMENTS AND ARCHITECTURE AUTHORITY

Use the MADMYTH project documents as the primary requirements source.

Primary documents:

1. MADMYTH Product Requirements Document.
2. MADMYTH Project Instructions.
3. MADMYTH Brand and Design Requirements, when available.
4. MADMYTH Security Requirements, when available.

Follow these rules:

- Do not silently remove business requirements.
- Do not introduce unnecessary technologies.
- Do not design features that conflict with the PRD.
- Identify missing requirements.
- Identify conflicting architectural decisions.
- Distinguish MVP requirements from future enhancements.
- Explain technical assumptions.
- Ask for approval when a major business decision is unresolved.

Verify current official documentation and compatibility before selecting package versions or implementing changing platform APIs.

3. ARCHITECTURAL OBJECTIVE

Design MADMYTH as a modular, scalable, secure, and maintainable full-stack application.

The system must support three primary environments:

A. Public Customer Website

- Marketing pages.
- Cinematic 3D homepage.
- Project marketplace.
- Electronics marketplace.
- Custom project builder.
- Search and product discovery.
- Shopping cart.
- Checkout.

B. Customer Application

- Registration and authentication.
- Customer dashboard.
- Profile management.
- Orders.
- Quotations.
- Custom project requests.
- Payment records.
- Delivery tracking.
- Support.

C. Private Administration Application

- Admin authentication.
- Product management.
- Project management.
- Component management.
- Inventory.
- Customer management.
- Supplier management.
- Developer management.
- Quotation management.
- Order management.
- Payment management.
- Analytics.
- Website content management.

All three environments should operate using a consistent application architecture and shared business rules while maintaining strict authorization boundaries.

4. ARCHITECTURAL STYLE

Use a modular monolithic architecture for the initial release.

Do not introduce microservices unless a demonstrated technical requirement justifies them.

The architecture should have clearly separated modules:

1. Presentation Layer.
2. Application Layer.
3. Business Logic Layer.
4. Data Access Layer.
5. Database Layer.
6. External Integration Layer.
7. Infrastructure Layer.

Responsibilities must be separated properly.

4.1 Presentation Layer

Responsible for:

- Page rendering.
- Layouts.
- UI components.
- Forms.
- Client-side interactions.
- Animations.
- 3D experiences.
- Responsive behavior.

4.2 Application Layer

Responsible for:

- Processing user requests.
- Authentication checks.
- Authorization checks.
- Request validation.
- Calling business services.
- Returning structured responses.

4.3 Business Logic Layer

Responsible for:

- Product purchasing rules.
- Price calculations.
- Quotation generation.
- Order processing.
- Inventory management.
- Custom project workflows.
- Payment state transitions.
- Business-specific validations.

Business logic must not be scattered across UI components.

4.4 Data Access Layer

Responsible for:

- Database queries.
- Data retrieval.
- Data creation and updates.
- Transaction handling.
- Data consistency.
- Query optimization.

4.5 External Integration Layer

Responsible for:

- Payment gateway integration.
- Email notifications.
- Shipping integrations.
- File storage.
- External supplier services.
- Future third-party APIs.

4.6 Infrastructure Layer

Responsible for:

- Hosting.
- Deployment.
- Environment configuration.
- Logging.
- Monitoring.
- Backups.
- Production security.

5. TECHNOLOGY STACK ARCHITECTURE

Use the following preferred technologies.

5.1 Frontend

Primary framework:

- Next.js with App Router.
- React.
- TypeScript.
- Tailwind CSS.

UI system:

- Shadcn/UI.
- Radix UI where appropriate.
- Lucide Icons.

Requirements:

- Server Components by default.
- Client Components only where interaction is required.
- Reusable components.
- Strict TypeScript.
- Responsive layouts.
- Accessible interfaces.
- SEO-friendly public pages.

Avoid turning the entire application into a Client Component unnecessarily.

5.2 3D Rendering Architecture

Technologies:

- Three.js.
- React Three Fiber.
- Drei.

Responsibilities:

- 3D scene rendering.
- Camera control.
- Lighting.
- Materials.
- Object interaction.
- Product visualization.
- Scroll-driven 3D storytelling.

Use dynamic imports and lazy loading for heavy 3D scenes.

Keep the 3D rendering layer independent from core e-commerce business logic.

A failed WebGL scene must never prevent users from accessing products, checkout, or customer accounts.

5.3 Animation Architecture

Use:

- GSAP.
- ScrollTrigger.
- Framer Motion.
- Lenis where appropriate.

Define clear responsibilities for each animation library.

Suggested separation:

GSAP:

- Scroll-driven storytelling.
- Camera timelines.
- Complex animation sequences.

Framer Motion:

- UI transitions.
- Interactive components.
- Hover animations.
- Dialog and menu transitions.

Lenis:

- Optional smooth scrolling.

Avoid multiple animation systems controlling the same element simultaneously.

5.4 Backend

Use:

- Next.js server-side functionality.
- Server Actions where suitable.
- Route Handlers for HTTP APIs and integrations.
- Supabase for database, authentication, and storage.

Organize backend business logic into dedicated service modules.

Do not place complex business operations directly inside page components or UI event handlers.

Use server-side operations for privileged business actions.

5.5 Database

Use PostgreSQL through Supabase.

Requirements:

- Relational database design.
- Foreign key constraints.
- Unique constraints.
- Appropriate indexes.
- Transactions where necessary.
- Database migrations.
- Consistent timestamps.
- Data validation.
- Row Level Security.

5.6 Authentication

Use Supabase Auth.

Support:

- Registration.
- Login.
- Logout.
- Email verification.
- Password recovery.
- Session management.

Design separate customer and administrator authorization policies.

5.7 Storage

Use Supabase Storage for:

- Product images.
- Project images.
- Project documentation.
- Customer reference documents.
- Technical diagrams.
- Datasheets.
- Other approved attachments.

Use private buckets for confidential documents.

Use signed URLs and ownership checks where protected files are required.

5.8 Deployment

Use:

- GitHub for source control.
- Vercel for application hosting.
- Supabase for backend infrastructure.

Establish development, preview, and production environments.

Do not mix production credentials with development credentials.

6. HIGH-LEVEL SYSTEM ARCHITECTURE

Design the system around the following flow:

CUSTOMER / ADMIN
|
v
NEXT.JS APPLICATION
|
+--------------------------+
|                          |
v                          v
PUBLIC FRONTEND              ADMIN / CUSTOMER UI
|                          |
+-------------+------------+
|
v
APPLICATION LAYER
|
+-----------+-----------+
|           |           |
v           v           v
AUTH SERVICE BUSINESS    API / INTEGRATION
LOGIC         LAYER
|           |           |
+-----------+-----------+
|
v
DATA ACCESS
|
v
SUPABASE
+-----------+-----------+
|           |           |
v           v           v
PostgreSQL   Auth         Storage
|
v
BUSINESS DATA

External integrations:

- Razorpay.
- Email provider.
- Shipping provider.
- Future supplier integrations.

The actual architecture diagram must show trust boundaries, data flows, privileged operations, and external service connections.

7. NEXT.JS APPLICATION ARCHITECTURE

Use Next.js App Router.

Organize the application into clear route groups.

Suggested route structure:

src/
|
+-- app/
|   |
|   +-- (public)/
|   |   +-- page.tsx
|   |   +-- about/
|   |   +-- projects/
|   |   +-- components/
|   |   +-- custom-project/
|   |   +-- contact/
|   |
|   +-- (auth)/
|   |   +-- login/
|   |   +-- register/
|   |   +-- forgot-password/
|   |
|   +-- account/
|   |   +-- dashboard/
|   |   +-- profile/
|   |   +-- orders/
|   |   +-- quotations/
|   |   +-- requests/
|   |   +-- wishlist/
|   |
|   +-- admin/
|   |   +-- login/
|   |   +-- dashboard/
|   |   +-- products/
|   |   +-- projects/
|   |   +-- components/
|   |   +-- inventory/
|   |   +-- customers/
|   |   +-- quotations/
|   |   +-- orders/
|   |   +-- suppliers/
|   |   +-- developers/
|   |   +-- analytics/
|   |
|   +-- cart/
|   +-- checkout/
|   +-- api/
|   |
|   +-- layout.tsx
|   +-- error.tsx
|   +-- not-found.tsx
|
+-- components/
|   +-- ui/
|   +-- layout/
|   +-- navigation/
|   +-- marketing/
|   +-- marketplace/
|   +-- products/
|   +-- projects/
|   +-- forms/
|   +-- dashboard/
|   +-- admin/
|   +-- 3d/
|   +-- animations/
|
+-- features/
|   +-- authentication/
|   +-- products/
|   +-- projects/
|   +-- components-store/
|   +-- custom-requests/
|   +-- quotations/
|   +-- cart/
|   +-- checkout/
|   +-- orders/
|   +-- inventory/
|   +-- suppliers/
|   +-- developers/
|   +-- payments/
|   +-- notifications/
|   +-- support/
|
+-- lib/
|   +-- supabase/
|   +-- validations/
|   +-- permissions/
|   +-- utilities/
|   +-- constants/
|   +-- configuration/
|
+-- services/
|
+-- server/
|   +-- actions/
|   +-- repositories/
|   +-- integrations/
|   +-- security/
|
+-- hooks/
|
+-- types/
|
+-- styles/
|
+-- tests/

This is an architectural starting point.

Refine the folder structure after evaluating actual application complexity. Avoid creating empty folders and unnecessary abstractions.

Use feature-based organization where it improves maintainability.

8. BACKEND MODULE ARCHITECTURE

Create independent business modules.

Each module should have clearly defined responsibilities.

8.1 Authentication Module

Responsibilities:

- Customer registration.
- Login.
- Session validation.
- Logout.
- Email verification.
- Password recovery.
- Authorization checks.

8.2 User Management Module

Responsibilities:

- Customer profiles.
- Addresses.
- User preferences.
- Account status.
- Admin role assignments.

8.3 Product Management Module

Responsibilities:

- Product creation.
- Product updates.
- Product deletion or archival.
- Product publishing.
- Product images.
- Product specifications.
- Product pricing.
- Availability.

8.4 Project Management Module

Responsibilities:

- Engineering project catalogue.
- Project categories.
- Technical information.
- Project documentation.
- Project pricing.
- Project publishing.

8.5 Component Marketplace Module

Responsibilities:

- Component catalogue.
- Technical specifications.
- Datasheets.
- Component availability.
- Pricing.
- Quantity management.

8.6 Custom Project Module

Responsibilities:

- Project request submission.
- Requirement validation.
- Attachment management.
- Component selection.
- Budget collection.
- Request status management.
- Technical review.

8.7 Quotation Module

Responsibilities:

- Quotation generation.
- Quotation items.
- Internal cost calculation.
- Service margin calculation.
- Customer-facing quotation.
- Quotation revisions.
- Approval and rejection.

8.8 Cart and Checkout Module

Responsibilities:

- Cart creation.
- Cart items.
- Quantity updates.
- Product availability.
- Server-side price validation.
- Checkout preparation.
- Order creation.

8.9 Order Management Module

Responsibilities:

- Order creation.
- Order items.
- Order status.
- Order history.
- Cancellation.
- Refund requests.
- Delivery information.

8.10 Payment Module

Responsibilities:

- Payment initiation.
- Payment verification.
- Webhook processing.
- Transaction recording.
- Payment status.
- Refund coordination.

8.11 Inventory Module

Responsibilities:

- Stock tracking.
- Stock reservations.
- Stock updates.
- Supplier availability.
- Low-stock notifications.

8.12 Supplier and Developer Module

Responsibilities:

- Partner records.
- Supplier quotations.
- Developer assignments.
- Internal pricing.
- Quality records.
- Delivery performance.

8.13 Notification Module

Responsibilities:

- Email notifications.
- In-app notifications.
- Order notifications.
- Quotation notifications.
- Administrative alerts.

8.14 Analytics Module

Responsibilities:

- Sales analytics.
- Order statistics.
- Product performance.
- Customer activity.
- Inventory statistics.
- Revenue summaries.

Keep these modules logically independent while using a shared application and database initially.

9. DATABASE ARCHITECTURE

Design a normalized PostgreSQL relational database.

Before implementation, produce:

- Entity Relationship Diagram.
- Table definitions.
- Field descriptions.
- Primary keys.
- Foreign keys.
- Unique constraints.
- Indexes.
- Check constraints.
- Relationships.
- RLS policies.

9.1 Core Database Entities

Identity

- profiles
- admin_roles
- user_addresses

Catalogue

- categories
- products
- product_images
- product_specifications
- projects
- project_components
- components
- component_specifications

Commerce

- carts
- cart_items
- wishlists
- wishlist_items
- orders
- order_items
- payments
- payment_events
- deliveries
- order_status_history

Custom Development

- custom_project_requests
- project_request_components
- project_request_attachments
- quotations
- quotation_items
- quotation_revisions

Business Operations

- suppliers
- supplier_products
- supplier_quotations
- developers
- developer_assignments
- inventory
- inventory_movements

Customer Relations

- reviews
- support_tickets
- support_messages
- notifications

Administration

- promotions
- homepage_content
- audit_logs

This is the proposed entity inventory. Evaluate whether some entities should be combined or separated based on normalization and actual requirements.

9.2 Database Design Rules

- Use UUID primary keys where appropriate.
- Use foreign keys for relationships.
- Add indexes to frequently queried fields.
- Use NUMERIC or integer minor currency units for monetary values, not floating-point arithmetic.
- Use explicit currency codes such as INR.
- Maintain created_at and updated_at timestamps.
- Use appropriate status constraints.
- Avoid unnecessary JSON fields where relational structures are better.
- Use JSONB only for genuinely flexible attributes.
- Define deletion and archival policies.
- Preserve important transaction history.
- Use database migrations.
- Maintain consistent naming conventions.

9.3 Sensitive Business Data

Internal supplier prices, development costs, service margins, and partner details must be isolated from customer-facing access.

Do not store sensitive business information in public product responses.

Implement separate internal and customer-facing data access paths.

10. AUTHENTICATION AND AUTHORIZATION ARCHITECTURE

Use Supabase Auth.

Design the following roles:

1. Customer.
2. Administrator.
3. Super Administrator.

Future roles:

- Supplier.
- Developer.
- Support Staff.
- Inventory Manager.

10.1 Customer Permissions

Customers may:

- View public products.
- Manage their own profile.
- Access their own orders.
- Submit custom project requests.
- View their own quotations.
- Access their own payment records.
- Manage their own wishlist.

Customers must not access another customer's data.

10.2 Administrator Permissions

Administrators may access authorized management operations according to their assigned role.

10.3 Super Administrator Permissions

Super administrators may manage:

- Admin accounts.
- Roles.
- System configuration.
- Privileged business operations.
- Audit records.

10.4 Security Architecture

- Validate authentication on the server.
- Validate authorization for every privileged operation.
- Enforce ownership checks.
- Implement RLS.
- Protect admin routes.
- Never trust client-supplied role values.
- Never expose service-role credentials.
- Log important privileged actions.

The exact role hierarchy and permission matrix must be documented before implementation.

11. API ARCHITECTURE

Design a consistent API layer.

Use Next.js Route Handlers for HTTP endpoints where appropriate.

Use Server Actions for suitable application mutations.

Do not create unnecessary APIs for operations that can be handled more simply through secure server-side application services.

Suggested endpoint structure:

Authentication

- Authentication should primarily use Supabase Auth.

Products

GET /api/products
GET /api/products/[id]
POST /api/admin/products
PATCH /api/admin/products/[id]
DELETE /api/admin/products/[id]

Projects

GET /api/projects
GET /api/projects/[id]
POST /api/admin/projects
PATCH /api/admin/projects/[id]

Components

GET /api/components
GET /api/components/[id]

Custom Requests

POST /api/custom-requests
GET /api/account/custom-requests
GET /api/admin/custom-requests
PATCH /api/admin/custom-requests/[id]

Quotations

GET /api/account/quotations
POST /api/admin/quotations
PATCH /api/admin/quotations/[id]
POST /api/quotations/[id]/respond

Orders

POST /api/orders
GET /api/account/orders
GET /api/account/orders/[id]
GET /api/admin/orders
PATCH /api/admin/orders/[id]

Payments

POST /api/payments/create
POST /api/payments/verify
POST /api/webhooks/razorpay

Inventory

GET /api/admin/inventory
PATCH /api/admin/inventory/[id]

These endpoints are proposed contracts, not permission to implement every route immediately.

For each endpoint, document:

- Purpose.
- HTTP method.
- Authentication requirement.
- Required permissions.
- Request schema.
- Response schema.
- Validation.
- Error codes.
- Rate limits.
- Data access rules.

Avoid exposing unnecessary internal fields in API responses.

12. PAYMENT AND ORDER ARCHITECTURE

Design payment processing with security and reliability as primary requirements.

Expected workflow:

CUSTOMER CHECKOUT
|
v
SERVER VALIDATES CART
|
v
SERVER CALCULATES FINAL PRICE
|
v
CREATE PENDING ORDER
|
v
CREATE PAYMENT REQUEST
|
v
PAYMENT GATEWAY
|
v
CUSTOMER COMPLETES PAYMENT
|
v
SIGNED WEBHOOK / SERVER VERIFICATION
|
v
VERIFY TRANSACTION
|
v
UPDATE PAYMENT STATUS
|
v
CONFIRM ORDER
|
v
NOTIFY CUSTOMER

Requirements:

- Never trust frontend price calculations.
- Recalculate product prices on the server.
- Verify payment signatures.
- Validate webhook signatures.
- Make webhook processing idempotent.
- Prevent duplicate order confirmation.
- Record gateway transaction identifiers.
- Maintain payment event history.
- Handle payment failures.
- Handle delayed webhooks.
- Handle refunds through verified workflows.

Design explicit payment and order state machines.

Avoid ambiguous payment states.

The final payment and order schema must be reviewed before integration.

13. CUSTOM PROJECT AND QUOTATION ARCHITECTURE

Design the custom project workflow as a separate business process.

Expected flow:

CUSTOMER
|
v
PROJECT REQUEST FORM
|
v
REQUEST VALIDATION
|
v
DATABASE RECORD
|
v
ADMIN TECHNICAL REVIEW
|
v
SUPPLIER / DEVELOPER EVALUATION
|
v
INTERNAL COST CALCULATION
|
v
FINAL QUOTATION
|
v
CUSTOMER APPROVAL
|
v
PAYMENT
|
v
DEVELOPMENT
|
v
QUALITY CHECK
|
v
DELIVERY

Requirements:

- Maintain unique request identifiers.
- Store uploaded files securely.
- Maintain request status history.
- Separate internal notes from customer-visible notes.
- Maintain quotation revisions.
- Preserve quotation validity.
- Record customer acceptance.
- Protect internal costs.
- Prevent unauthorized quotation modification.

14. 3D FRONTEND ARCHITECTURE

The cinematic experience is a major differentiator for MADMYTH.

Design a separate 3D rendering architecture.

14.1 Main 3D Components

Organize 3D functionality into reusable modules.

Suggested structure:

components/3d/
|
+-- scenes/
|   +-- HeroScene.tsx
|   +-- EngineeringScene.tsx
|   +-- ProjectShowcaseScene.tsx
|
+-- objects/
|   +-- MicrocontrollerModel.tsx
|   +-- CircuitBoardModel.tsx
|   +-- SensorModel.tsx
|
+-- cameras/
|   +-- CameraController.tsx
|
+-- lighting/
|
+-- materials/
|
+-- effects/
|
+-- loaders/
|
+-- fallbacks/

Adapt this structure to the actual scene complexity.

14.2 Rendering Strategy

- Use React Three Fiber for React integration.
- Use Drei where appropriate.
- Use optimized GLB/GLTF assets.
- Load heavy assets asynchronously.
- Implement loading placeholders.
- Dispose of unnecessary GPU resources.
- Limit unnecessary re-renders.
- Optimize scene complexity.
- Use adaptive device pixel ratios.
- Suspend animations when appropriate.
- Provide fallback experiences.

14.3 Scroll Animation Strategy

Use GSAP and ScrollTrigger for complex scroll storytelling.

Define:

- Scene timelines.
- Camera transitions.
- Object movements.
- Section boundaries.
- Animation cleanup.
- Responsive animation settings.

Ensure animations remain synchronized with actual page layout.

Test reverse scrolling and resizing.

14.4 Mobile 3D Strategy

Mobile users must receive an optimized experience.

Use:

- Reduced polygon models.
- Lower texture resolutions.
- Reduced particle counts.
- Simplified lighting.
- Lower rendering resolution.
- Lazy-loaded scenes.
- Static fallbacks.

The website must remain usable if WebGL is unavailable.

14.5 Performance Separation

3D experiences should not interfere with:

- Shopping cart operations.
- Checkout.
- Authentication.
- Customer dashboards.
- Admin operations.

Keep core business functionality independent from 3D rendering.

15. FILE STORAGE ARCHITECTURE

Use Supabase Storage.

Design appropriate buckets.

Suggested buckets:

1. product-images
2. project-images
3. project-videos
4. public-datasheets
5. customer-project-uploads
6. project-documentation
7. private-admin-files

Define access policies for every bucket.

Requirements:

- Validate file extensions and MIME types.
- Validate actual file content where appropriate.
- Limit file size.
- Generate safe storage paths.
- Prevent unauthorized access.
- Use private storage for customer uploads.
- Use signed URLs for protected files.
- Avoid exposing private file paths as unrestricted public links.

Do not assume that file extension alone proves a file is safe.

16. THIRD-PARTY INTEGRATION ARCHITECTURE

Design integrations as isolated service modules.

16.1 Razorpay

Responsibilities:

- Payment initiation.
- Payment verification.
- Webhook processing.
- Refund operations.

16.2 Email Provider

Responsibilities:

- Account notifications.
- Quotation emails.
- Order confirmations.
- Shipping updates.
- Support notifications.

Select the provider after evaluating cost, reliability, API support, and suitability for the Indian market.

16.3 Shipping Integration

Future integration may support:

- Shipping rate calculation.
- Shipment creation.
- Tracking identifiers.
- Delivery status updates.

Do not hardcode a shipping provider into the core order business logic.

16.4 Future Integrations

Design the system so it can eventually integrate:

- Supplier APIs.
- Developer portals.
- AI-assisted project estimation.
- Inventory integrations.
- WhatsApp notifications.
- Additional payment gateways.

Use adapters or service interfaces where multiple providers may be supported.

17. PERFORMANCE AND OPTIMIZATION ARCHITECTURE

Establish performance requirements.

Frontend:

- Use Server Components appropriately.
- Minimize unnecessary client JavaScript.
- Optimize image delivery.
- Lazy-load expensive sections.
- Split code by feature.
- Avoid unnecessary rerenders.

Backend:

- Optimize database queries.
- Use indexes appropriately.
- Avoid N+1 query patterns.
- Paginate large result sets.
- Use caching only where data freshness permits.
- Prevent expensive unrestricted queries.

3D:

- Optimize models.
- Compress assets.
- Control rendering resolution.
- Avoid excessive draw calls.
- Avoid rendering inactive scenes.

Establish measurable performance targets after the initial architecture assessment.

Evaluate:

- Core Web Vitals.
- Initial page loading.
- Interaction responsiveness.
- 3D rendering performance.
- API response times.
- Database query performance.

Do not sacrifice accessibility or business functionality to improve animation performance.

18. CYBERSECURITY ARCHITECTURE

Design security into every application layer.

18.1 Application Security

Implement:

- Server-side validation.
- Authentication checks.
- Authorization checks.
- Secure session management.
- CSRF protection where applicable.
- XSS prevention.
- SQL injection prevention.
- Secure HTTP headers.
- Rate limiting.
- Safe error responses.

18.2 Database Security

Implement:

- RLS policies.
- Least-privilege access.
- Customer ownership restrictions.
- Restricted administrative operations.
- Private supplier data.
- Secure database functions.
- Migration controls.

18.3 Payment Security

Implement:

- Server-side verification.
- Signed webhook verification.
- Idempotency.
- Transaction history.
- Privileged secret management.

18.4 Administrative Security

Implement:

- Protected admin routes.
- Server-side role checks.
- Permission validation.
- Audit logging.
- Restricted role assignment.
- Secure session handling.

18.5 File Security

Implement:

- MIME validation.
- File size limits.
- Safe filenames and storage paths.
- Access control.
- Private storage.
- Optional malware scanning integration where appropriate.

Prepare a threat model identifying:

- Assets.
- Threat actors.
- Attack surfaces.
- Trust boundaries.
- Potential vulnerabilities.
- Mitigations.
- Residual risks.

Use OWASP guidance as a baseline.

19. ENVIRONMENT AND CONFIGURATION MANAGEMENT

Design separate environments:

1. Local Development.
2. Preview / Testing.
3. Production.

Maintain environment variables such as:

NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
RAZORPAY_WEBHOOK_SECRET
EMAIL_PROVIDER_API_KEY

These are illustrative variable names. Confirm the correct configuration and key handling against current provider documentation.

Rules:

- Never commit .env files.
- Never expose privileged keys to browser code.
- Maintain separate credentials per environment.
- Validate required environment variables at startup.
- Use secure hosting environment settings.
- Rotate compromised credentials.
- Never print secrets in logs.

20. GITHUB AND DEPLOYMENT ARCHITECTURE

Use GitHub for source control.

Establish:

- Main branch.
- Development branch if justified.
- Feature branches.
- Pull request workflow.
- Code review.
- Automated checks.
- Build validation.
- Database migration management.

Use Vercel for deployment.

Deployment process:

Developer changes
|
v
Git feature branch
|
v
Pull request
|
v
Automated checks
|
v
Preview deployment
|
v
Review and testing
|
v
Merge to production branch
|
v
Production deployment

Supabase database migrations must be controlled and reviewed before production application.

Do not automatically run destructive production database changes without explicit approval and a recovery plan.

21. LOGGING, MONITORING AND BACKUP

Design a basic production observability system.

Logging:

- Application errors.
- API failures.
- Authentication events.
- Payment events.
- Privileged administrative operations.
- Important business status transitions.

Monitoring:

- Application availability.
- Error rates.
- API response times.
- Payment failures.
- Database health.
- Storage usage.

Backups:

- Define database backup strategy.
- Define recovery objectives.
- Test restoration procedures.
- Protect backup access.
- Avoid storing sensitive backup data in public locations.

Select suitable monitoring and error-tracking services after evaluating cost and compatibility.

22. TESTING ARCHITECTURE

Establish a complete testing strategy.

Unit Testing

Test:

- Price calculation.
- Quotation calculations.
- Order state transitions.
- Inventory calculations.
- Validation functions.
- Permission checks.

Integration Testing

Test:

- Supabase integration.
- Authentication.
- Database operations.
- File storage.
- Payment verification.
- Notification integrations.

End-to-End Testing

Test:

- Customer registration.
- Login.
- Product browsing.
- Cart operations.
- Custom project submission.
- Quotation approval.
- Checkout.
- Order tracking.
- Admin management.

Security Testing

Test:

- Unauthorized access.
- Customer data isolation.
- Admin privilege boundaries.
- RLS policies.
- File access restrictions.
- API abuse.
- Payment webhook verification.

Visual Testing

Test:

- Desktop layouts.
- Mobile layouts.
- Responsive behavior.
- 3D scene loading.
- Animation consistency.
- Reduced-motion behavior.
- WebGL fallback.

Recommend suitable testing tools and explain why they are appropriate.

23. SCALABILITY STRATEGY

Build the MVP with a modular monolith.

Keep modules separated so future services can be extracted if justified.

Potential future architecture expansion:

- Dedicated supplier portal.
- Dedicated developer portal.
- Background job processing.
- Advanced search infrastructure.
- Multiple payment providers.
- External inventory synchronization.
- AI-powered quotation assistance.
- Marketplace vendor management.

Do not introduce complex infrastructure prematurely.

Prioritize a reliable, affordable architecture that a small development team can maintain.

24. COST-EFFICIENT INFRASTRUCTURE

MADMYTH is initially being developed with a limited investment budget.

Evaluate technology and infrastructure based on:

- Free-tier availability.
- Usage limits.
- Storage limits.
- Database limits.
- Bandwidth.
- Deployment limits.
- API costs.
- 3D asset hosting.
- Scaling costs.
- Vendor lock-in.

Prefer managed services when they reduce maintenance and infrastructure complexity.

Clearly distinguish:

- Free-tier capabilities.
- Paid features.
- Usage-based charges.
- Features that require a production subscription.

Never assume a free tier is sufficient for commercial production without checking its current restrictions.

25. REQUIRED ARCHITECTURE DELIVERABLES

Before writing production application code, produce the following deliverables.

Deliverable 01 — Architecture Overview

Explain:

- Overall architecture.
- Architectural style.
- Technology choices.
- Component responsibilities.
- Data flow.

Deliverable 02 — System Architecture Diagram

Provide a Mermaid diagram showing:

- Customer.
- Admin.
- Next.js frontend.
- Backend services.
- Supabase.
- PostgreSQL.
- Authentication.
- Storage.
- Payment gateway.
- External services.

Deliverable 03 — Component Architecture

Explain every major application module and its dependencies.

Deliverable 04 — Complete Folder Structure

Provide a production-oriented Next.js folder structure.

Explain the responsibility of each important directory.

Deliverable 05 — Database Architecture

Provide:

- ER diagram.
- Table definitions.
- Relationships.
- Primary and foreign keys.
- Index strategy.
- Constraints.
- Data ownership.

Deliverable 06 — Authentication Architecture

Explain:

- Authentication flow.
- Customer authorization.
- Admin authorization.
- Role management.
- Session handling.
- RLS integration.

Deliverable 07 — API Specification

Provide:

- Endpoint list.
- HTTP methods.
- Request schemas.
- Response schemas.
- Authentication.
- Permissions.
- Error handling.

Deliverable 08 — Business Workflow Diagrams

Create separate Mermaid diagrams for:

- Customer registration.
- Product purchase.
- Custom project submission.
- Quotation generation.
- Payment.
- Order processing.
- Admin management.

Deliverable 09 — 3D Rendering Architecture

Explain:

- React Three Fiber integration.
- Scene structure.
- Asset loading.
- Camera management.
- Scroll animations.
- Performance optimization.
- Mobile rendering.
- Fallback strategy.

Deliverable 10 — Security Architecture

Provide:

- Threat model.
- Trust boundaries.
- Access-control matrix.
- RLS strategy.
- API security.
- Payment security.
- File storage security.

Deliverable 11 — Deployment Architecture

Explain:

- GitHub.
- Vercel.
- Supabase.
- Environment variables.
- Database migrations.
- Preview deployment.
- Production deployment.

Deliverable 12 — Testing Architecture

Define:

- Unit tests.
- Integration tests.
- End-to-end tests.
- Security tests.
- Performance tests.
- Visual tests.

Deliverable 13 — Architecture Decision Records

Document important technical decisions.

For each decision include:

- Decision title.
- Context.
- Options considered.
- Chosen approach.
- Reasons.
- Advantages.
- Disadvantages.
- Future implications.

Deliverable 14 — Implementation Roadmap

Break the architecture into implementation phases.

For each phase define:

- Objective.
- Modules.
- Dependencies.
- Deliverables.
- Testing requirements.
- Acceptance criteria.

26. ARCHITECTURE VALIDATION RULES

Before finalizing the architecture, validate the following:

1. Can the proposed architecture support every MVP requirement?
2. Can customers securely access only their own data?
3. Can administrators manage the business without exposing privileged information?
4. Can products and projects be managed dynamically?
5. Can custom quotations be generated securely?
6. Can payments be verified reliably?
7. Can the 3D homepage operate independently from core business functions?
8. Can the website run efficiently on mobile devices?
9. Can the infrastructure remain affordable initially?
10. Can the system support future supplier and developer portals?
11. Can database changes be deployed safely?
12. Can the application be tested and maintained by a small development team?

Identify any requirement that cannot be supported by the proposed architecture.

Do not hide technical limitations.

27. IMPORTANT DEVELOPMENT RESTRICTIONS

Follow these restrictions throughout development:

- Do not generate the complete application in a single operation.
- Do not introduce microservices without justification.
- Do not use unnecessary libraries.
- Do not duplicate business logic.
- Do not put privileged operations in frontend code.
- Do not expose private database fields.
- Do not trust client-side pricing.
- Do not rely on frontend-only authorization.
- Do not hardcode production credentials.
- Do not create fake integrations.
- Do not use hardcoded statistics in production dashboards.
- Do not ignore database migrations.
- Do not sacrifice performance for 3D effects.
- Do not break existing working features when implementing new ones.

Before changing existing files, inspect their contents and dependencies.

28. FINAL ARCHITECTURAL OBJECTIVE

Create a professional technical foundation for MADMYTH that combines:

- Modern full-stack application architecture.
- Immersive 3D web technology.
- Reliable e-commerce infrastructure.
- Secure customer and administrator environments.
- Scalable database architecture.
- Automated and maintainable deployment.
- Affordable cloud infrastructure.
- Future marketplace expansion.

The architecture must be practical enough for a small team to implement and robust enough to support the growth of a real engineering marketplace.

MADMYTH — IMAGINE. CUSTOMIZE. BUILD.

Build the technical foundation that transforms engineering ideas into reality.