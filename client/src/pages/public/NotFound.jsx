import Seo from '../../components/common/Seo.jsx';
import Container from '../../components/common/Container.jsx';
import Button from '../../components/common/Button.jsx';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" />
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <span className="font-display text-display-lg leading-none text-bronze">404</span>
        <h1 className="mt-4 font-display text-3xl">This page wandered off</h1>
        <p className="mt-3 max-w-sm text-taupe">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Button to="/" variant="dark" size="lg" className="mt-8">Back to Home</Button>
      </Container>
    </>
  );
}
