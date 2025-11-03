import { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { RouteErrorBoundary } from './RouteErrorBoundary';
import { paths } from './paths';

const HomePage = lazy(() => import('pages/home').then((m) => ({ default: m.HomePage })));
const NotFoundPage = lazy(() =>
  import('pages/not-found').then((m) => ({ default: m.NotFoundPage })),
);

export const router = createBrowserRouter([
  {
    path: paths.home,
    element: (
      <Suspense fallback={<div className="p-6">Loading…</div>}>
        <HomePage />
      </Suspense>
    ),
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: paths.notFound,
    element: (
      <Suspense fallback={<div className="p-6">Loading…</div>}>
        <NotFoundPage />
      </Suspense>
    ),
  },
]);
