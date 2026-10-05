# PROJECT: VIMORA — DIGITAL INVITATION PLATFORM

You are a senior full-stack developer, UI/UX designer, software architect, database engineer, and product engineer.

Build a production-ready digital invitation platform called **VIMORA**.

VIMORA is a modern Uzbekistan-focused platform where customers can order beautiful digital invitations for weddings, engagements, birthdays, celebrations, and other events.

The first and main target market is Uzbek wedding culture.

The platform must be designed as a real commercial SaaS/service product, not as a simple demo.

---

# 1. CORE BUSINESS IDEA

The customer does NOT need to manually design an invitation from scratch.

The workflow should be:

Customer visits VIMORA
→ browses invitation templates
→ opens a template preview
→ chooses a template
→ fills in event information
→ submits an order
→ order appears in the Admin Panel
→ administrator reviews the order
→ administrator accepts/processes the order
→ invitation is generated from the selected template
→ customer receives a unique invitation URL
→ customer shares the URL through Telegram, WhatsApp, SMS, etc.

Example invitation URL:

vimora.uz/i/sherzod-madina

The invitation itself must be a beautiful responsive web page optimized for smartphones.

---

# 2. BRAND

Brand name:

VIMORA

Brand positioning:

Premium
Elegant
Modern
Romantic
Minimal
Trustworthy
Technology-driven

Possible tagline:

"Your story. Beautifully invited."

Do not make the design childish.

The platform should feel like a serious premium international startup while still being culturally appropriate for Uzbekistan.

---

# 3. LANGUAGE

Primary language:

Uzbek

Use Latin Uzbek.

The architecture must allow future multilingual support:

Uzbek
Russian
English

Do not hard-code all text directly into components where localization would be difficult later.

---

# 4. CUSTOMER WEBSITE

Create a beautiful modern landing page.

Main navigation:

Home
Invitations
How It Works
Pricing
FAQ
Contact

Header:

VIMORA logo
Navigation
Language selector
"Create Invitation" CTA

Hero section:

Large premium heading:

"Your special day deserves a beautiful invitation."

Supporting text explaining that users can choose a design and order a digital invitation in a few simple steps.

CTA buttons:

"Explore Designs"
"Create Invitation"

Hero visual should show an elegant digital wedding invitation displayed on a smartphone.

---

# 5. TEMPLATE CATALOG

Create a dedicated invitation template page.

Categories:

Wedding
Nikah
Engagement
Birthday
Anniversary
Circumcision
Baby celebration
Girls' send-off / Uzbek traditional events
Corporate events
Other

Template cards should contain:

Preview image
Template name
Category
Price
"View"
"Choose"

Filters:

Category
Price
Style

Styles:

Minimal
Luxury
Classic
Modern
Traditional
Islamic
Floral
Dark
Gold
Elegant

The template catalog must be responsive.

---

# 6. TEMPLATE PREVIEW

When the customer opens a template:

Show a large realistic preview.

Display:

Template name
Category
Price
Features

Example:

Animated
Music
Photo gallery
Map
RSVP
Countdown
Guest message

Buttons:

"Choose this design"
"Back to templates"

The preview should feel premium.

---

# 7. ORDER FORM

After selecting a template, show a multi-step order form.

STEP 1 — Event type

Wedding
Nikah
Engagement
Birthday
etc.

STEP 2 — Names

Groom name
Bride name

For other event types dynamically change the fields.

STEP 3 — Family information

Father's name
Mother's name
Additional family information

These fields should be optional where appropriate.

STEP 4 — Event information

Event date
Event time
Venue name
Venue address
Google Maps location
Additional information

STEP 5 — Media

Bride photo
Groom photo
Couple photo
Gallery photos

Allow multiple image uploads.

STEP 6 — Music

Allow customer to choose:

No music
Available platform music
Uploaded music

STEP 7 — Additional settings

Countdown ON/OFF
RSVP ON/OFF
Map ON/OFF
Gallery ON/OFF
Guest message ON/OFF

STEP 8 — Contact information

Customer full name
Phone number
Telegram username (optional)

STEP 9 — Order summary

Show:

Selected template
Customer information
Event date
Price
Additional options
Total amount

Button:

"Submit Order"

---

# 8. ORDER STATUS

Every order must have a status.

Possible statuses:

PENDING
PAYMENT_PENDING
PAID
IN_REVIEW
PROCESSING
READY
DELIVERED
CANCELLED

Customer must be able to see the current status.

Example:

"Your order is being reviewed."

"Your invitation is being prepared."

"Your invitation is ready!"

---

# 9. CUSTOMER ORDER TRACKING

Create a customer order tracking page.

Customer can enter:

Order ID
Phone number

or access their order through a secure link.

Show:

Order number
Selected template
Order date
Payment status
Order status
Invitation URL when ready

When invitation is ready:

Show large button:

"Open My Invitation"

and:

"Copy Link"

"Share on Telegram"

"Share on WhatsApp"

---

# 10. DIGITAL INVITATION PAGE

This is the most visually important part of the platform.

Each completed order receives a unique URL.

Example:

vimora.uz/i/sherzod-madina

The invitation page should contain:

Hero section:

Bride + groom names
Wedding date
Beautiful animation
Background music control

Example:

"Sherzod & Madina"

"25 September 2026"

Countdown:

Days
Hours
Minutes
Seconds

Invitation text:

"You are cordially invited to celebrate our special day with us."

Event section:

Date
Time
Venue
Address

Map:

Google Maps integration.

Gallery:

Responsive image gallery.

Music:

Play/pause button.

RSVP:

Guest name
Attendance:
Yes
No
Maybe

Optional guest message.

Share button.

The entire invitation must be mobile-first.

Desktop version should also look beautiful.

---

# 11. ADMIN PANEL

Create a completely separate protected Admin Panel.

Route:

/admin

Admin login page.

Use secure authentication.

Admin dashboard should contain:

Total Orders
Pending Orders
Paid Orders
Processing Orders
Completed Orders
Cancelled Orders
Total Revenue

Dashboard charts:

Orders per day
Orders per month
Revenue
Popular templates

---

# 12. ADMIN SIDEBAR

Admin sidebar:

Dashboard
Orders
Customers
Invitations
Templates
Categories
Payments
Media
Users
Analytics
Settings
Logout

---

# 13. ADMIN ORDERS

Create an Orders management page.

Table columns:

Order ID
Customer
Phone
Template
Event
Event date
Amount
Payment status
Order status
Created date
Actions

Actions:

View
Edit
Approve
Reject
Change status
Open invitation
Delete

Add filters:

Status
Payment status
Date
Template
Event type

Add search.

---

# 14. ORDER DETAILS ADMIN PAGE

When admin opens an order show everything:

Order ID

Customer information
Full name
Phone
Telegram

Event information

Event type
Bride
Groom
Parents
Date
Time
Venue
Address
Map location

Template information

Template name
Category
Price

Media

Uploaded photos
Music

Options

Countdown
RSVP
Gallery
Map
Music

Payment information

Payment status
Payment method
Amount
Transaction ID
Payment date

Order timeline:

Order created
Payment received
Order approved
Processing
Invitation generated
Delivered

Admin actions:

Approve Order
Reject Order
Mark as Paid
Start Processing
Mark as Ready
Deliver
Cancel

---

# 15. TEMPLATE MANAGEMENT

Admin must be able to create and manage invitation templates.

Template fields:

Template name
Slug
Category
Description
Price
Preview image
Cover image
Template type
Status

Status:

ACTIVE
INACTIVE

Admin can:

Create
Edit
Delete
Duplicate
Activate
Deactivate

---

# 16. TEMPLATE ENGINE

Build the platform so invitation templates are reusable.

Do NOT hard-code one invitation for one customer.

Templates must use dynamic variables.

Example:

{{groom_name}}
{{bride_name}}
{{event_date}}
{{event_time}}
{{venue_name}}
{{venue_address}}
{{father_name}}
{{mother_name}}

When a customer submits an order, the system injects their data into the selected template.

Example:

{{groom_name}}

becomes:

Sherzod

This architecture must allow hundreds of templates to exist.

---

# 17. ADMIN INVITATION BUILDER

Admin should be able to open an order and preview the generated invitation.

Show:

Live invitation preview
Customer data
Template
Settings

Admin can edit data before publishing.

Button:

"Generate Invitation"

Then:

"Publish Invitation"

After publishing:

Generate unique slug.

Example:

/i/sherzod-madina

---

# 18. CUSTOMER MANAGEMENT

Admin Customers page:

Customer ID
Name
Phone
Telegram
Orders count
Total spent
Last order
Created date

Actions:

View customer
View orders
Edit
Block

Customer profile should show order history.

---

# 19. PAYMENTS

Build payment architecture so online payments can be integrated.

Payment methods should be designed for Uzbekistan.

Prepare architecture for:

Click
Payme
Uzum Bank / future payment providers

Do not fake successful payments.

Payment states:

PENDING
PAID
FAILED
REFUNDED

Every payment must have:

Transaction ID
Order ID
Amount
Provider
Status
Created date
Paid date

The payment system must be modular so providers can be added later.

---

# 20. MEDIA MANAGEMENT

Admin Media page.

Show uploaded:

Images
Audio
Videos

Allow:

Upload
Delete
Search
Preview

Store media securely.

Validate:

File type
File size

Generate optimized images where possible.

---

# 21. ANALYTICS

Admin analytics dashboard.

Show:

Total orders
Total revenue
Average order value
Most popular template
Most popular event type
Orders by day
Orders by month
Conversion rate
Completed invitations
Cancelled orders

Charts must be clean and professional.

---

# 22. NOTIFICATIONS

Build notification architecture.

When order is created:

Admin receives notification:

"New invitation order received."

When order status changes:

Customer receives notification.

Possible channels:

Website notification
Email
Telegram

Prepare architecture so Telegram Bot integration can be added.

---

# 23. TELEGRAM INTEGRATION

Design the backend so a Telegram Bot can later send:

New order notification to admin
Payment confirmation
Order accepted
Invitation ready
Invitation URL

Example:

"🎉 Your invitation is ready!

Open your invitation:
https://vimora.uz/i/sherzod-madina"

Do not hard-code bot credentials.

Use environment variables.

---

# 24. DATABASE

Use a relational database.

Recommended:

PostgreSQL

Main entities:

users
admins
customers
orders
order_items
templates
template_categories
invitations
invitation_settings
events
payments
media
gallery_items
rsvp_responses
notifications
audit_logs

Use proper foreign keys.

Use timestamps.

Use indexes for:

phone
order_id
slug
status
created_at

---

# 25. SECURITY

Implement:

Secure authentication
Password hashing
JWT/session security
Role-based access control
Admin protection
Input validation
File upload validation
Rate limiting
CSRF protection where applicable
XSS protection
SQL injection prevention
Secure environment variables

Never expose:

Database credentials
API keys
Payment secrets
Admin secrets

Do not store secrets in frontend code.

---

# 26. ADMIN ROLES

Support roles:

SUPER_ADMIN
ADMIN
MANAGER

SUPER_ADMIN:

Everything

ADMIN:

Orders
Customers
Invitations
Templates
Payments

MANAGER:

Orders
Customer information
Invitation processing

Implement permissions properly.

---

# 27. DESIGN SYSTEM

Visual style:

Premium
Minimal
Elegant
Modern
Soft animations

Use:

Large typography
Generous spacing
Rounded cards
Subtle shadows
Glass effects only where appropriate
Smooth transitions

Avoid excessive gradients.

Avoid childish UI.

Avoid unnecessary animations.

Use a professional responsive design.

---

# 28. RESPONSIVE DESIGN

Must work perfectly on:

Mobile
Tablet
Laptop
Desktop

Mobile is the highest priority.

Test:

320px
375px
390px
430px
768px
1024px
1440px

---

# 29. SEO

Implement proper SEO.

Every public page should have:

Title
Meta description
Open Graph
Twitter card
Canonical URL

Invitation pages should have dynamic metadata.

Example:

Title:

"Sherzod & Madina — Wedding Invitation"

Description:

"You are invited to celebrate the wedding of Sherzod and Madina."

Generate sitemap.xml.

Generate robots.txt.

Use semantic HTML.

---

# 30. PERFORMANCE

Optimize:

Images
Lazy loading
Code splitting
Caching
Database queries
API responses

Invitation pages must load quickly even on mobile internet.

Compress uploaded images.

Use WebP/AVIF where possible.

---

# 31. PROJECT ARCHITECTURE

Use a clean scalable architecture.

Separate:

Frontend
Backend
Database
Admin
Public invitation renderer

Do not put everything into one giant component/file.

Use reusable components.

Use reusable API services.

Use environment variables.

Create clear folders.

---

# 32. ERROR HANDLING

Create proper:

404 page
500 page
Unauthorized page
Forbidden page
Network error state
Empty state
Loading state

Show user-friendly Uzbek messages.

Do not expose raw server errors to customers.

---

# 33. ADMIN UX

Admin panel must be fast.

Use:

Tables
Filters
Search
Pagination
Modals
Drawers
Status badges
Confirmation dialogs
Toast notifications

Dangerous actions such as Delete must require confirmation.

---

# 34. DEMO DATA

Create realistic seed data.

Example templates:

Luxury Gold
Royal Wedding
Minimal White
Floral Romance
Traditional Uzbek
Islamic Elegance

Create several demo orders.

Create demo customers.

Create demo invitations.

---

# 35. IMPORTANT BUSINESS RULES

1. Customer cannot access another customer's private order.

2. Every invitation must have a unique slug.

3. Only paid/approved orders can be published.

4. Admin can unpublish an invitation.

5. Cancelled orders cannot be published.

6. Deleted orders should preferably be soft-deleted.

7. Template deletion should not break existing invitations.

8. Existing invitations must preserve their template version.

9. Customer data must be protected.

10. Admin actions must be recorded in audit logs.

---

# 36. TEMPLATE VERSIONING

This is very important.

If template #10 is updated later, existing invitations should NOT suddenly change.

Therefore implement template versions.

Example:

Template:

Luxury Gold

Version 1
Version 2
Version 3

An existing invitation stays connected to its original template version unless admin explicitly updates it.

---

# 37. URL STRUCTURE

Public:

/
/templates
/templates/:slug
/pricing
/how-it-works
/faq
/contact
/order
/track-order
/i/:slug

Admin:

/admin/login
/admin
/admin/orders
/admin/orders/:id
/admin/customers
/admin/customers/:id
/admin/templates
/admin/templates/new
/admin/templates/:id
/admin/invitations
/admin/payments
/admin/media
/admin/analytics
/admin/settings

---

# 38. API STRUCTURE

Create clean REST API or equivalent.

Example:

POST /api/auth/login

GET /api/templates

GET /api/templates/:slug

POST /api/orders

GET /api/orders/:id

POST /api/payments

GET /api/invitations/:slug

POST /api/rsvp

Admin:

GET /api/admin/orders

GET /api/admin/orders/:id

PATCH /api/admin/orders/:id/status

POST /api/admin/templates

PATCH /api/admin/templates/:id

DELETE /api/admin/templates/:id

GET /api/admin/analytics

---

# 39. TECHNOLOGY

Choose a modern production-ready stack.

Recommended frontend:

Next.js
TypeScript
Tailwind CSS

Recommended backend:

Node.js
TypeScript
NestJS OR a clean Next.js API architecture

Database:

PostgreSQL

ORM:

Prisma

Authentication:

Secure session/JWT architecture

Storage:

S3-compatible object storage

Deployment should be prepared for:

Vercel / Cloudflare for frontend
Railway / Render / VPS for backend
Managed PostgreSQL

The architecture must remain flexible.

---

# 40. IMPORTANT: DO NOT OVERENGINEER THE FIRST VERSION

Build the MVP first.

MVP must include:

Landing page
Template catalog
Template preview
Order form
Order creation
Admin authentication
Admin dashboard
Admin order management
Template management
Customer management
Invitation generation
Public invitation page
Unique invitation URL
Basic payment architecture
RSVP
Map
Music
Gallery
Responsive design

Do NOT initially build:

Mobile application
Complex AI
Advanced CRM
Large marketplace
Complicated subscription system

These can come later.

---

# 41. DEVELOPMENT PROCESS

Do not generate the entire application as one giant file.

Build it systematically.

PHASE 1:

Project setup
Database
Authentication
Base UI
Routing

PHASE 2:

Landing page
Template catalog
Template preview

PHASE 3:

Order system
Database models
Order form

PHASE 4:

Admin panel
Dashboard
Orders
Customers

PHASE 5:

Template engine
Invitation generator

PHASE 6:

Public invitation pages

PHASE 7:

Payments

PHASE 8:

Notifications

PHASE 9:

SEO
Performance
Security

PHASE 10:

Testing
Bug fixing
Production preparation

---

# 42. CODE QUALITY

Write clean production-quality code.

Use:

TypeScript strict mode
Reusable components
Reusable hooks/services
Validation schemas
Proper error handling
Strong typing
Meaningful names
Comments only where useful

Do not use:

any everywhere
duplicate code
hard-coded customer data
hard-coded secrets
fake APIs
fake payment success
placeholder logic presented as complete functionality

---

# 43. FINAL REQUIREMENT

The final application must feel like a real startup product.

A customer should be able to:

1. Open VIMORA
2. Browse designs
3. Choose a design
4. Enter wedding information
5. Submit an order
6. Complete payment when payment integration is configured
7. Admin receives the order
8. Admin processes the order
9. System generates an invitation
10. Customer receives a unique URL
11. Customer shares it through Telegram/WhatsApp
12. Guests open the invitation on their phones
13. Guests can RSVP
14. Admin can see RSVP responses

Build the application with scalability in mind.

The platform must be ready to evolve into a larger Uzbek digital events platform in the future.

IMPORTANT:

Before writing code, first inspect the existing project structure if one exists.

Do not unnecessarily delete existing working code.

If the project is empty, initialize the complete architecture.

When implementing each phase, make sure the application remains runnable.

After every major phase, verify that there are no TypeScript, build, routing, database, or runtime errors.

Do not stop at creating UI mockups.

Implement real functionality, real database models, real API communication, real authentication, real order flow, and a working admin panel.

The final result should be production-oriented, responsive, secure, and visually premium.
