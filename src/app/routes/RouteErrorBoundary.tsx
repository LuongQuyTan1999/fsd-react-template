import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

export const RouteErrorBoundary = () => {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div className="space-y-2 mx-auto p-6 max-w-3xl">
        <h1 className="font-semibold text-2xl">Oops…</h1>
        <p className="text-muted-foreground">
          {error.status} {error.statusText}
        </p>
      </div>
    );
  }

  const message = error instanceof Error ? error.message : 'Unknown error';

  return (
    <div className="space-y-2 mx-auto p-6 max-w-3xl">
      <h1 className="font-semibold text-2xl">Something went wrong</h1>
      <pre className="text-destructive text-sm whitespace-pre-wrap">{message}</pre>
    </div>
  );
};
