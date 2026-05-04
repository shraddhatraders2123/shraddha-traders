# **App Name**: Shraddha Traders

## Core Features:

- User Service Booking: Users can book vehicle services (e.g., Car Wash, PPF) by entering a 10-digit mobile number, which acts as their identifier.
- User Check Service Status: Users can check the status of their booked services by entering their 10-digit mobile number.
- Secure Admin Dashboard: A protected '/admin' route that allows administrators to log in using Email and Password to manage the shop's operations.
- Booking Management: Admins have full control over bookings, allowing them to view, update statuses, edit details, and delete entries within the dashboard.
- Trending Services Analytics: An integrated analytics section within the admin dashboard displaying 'Trending Services' based on booking frequency, visualized through CSS-based charts.
- Firestore Data Persistence: Utilizes Cloud Firestore to store and manage structured data for bookings (customerPhone, serviceName, vehicleType, status, createdAt) and service configurations (name, price, category).

## Style Guidelines:

- Primary color: Vibrant industrial orange (#FF8000), embodying high energy and functionality, serving as a dynamic contrast against dark backgrounds.
- Background color: A deep, subtly warm dark grey (#221D1A), providing an industrial aesthetic and strong foundation for brighter UI elements.
- Accent color: Bright, eye-catching yellow (#FFEA7A), strategically used for calls-to-action, key information highlights, and to inject vibrancy into the interface.
- All text: 'Inter' (sans-serif), selected for its modern, neutral, and highly readable qualities that align with the app's industrial and performance-oriented visual theme.
- All icons and visual assets will be created using SVG code, Lucide-React icons, or custom CSS shapes, ensuring zero reliance on traditional image files for a sleek and optimized look.
- User interface components, such as the service selection grid, mobile input field, and admin sidebar, will feature 3D effects achieved through strategic use of neumorphism and glassmorphism for depth without explicit box shadows.
- Subtle and purposeful micro-interactions and transitions will be employed to enhance user experience, especially in conjunction with the 3D visual styling, providing smooth feedback.