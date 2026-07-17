import { Button } from '@tupside/ui';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="max-w-2xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">Tupside</h1>
        <p className="mt-4 text-lg text-gray-600">
          Enterprise music distribution, publishing, licensing, marketing, playlisting, analytics,
          and artist management.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button variant="primary" size="lg">
            Get Started
          </Button>
          <Button variant="secondary" size="lg">
            Learn More
          </Button>
        </div>
      </div>
    </main>
  );
}
