# PawsitiveChange : A Pet Adoption Platform


This platform enables users to sign up, log in, and manage their accounts, while shelters can easily add, update, or remove pet listings complete with images. Users can browse, search, and filter pets according to their preferences, and express interest in adoption. The system also provides real-time notifications to both shelter owners and users when interest is raised, and they can communicate seamlessly through live chat. 

---

## Features

- **User Authentication & Management**
  - Sign up, log in, and manage user accounts.
  - Secure authentication using **JWT**.
  - Forgot password functionality.
  - Login via **OTP** for quick and secure access.

- **Pet Listings & Management**
  - Shelters can add, update, and remove pet listings.
  - Upload pet images using **Cloudinary** for reliable storage.
  - Search, filter, and sort pets based on categories, breed, or other preferences.
  - Pagination support for large lists of pets.

- **Real-Time Messaging**
  - Send messages to pet owners about specific pets.
  - Receive messages in real-time using **GraphQL Subscriptions**.
  - Notifications via **Snackbar** for new messages.
  - Persistent message cache using `localStorage` to survive page reloads.

- **Responsive UI**
  - Built with **Material-UI (MUI)** for a clean and responsive interface.
  
---

## Technologies Used

- **Frontend:** React, Material-UI (MUI), React Router
- **Backend:** GraphQL
- **Database:** MongoDB
- **WebSockets:** GraphQL Subscription for real-time communication

