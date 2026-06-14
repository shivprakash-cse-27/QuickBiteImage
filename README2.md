# QuickBiteImage: Complete Project Analysis & Documentation

QuickBiteImage is a modern web application designed for creators to share high-resolution visual content and for users to discover, like, bookmark, and download stock photos. It supports both **Free** and **Premium (Paid)** images, using Razorpay for payment processing and Cloudinary for media storage.

---

## 1. System Architecture

The project is structured as a decoupled client-server architecture:

```mermaid
graph TD
    Client[React SPA Frontend] <-->|HTTPS / Cookies| Server[Express.js Node Backend]
    Client <-->|OAuth Popup| Firebase[Firebase Auth Provider]
    Server <-->|ODM / Queries| MongoDB[(MongoDB Database)]
    Server <-->|Upload Stream| Cloudinary[Cloudinary Media Storage]
    Server <-->|Order Initiation| Razorpay[Razorpay Payments SDK]
    Server <-->|Transmissions| SMTP[Mail Server / NodeMailer]
```

### Technology Stack
- **Frontend**: React (Vite), Redux Toolkit (state sync), Tailwind CSS v4 (styling), Lucide React (icons), Firebase (Google/GitHub auth), Framer Motion.
- **Backend**: Node.js, Express.js, JWT (JSON Web Tokens), Cookie-Parser (secure session cookies), Multer (image uploads parsing).
- **Storage & Infrastructure**: Cloudinary (CDN-based image hosting), MongoDB Atlas (database), Razorpay (secure local payment processing).

---

## 2. Database Schema Reference

The database consists of 5 main schemas defined in MongoDB:

### A. User Schema (`user.models.js`)
Stores authentication status, credentials, and verification keys.
- `fullName` (String, required): Display name.
- `email` (String, required, unique): Login key.
- `password` (String): Bcyrpt hashed passcode (optional if authenticated via Social Sign-in).
- `mobile` (String, required): Phone contact.
- `isEmailVerified` (Boolean): Signup status flag.
- `emailOtp`, `emailOtpExpires`: OTP details for signup validation.
- `resetOtp`, `otpExpires`, `isOtpVerified`: Password recovery verification fields.
- `isCreator` (Boolean): Toggle flag if a user becomes a content seller.

### B. Creator Schema (`creator.models.js`)
Holds creator profile parameters.
- `user` (ObjectId -> User): Link to base user account.
- `username` (String, required, unique): Custom handler name.
- `profilePic` (String): Cloudinary link to avatar.
- `website` (String): Portfolio link.
- `posts` (Array -> ObjectId -> Post): Content uploaded by this creator.

### C. Post Schema (`posts.model.js`)
Represents visual posts.
- `creator` (ObjectId -> Creator): Link to content owner.
- `title` (String, required): Image title.
- `description` (String): Text description.
- `type` (String: `"free"` or `"paid"`): Content monetization.
- `amount` (Number): Price in INR (Only validated if type is `"paid"`).
- `image` (String, required): Cloudinary asset URL.
- `likes` (Number): Dynamic count of total likes.
- `likedBy` (Array -> ObjectId -> User): List of liking users.
- `savedBy` (Array -> ObjectId -> User): List of bookmarking users.
- `razorpayOrderId`, `razorpayPaymentId`: Payment reference records.

### D. Admin Schema (`admin.models.js`)
Stores administrative privileges.
- `email` (String, unique): Login identifier.
- `emailOtp`, `emailOtpExpires`: OTP verification for admin login.
- `isEmailVerified` (Boolean): Flag representing access verification status.

### E. Contact Schema (`contact.models.js`)
Receives messages from the support page.
- `name` (String), `email` (String), `subject` (String), `message` (String).

---

## 3. Core Operational Flows

### A. Authentication Flow
```
[User Signup Form] ---> (Validate Input) ---> (Hash Password) ---> (Generate OTP) ---> [Send Verification Email]
                                                                                              |
                                                                                              v
[Enter OTP Screen] <--- (Compare & Verify OTP) <--- (Check Expiration) <----------------------+
        |
        v
(Activate Account) ---> (Create JWT Token) ---> (Write HTTP-Only Secure Cookie) ---> [Redirect to Home]
```
Social log-ins (Google/GitHub) skip custom validation by executing OAuth pop-ups via **Firebase Client SDK**. Firebase verifies the credentials and returns verified email addresses to our `/api/auth/google-auth` server endpoints, which issue session tokens.

### B. Creator Profile Verification & Creation
To create posts, users upgrade their profile. A form collects a profile picture (processed via Multer, uploaded directly to Cloudinary) and a custom handle. The system updates the User model's `isCreator` field to `true`, linking the creator collection to the user.

### C. Image Publishing Flow
1. **Request**: The frontend sends a multipart payload (image file, title, description, pricing type) using an authorized cookie session.
2. **Storage**: Multer temporarily caches the image, which `uploadOnCloudinary` forwards to Cloudinary's secure media storage.
3. **Save**: A MongoDB Post entry is generated. The post ID is pushed into the corresponding Creator's `posts` array.

### D. Monetized Purchase Workflow
For premium posts (`type === "paid"`):
- The frontend requests a new Razorpay payment receipt through `/api/paid-post-download/paid-post-image-download`.
- The backend configures currency details (`INR`) and charges (`amount * 100` cents) using the **Razorpay SDK**, generating an order instance.
- The client-side Razorpay checkout handler receives this order object, opens the transaction gateway overlay, and executes verification upon completion.

---

## 4. Design Analysis: Transition to Classic UI/UX

We replaced the custom neumorphic layout with a classic UI/UX design:

| Element | Old Neumorphic Design | New Classic Design | UX Advantage |
| :--- | :--- | :--- | :--- |
| **Navbar** | Floating bubble, hides/reveals on scroll, rounded-full. | Full-width, top-fixed, crisp bottom border, stays pinned. | Clear visual stability; never overlaps headers unexpectedly. |
| **Hero Section** | Standard nature picture card containing floating tilt images. | Large high-contrast image banner, dark overlay, prominent search input. | Matches modern design expectations (like Unsplash/Pexels) and highlights search. |
| **Grid Cards** | dominant-color boundaries, details/download buttons hidden behind hovers. | Minimalist clean borderless grid cards, details footer permanently visible below the image. | **Mobile compatibility**: Users on touch screens can easily see creator info and download directly without needing desktop hovers. |
| **Detail & Profile** | Deep grey cards, inset neumorphic shadow rings, muddy contrast. | Clean white structural blocks, light borders, subtle shadows, crisp typography. | High contrast, fast reading, readable text sizes, and robust layout boundaries. |
