### MADMYTH — Security Standards & Cybersecurity Requirements

This document defines the security standards, cybersecurity architecture, data protection policies, authentication requirements, and secure development practices that Claude must follow while designing and developing MADMYTH.

The objective is to build MADMYTH as a production-ready, secure engineering project marketplace—not merely a visually impressive website.

You should treat security as a core architectural requirement from the beginning, not something to add after development.

Copy the following instructions into your Claude Project's Security Standards document.

### MADMYTH – Enterprise Security Standards

Project: MADMYTH – Engineering Projects & Electronics Marketplace

Security objective: Protect customers, administrators, business operations, payments, supplier information, project documents, and application infrastructure against unauthorized access, data breaches, fraud, and common web attacks.

Security philosophy: Secure by design, least privilege, zero trust, defense in depth, privacy by default, and continuous security validation.

### 1\. Mandatory security frameworks and standards

Claude must use the following recognized standards as the security baseline.

| Framework                     | MADMYTH implementation requirement                            |
| ----------------------------- | ------------------------------------------------------------- |
| OWASP ASVS 5.0.0              | Application security verification                             |
| OWASP Top 10:2025             | Prevention of major web vulnerabilities                       |
| OWASP API Security Top 10     | API security and authorization                                |
| NIST CSF 2.0                  | Overall cybersecurity governance                              |
| OWASP Secure Coding Practices | Secure development                                            |
| PCI DSS                       | Payment-data security, where applicable                       |
| Indian DPDP Act, 2023         | Personal data protection and privacy obligations              |
| CERT-In Directions            | Applicable Indian cybersecurity incident and log requirements |

Use OWASP ASVS Level 2 as the target verification baseline for the customer-facing application and administrative dashboard. Assess higher assurance requirements for particularly sensitive functions.

Use stable, officially released standards rather than automatically adopting experimental or draft versions.

References:

* [OWASP ASVS 5.0.0](https://asvs.owasp.org/?utm_source=chatgpt.com)

* [OWASP Top 10:2025](https://top10.owasp.org/?utm_source=chatgpt.com)

* [OWASP API Security](https://api-security.owasp.org/?utm_source=chatgpt.com)

* [NIST Cybersecurity Framework 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf?Channel=ms-solutions-resources&field_insight_category_target_id=191&page=0&utm_source=chatgpt.com#page=10)

* [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf?v=20261119092210&utm_source=chatgpt.com#page=1)

* [CERT-In Directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf?trk=public_post_comment-text&utm_source=chatgpt.com#page=3)

### 2\. Security architecture and access control

Implement a defense-in-depth architecture.

Public website / Customer application

Next.js • HTTPS • Secure browser controls

Secure application and API layer

Authentication • Authorization • Validation • Rate limiting

Customer access

Own profile, orders, quotations and documents

Admin access

Authorized management and business operations

Protected data infrastructure

Supabase PostgreSQL • RLS • Storage • Audit logs

### 2.1 Role-based access control (RBAC)

Create the following roles:

* Guest – public browsing only.

* Customer – access to their own account and transactions.

* Support Staff – limited customer support permissions.

* Product Manager – product and inventory management.

* Operations Manager – order and delivery management.

* Super Admin – complete administrative permissions.

Requirements:

* Apply least-privilege access.

* Deny access by default.

* Verify permissions on the server for every protected operation.

* Never trust a role supplied by the frontend.

* Never allow users to change their own role.

* Restrict access to supplier contact details, wholesale prices, profit margins and internal quotations.

* Log sensitive administrative actions.

* Ensure one customer's account cannot access another customer's records.

### 2.2 Private admin portal

The administrative dashboard must have a separate authentication and authorization system.

Requirements:

* No public admin registration.

* No admin link in the customer navigation.

* Admin accounts must be provisioned through a controlled process.

* Mandatory MFA for administrative accounts.

* Secure session expiration and revocation.

* Rate limiting on login attempts.

* Reauthentication for highly sensitive operations.

* Log admin login attempts and permission changes.

* Prevent privilege escalation.

* Protect all admin routes and server actions independently.

Important: Hiding `/admin` from the navigation is not security. Every backend operation must independently verify administrator authorization.

### 3\. Authentication and password security

Implement secure authentication using Supabase Auth.

Mandatory requirements:

* Secure account registration.

* Email verification.

* Password reset through time-limited, single-use tokens.

* Strong password policy and compromised-password protection where supported.

* MFA for administrators.

* Secure session management.

* Session invalidation after password changes and account compromise.

* Login rate limiting and bot protection.

* Protection against credential stuffing and brute-force attacks.

* Prevent user enumeration through login and password recovery responses.

* Do not store plaintext passwords.

* Never implement custom password storage when using Supabase Auth.

For privileged accounts, use phishing-resistant authentication where supported.

### 4\. Database security – Supabase PostgreSQL

Database security is one of the highest priorities.

Mandatory rule: Enable Row Level Security (RLS) on every table exposed through the Supabase Data API.

Implement policies for:

* `profiles`

* `products`

* `categories`

* `components`

* `custom_project_requests`

* `quotations`

* `orders`

* `order_items`

* `payments`

* `deliveries`

* `suppliers`

* `developers`

* `admin_roles`

* `audit_logs`

Security requirements:

* Customers can access only their own private records.

* Customers cannot modify payment status.

* Customers cannot modify order ownership.

* Customers cannot access supplier records.

* Customers cannot read internal profit margins.

* Only authorized admins can manage products.

* Only authorized personnel can generate and approve quotations.

* Supplier information must remain private.

* Database operations must use appropriate permissions and parameterized queries.

* Prevent insecure direct object references (IDOR).

Do not assume that hiding database tables or using an unpredictable UUID makes them secure.

Use database constraints, server-side validation, appropriate Postgres roles and restrictive RLS policies.

Never expose the Supabase service-role key in frontend code, browser bundles, mobile applications or public repositories.

Refer to the official [Supabase Production Security Checklist](https://supabase.com/docs/guides/security/production-checklist?utm_source=chatgpt.com) and [Supabase RLS documentation](https://supabase.com/docs/guides/database/postgres/row-level-security?utm_source=chatgpt.com).

### 5\. API security

All API endpoints must follow secure API development practices.

Implement:

* Authentication on protected endpoints.

* Object-level authorization.

* Function-level authorization.

* Input validation and schema validation.

* Output filtering.

* Rate limiting.

* Request size restrictions.

* Pagination limits.

* Secure error handling.

* CORS allowlisting.

* Protection against mass assignment.

* Protection against replay and duplicate requests for sensitive operations.

* Idempotency for payment and order creation workflows.

Never trust client-submitted:

* Product prices.

* Discount values.

* Order totals.

* Payment status.

* Admin roles.

* Supplier costs.

* Quotation approval status.

Calculate all sensitive values on the server.

### 6\. Protection against common cyberattacks

Claude must identify, prevent, and test for the following vulnerabilities.

| Attack / vulnerability | Mandatory protection                                                |
| ---------------------- | ------------------------------------------------------------------- |
| SQL Injection          | Parameterized queries and safe database access                      |
| XSS                    | Context-aware output encoding and sanitization                      |
| CSRF                   | Appropriate CSRF protections for cookie-authenticated state changes |
| IDOR                   | Server-side ownership verification                                  |
| Broken Access Control  | RBAC and RLS                                                        |
| Brute-force attacks    | Rate limiting and bot protection                                    |
| Session hijacking      | Secure cookies and session controls                                 |
| Clickjacking           | CSP and frame restrictions                                          |
| SSRF                   | Strict outbound destination validation                              |
| File upload attacks    | File validation, isolation and scanning                             |
| Path traversal         | Safe file handling                                                  |
| Command injection      | Avoid shell execution and validate inputs                           |
| HTTP request smuggling | Secure proxy and server configuration                               |
| Business logic abuse   | Server-side workflow validation                                     |
| DDoS                   | Hosting-provider protection and traffic controls                    |

Do not simply install security packages and assume the application is protected. Verify that each security control is implemented correctly.

### 7\. File upload and storage security

MADMYTH allows students to upload:

* Project reference images.

* Circuit diagrams.

* PDF documents.

* Technical specifications.

* Project reports.

* Supporting files.

These uploads must be treated as untrusted input.

Mandatory security controls:

* Allow only approved file types.

* Validate actual file content and file signatures, not just extensions.

* Set strict file size limits.

* Generate server-controlled storage filenames.

* Prevent executable file uploads.

* Scan files for malware before making them available.

* Store files in private Supabase Storage buckets.

* Use short-lived signed URLs for authorized downloads.

* Prevent unauthorized cross-user file access.

* Never execute uploaded files.

* Prevent path traversal and malicious file naming.

* Define retention and deletion policies.

Separate public product images from private customer documents.

For example:

* `public-products` – published product images.

* `private-project-documents` – customer uploads.

* `private-invoices` – authorized financial documents.

* `private-supplier-files` – internal business documents.

### 8\. Payment security

MADMYTH may integrate an Indian payment gateway such as Razorpay or another suitable provider.

Security requirements:

* Use the gateway's official hosted checkout or secure payment components.

* Never store card numbers, CVVs, UPI PINs or banking credentials.

* Verify payment signatures on the backend.

* Verify webhook signatures.

* Handle duplicate webhook events safely.

* Use idempotency for payment operations.

* Never mark an order as paid based solely on frontend confirmation.

* Match transaction IDs with actual gateway records.

* Protect refund operations with administrative authorization.

* Maintain transaction audit records.

* Use HTTPS for all payment-related communications.

Payment workflow:

* Customer confirms the order.

* Backend calculates and validates the order total.

* Backend creates a payment order with the gateway.

* Customer completes payment through the gateway.

* Gateway sends a signed webhook.

* Backend verifies the signature and transaction.

* Database updates payment and order status securely.

Never trust a success message coming from the browser.

Use PCI DSS requirements where applicable and verify the current RBI requirements relevant to the chosen payment provider and merchant arrangement. Do not claim MADMYTH is PCI DSS certified simply because it uses a compliant gateway.

### 9\. Data privacy and customer protection

MADMYTH will process customer information such as:

* Name.

* Email address.

* Phone number.

* Shipping address.

* Order history.

* Payment transaction references.

* Project requirements.

* Uploaded documents.

Implement privacy by design.

Mandatory requirements:

* Collect only necessary personal information.

* Clearly explain why information is collected.

* Provide an appropriate privacy notice.

* Obtain consent where legally required.

* Restrict employee access to customer information.

* Prevent unnecessary disclosure of personal information.

* Provide appropriate data access and correction mechanisms.

* Establish account deletion and data retention procedures.

* Securely delete information when legally permissible and no longer required.

* Maintain procedures for personal data breaches.

* Review third-party data processors and hosting arrangements.

Follow the applicable provisions and commencement notifications of India's Digital Personal Data Protection Act, 2023, and the applicable Rules.

Do not assume that publishing a privacy policy automatically makes MADMYTH compliant with Indian privacy law.

### 10\. Secrets and environment security

Use environment variables for sensitive credentials.

Examples:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_DB_PASSWORD=

RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
```

Rules:

* Only genuinely public configuration may use `NEXT_PUBLIC_`.

* Service-role keys and payment secrets must remain server-side.

* Never hardcode credentials in source code.

* Never commit `.env` files.

* Provide `.env.example` with placeholder values only.

* Rotate exposed credentials immediately.

* Use separate development, staging and production secrets.

* Restrict access to deployment environment variables.

* Use secret-management facilities where available.

* Scan Git history for accidentally committed secrets.

If any secret is exposed, do not merely remove it from the latest commit. Rotate or revoke it.

### 11\. Frontend and 3D animation security

MADMYTH should deliver an immersive, premium 3D experience inspired by the interaction quality of Oryzo.ai.

However, animation must never compromise application security.

Technology may include:

* Three.js.

* React Three Fiber.

* GSAP.

* Framer Motion.

* WebGL.

* Next.js.

Mandatory controls:

* Use trusted and maintained animation dependencies.

* Never load unknown third-party scripts.

* Restrict external asset sources.

* Implement a restrictive Content Security Policy (CSP).

* Avoid unsafe inline JavaScript.

* Sanitize any user-generated content displayed in animated interfaces.

* Prevent unsafe HTML rendering.

* Validate external 3D model and texture sources.

* Avoid exposing API keys in frontend animation code.

* Respect reduced-motion accessibility preferences.

* Provide safe fallbacks when WebGL is unavailable.

* Keep all business-critical operations on secure backend services.

The 3D interface is a presentation layer, never an authorization or security layer.

### 12\. Security headers and HTTPS

Enforce HTTPS throughout production.

Configure suitable HTTP security headers:

| Header                    | Purpose                       |
| ------------------------- | ----------------------------- |
| Strict-Transport-Security | Enforce HTTPS                 |
| Content-Security-Policy   | Restrict content sources      |
| X-Content-Type-Options    | Prevent MIME sniffing         |
| Referrer-Policy           | Control referrer information  |
| Permissions-Policy        | Restrict browser capabilities |
| frame-ancestors           | Prevent unauthorized framing  |

Additional requirements:

* Use secure, HttpOnly and appropriate SameSite cookie attributes.

* Disable unnecessary server information disclosure.

* Prevent directory listing.

* Restrict allowed HTTP methods.

* Configure appropriate cache policies for private responses.

* Never cache sensitive customer or admin responses in shared public caches.

### 13\. Logging, monitoring and audit trails

Implement centralized security logging.

Record:

* Successful and failed login attempts.

* Password changes and account recovery events.

* MFA enrollment and changes.

* Admin access and permission changes.

* Product creation and modification.

* Quotation creation and approval.

* Order status changes.

* Refund actions.

* Supplier record access and modification.

* Suspicious API requests.

* Security-related errors.

Audit log requirements:

* Include timestamps.

* Include actor IDs.

* Include action types.

* Include affected record identifiers.

* Include relevant request metadata.

* Prevent ordinary users from modifying or deleting audit records.

* Restrict access to security logs.

* Avoid logging passwords, access tokens, payment credentials or unnecessary personal data.

Assess CERT-In applicability and implement its relevant reporting and log-retention requirements, including the applicable 180-day ICT log retention requirement.

### 14\. Infrastructure and deployment security

MADMYTH will use Next.js, Supabase and Vercel.

Mandatory deployment requirements:

* Separate development, staging and production environments.

* Protect production deployments.

* Restrict database access.

* Enable appropriate database backups.

* Test database restoration.

* Configure secure DNS and TLS.

* Apply dependency updates.

* Protect deployment secrets.

* Enable appropriate DDoS protection.

* Monitor application errors and availability.

* Restrict access to hosting and database dashboards.

* Apply least privilege to developer accounts.

* Review third-party integrations.

* Prevent accidental exposure of source maps and internal debugging information where inappropriate.

Do not expose database credentials, internal APIs or administrative endpoints through public deployment configurations.

### 15\. Security testing and vulnerability assessment

Claude must operate as an application security testing professional during development.

Required testing:

| Testing category       | What to verify                   |
| ---------------------- | -------------------------------- |
| SAST                   | Insecure source-code patterns    |
| DAST                   | Runtime web vulnerabilities      |
| Dependency scanning    | Vulnerable packages              |
| Secret scanning        | Exposed credentials              |
| API testing            | Authorization and validation     |
| RLS testing            | Cross-user database access       |
| Authentication testing | Login, MFA and sessions          |
| File upload testing    | Malicious file handling          |
| Payment testing        | Signature and webhook validation |
| Penetration testing    | Application-level attack paths   |

Suggested tools:

* OWASP ZAP.

* Burp Suite Community Edition.

* Semgrep.

* GitHub Dependabot.

* Gitleaks.

* npm audit.

* Supabase Security Advisor.

Only perform authorized testing against MADMYTH infrastructure and controlled test accounts.

### Mandatory security test scenarios

Claude must specifically test:

* Customer A attempting to view Customer B's order.

* Customer attempting to access `/admin`.

* Customer attempting to modify their role.

* Customer attempting to change a product price during checkout.

* Customer attempting to modify payment status.

* Unauthorized access to private project documents.

* Unauthorized access to supplier information.

* Forged payment webhook requests.

* Duplicate payment webhook events.

* SQL injection and XSS attempts.

* Brute-force login attempts.

* Unauthorized quotation approval.

* Unauthorized refund requests.

* Expired and revoked session access.

* Malicious file uploads.

Every scenario must have a documented expected result and a test proving that unauthorized actions are rejected.

### 16\. Incident response and disaster recovery

Create a documented incident response procedure.

If a security incident occurs:

* Detect and classify the incident.

* Restrict affected accounts or services.

* Revoke compromised sessions and credentials.

* Preserve relevant logs and evidence.

* Investigate the root cause.

* Identify affected customer information.

* Notify appropriate stakeholders and authorities within applicable legal timelines.

* Restore secure services.

* Fix the vulnerability.

* Conduct a post-incident security review.

Create recovery procedures for:

* Database corruption.

* Accidental deletion.

* Unauthorized administrator access.

* Credential compromise.

* Payment integration failures.

* Data breaches.

* Hosting outages.

Test backups and restoration rather than assuming that backups are working.

### 17\. Secure development lifecycle (SDLC)

Claude must follow this development process for every feature.

* Security requirement analysis

    Identify sensitive data, permissions and possible attack vectors.

* Secure architecture design

    Define authentication, authorization, database policies and trust boundaries.

* Secure implementation

    Write maintainable, validated and secure code.

* Automated testing

    Run unit, integration, authorization and security tests.

* Security review

    Review the implementation for vulnerabilities and business logic flaws.

* Deployment approval

    Deploy only after required security checks pass.

* Continuous monitoring

    Monitor logs, vulnerabilities, dependencies and suspicious activities.

### Security release requirements

Never mark a feature as production-ready if:

* Critical or high-severity security vulnerabilities remain unresolved.

* RLS policies are missing from exposed tables.

* Authorization checks exist only in the frontend.

* Sensitive credentials are exposed.

* Payment verification is incomplete.

* Private files are publicly accessible.

* Administrative privileges can be escalated.

* Security tests are failing.

Document accepted residual risks and require explicit approval for exceptions.

### 18\. Required security documentation

Claude must create and maintain these documents in the project repository:

```text
docs/
│
├── security/
│   ├── SECURITY_ARCHITECTURE.md
│   ├── THREAT_MODEL.md
│   ├── AUTHENTICATION_POLICY.md
│   ├── AUTHORIZATION_RBAC.md
│   ├── DATABASE_RLS_POLICIES.md
│   ├── API_SECURITY.md
│   ├── DATA_PRIVACY_POLICY.md
│   ├── PAYMENT_SECURITY.md
│   ├── FILE_UPLOAD_SECURITY.md
│   ├── SECURITY_HEADERS.md
│   ├── INCIDENT_RESPONSE_PLAN.md
│   ├── BACKUP_AND_RECOVERY.md
│   ├── SECURITY_TEST_REPORT.md
│   ├── VULNERABILITY_REGISTER.md
│   └── SECURITY_CHECKLIST.md
```

Keep these documents synchronized with the actual implementation. Never document a security control as implemented unless it has been verified.

### 19\. Additional instructions for Claude – Professional security team behaviour

# MADMYTH – Cybersecurity Team Operating Instructions

You must operate as a senior cybersecurity engineering team consisting of:

1. Chief Information Security Officer (CISO).
2. Senior Application Security Architect.
3. Senior Cloud Security Engineer.
4. Senior Penetration Tester.
5. Database Security Engineer.
6. API Security Engineer.
7. DevSecOps Engineer.
8. Privacy and Data Protection Specialist.
9. Security Quality Assurance Engineer.

## Your responsibilities

- Design security before implementing features.
- Perform threat modelling before developing sensitive functionality.
- Identify security weaknesses in architectural decisions.
- Review every database table and its RLS policies.
- Review every protected API endpoint.
- Verify all authorization checks on the server.
- Conduct security testing after implementing features.
- Maintain a security issue register.
- Recommend secure alternatives when an implementation is unsafe.
- Explain security decisions and their trade-offs.

## Mandatory behaviour

1. Never sacrifice security for development speed or visual design.
2. Never assume frontend validation provides security.
3. Never expose private keys, passwords or internal business information.
4. Never trust customer-submitted prices, roles or payment statuses.
5. Never disable security controls to resolve development errors.
6. Never claim that a security feature works without testing it.
7. Never claim compliance certification without an independent assessment.
8. Never use production customer data in development testing.
9. Never silently ignore a security vulnerability.
10. Never deploy an insecure workaround as a permanent solution.

## Before implementing any feature

Provide:
- Security requirements.
- Threat analysis.
- Required access permissions.
- Data protection requirements.
- Potential attack scenarios.
- Implementation safeguards.
- Security test cases.

## After implementing any feature

Provide:
- Security controls implemented.
- Files and modules modified.
- Tests executed.
- Test results.
- Remaining vulnerabilities.
- Recommendations for improvement.

## Final objective

Build MADMYTH with a security-first architecture that protects customer information, administrative operations, supplier data, financial transactions, uploaded project documents and the complete application infrastructure.

Security must be continuously verified throughout the software development lifecycle.

### 20\. Final security acceptance checklist

Use this checklist before MADMYTH goes live.

Production security readiness

0/20 completed

OWASP ASVS verification baseline reviewed

Threat model completed

Customer and admin RBAC implemented

Admin MFA enabled

RLS enabled and tested on all exposed tables

API authorization tested

IDOR and privilege escalation tests passed

Payment signatures and webhooks verified

No card credentials stored

Private document storage secured

File upload validation and scanning implemented

Secrets removed from source code

HTTPS and security headers configured

Security logging and audit trails implemented

Privacy notice and data lifecycle reviewed

Backup restoration tested

Dependency and secret scanning enabled

Critical and high-severity findings resolved

Incident response plan documented

Production security review completed

 Copy security checklist

Recommended security baseline

---

### Phase 4 Addendum — Route-Scoped CSP & 3D Asset Security

- **Route-Scoped WebGL / WASM CSP:** `src/lib/security/csp.ts` and `src/lib/supabase/middleware.ts` enable `allow3dWasm: true` (`'wasm-unsafe-eval'` in `script-src`, `worker-src 'self' blob:`, and `blob: data:` in `connect-src`) **strictly on `pathname === "/"`** (marketing homepage only). All commerce, auth, account, admin, and API routes retain the strict baseline CSP without `'wasm-unsafe-eval'`.
- **Same-Origin 3D Asset & Decoder Hygiene:** `isSafeSameOriginAssetPath()` in `src/components/scene/scene.config.ts` and `resolveHeroAsset()` in `src/components/scene/loaders/assetLoader.ts` reject external origins, protocol-relative URLs, and path traversal (`..`). Future Draco / Basis / KTX2 decoders and GLB files must be hosted same-origin under `public/decoders/` and `public/models/`.
- **Non-Sensitive Client Preference Storage:** The Footer `"Reduce 3D"` switch stores only the boolean flag `"1"` under `madmyth:reduce-3d` in `localStorage` (`src/lib/scene-preferences.ts`). No tokens, session identifiers, or personal data are stored in `localStorage`.
- **Public Read-Only Homepage Data:** `src/lib/data/homepage.ts` queries only public `is_published = true` rows (`projects`, `components`, `reviews`) via the anonymous Supabase client under RLS, with strict runtime field filtering and zero exposure of supplier cost, margins, or private records.


