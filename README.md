# SRET Modern Website

This is the modern, responsive website for SRET Equipment Technology, built with Next.js 14, Tailwind CSS, and Framer Motion.

## Features

- **Modern UI/UX**: Glassmorphism design, smooth animations, and responsive layout.
- **Product Catalog**: Individual pages for Entry Section, Forming, Welding, Cut-off, Finishing, and Strip Processing.
- **Dark Mode**: Fully supported light and dark themes using `next-themes`.
- **Firebase Integration**:
  - **Authentication**: User login and signup via Firebase Auth.
  - **Contact Form**: Inquiries are stored in Firestore (`contactors` collection).

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Backend**: Firebase (Auth & Firestore)

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/YOUR_USERNAME/sret-modern.git
    cd sret-modern
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Firebase**:
    - Open `src/lib/firebase.ts`.
    - Ensure your Firebase configuration keys are correct.

4.  **Run the development server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
