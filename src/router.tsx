import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@/layouts/RootLayout'
import { HomePage } from '@/pages/HomePage'
import { AboutPage } from '@/pages/AboutPage'
import { ServicesIndexPage } from '@/pages/services/ServicesIndexPage'
import { ServicePage } from '@/pages/services/ServicePage'
import { ResourcesPage } from '@/pages/ResourcesPage'
import { ArticlePage } from '@/pages/ArticlePage'
import { ProgrammesPage } from '@/pages/ProgrammesPage'
import { ContactPage } from '@/pages/ContactPage'
import { EnquiryPage } from '@/pages/EnquiryPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { NotFoundPage, RouteErrorPage } from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'services', element: <ServicesIndexPage /> },
      { path: 'services/:slug', element: <ServicePage /> },
      { path: 'resources', element: <ResourcesPage /> },
      { path: 'resources/:slug', element: <ArticlePage /> },
      { path: 'programmes', element: <ProgrammesPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'book-a-consultation', element: <EnquiryPage /> },
      { path: 'privacy-policy', element: <PrivacyPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
