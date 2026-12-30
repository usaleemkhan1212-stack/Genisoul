import { Link, useRouteError } from 'react-router-dom'
import { Container, Button, Heading, Eyebrow } from '@/components/ui'
import { useSeo } from '@/hooks/useSeo'
import { routes } from '@/content/site'
import { Header } from '@/layouts/Header'
import { Footer } from '@/layouts/Footer'

function NotFoundBody({ status }: { status?: number }) {
  useSeo({ title: 'Page not found', description: 'The page you were looking for could not be found.', noIndex: true })
  return (
    <section className="flex min-h-[60vh] items-center bg-ivory py-section texture-grain">
      <Container size="narrow" className="text-center">
        <Eyebrow className="mb-5">{status ?? 404}</Eyebrow>
        <Heading as={1} size="h1">This Page Has Wandered Off.</Heading>
        <p className="mx-auto mt-6 max-w-md text-lede text-charcoal/80">
          The page you were looking for could not be found. It may have moved, or the link may be out of date.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to={routes.home} arrow>Return home</Button>
          <Link to={routes.contact} className="text-[0.95rem] font-medium text-forest underline underline-offset-4">Contact us</Link>
        </div>
      </Container>
    </section>
  )
}

/** Rendered inside RootLayout for unmatched routes. */
export function NotFoundPage() {
  return <NotFoundBody />
}

/** Router errorElement: rendered outside RootLayout, so it carries its own chrome. */
export function RouteErrorPage() {
  const error = useRouteError() as { status?: number } | undefined
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-1">
        <NotFoundBody status={error?.status} />
      </main>
      <Footer />
    </div>
  )
}
