# Nextgen Supabase Dashboard

A dynamic, full-stack web dashboard designed for efficient course management.

## Architectural Choices
- **Framework**: Built using Next.js App Router for optimized performance and routing.
- **Database**: Utilizes Supabase for backend services, providing fast setup and secure data handling through Row Level Security (RLS) policies.
- **Styling**: Implemented with Tailwind CSS to achieve a modern, responsive design.

## Server/Client Component Split
- The application leverages a clear distinction between static server components and interactive client components. 
- Client components (`"use client"`) are used for interactive features, such as the real-time insertion and deletion of data rows, ensuring immediate UI feedback for the user.

## Challenges Faced
- Implementing and testing RLS policies within Supabase to ensure that data access remained secure while allowing necessary CRUD operations.
- Managing state synchronization between the frontend dashboard and the Supabase database during rapid data updates.