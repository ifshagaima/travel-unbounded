# Travel Unbounded

A responsive travel company website built for the Travel Unbounded Full Stack Web Developer assignment.

## Tech stack

- Next.js with **App Router**
- React
- Tailwind CSS
- Next.js Route Handler API
- MongoDB Atlas
- Mongoose
- Vercel-ready deployment

## Features

- Responsive home, destinations, about and contact pages
- Reusable Navbar, Footer, DestinationCard and BookingForm components
- Client-side enquiry validation
- Server-side enquiry validation
- `POST /api/enquiry`
- Optional `GET /api/enquiry` for viewing stored enquiries
- MongoDB persistence with automatic `createdAt`/`updatedAt` timestamps
- Loading, success and error states without `alert()`
- SEO metadata per page
- Secrets kept in `.env.local`

## Run locally

### 1. Install dependencies

```bash
npm install
```

### 2. Create `.env.local`

Create a file named `.env.local` in the project root:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
```

Do not commit this file.

### 3. Start the development server

```bash
npm run dev
```

Open http://localhost:3000

## MongoDB Atlas

Create a free MongoDB Atlas cluster and database user, then copy the connection string into `MONGODB_URI`.

The API creates an `enquiries` collection automatically when the first enquiry is submitted.

## API

### POST `/api/enquiry`

Accepts:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+91 9876543210",
  "destination": "Kerala Backwaters",
  "travelDate": "2027-01-15",
  "travelers": 2,
  "message": "We love slow travel."
}
```

Successful response:

```json
{
  "success": true,
  "message": "Thank you! Our travel expert will contact you within 24 hours.",
  "enquiryId": "..."
}
```

### GET `/api/enquiry`

Returns stored enquiries. This endpoint is included as a bonus/admin-support feature. In a production application it should be protected with authentication before exposing it publicly.

## Deployment on Vercel

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Add the environment variable:
   - `MONGODB_URI`
4. Deploy.
5. Test the live `/contact` enquiry form.
6. Verify the submitted document appears in MongoDB Atlas.

## Environment variables

`.env.example` is included as a template. Never commit real MongoDB credentials.

## Image resources

The site uses direct Unsplash image URLs for the assignment's royalty-free image requirement. Images are loaded remotely and are not stored as local copyrighted assets.

## Git practices

Recommended meaningful commits:

```text
chore: initialize Next.js travel project
feat: build responsive site layout and navigation
feat: add destination pages and cards
feat: add enquiry form validation and UX
feat: add MongoDB enquiry API
docs: add setup and deployment instructions
```
