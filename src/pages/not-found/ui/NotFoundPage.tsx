import { Link } from 'react-router-dom';
import { Button } from 'shared/ui/button';
import { paths } from 'app/routes/paths';

export const NotFoundPage = () => {
  return (
    <div className="space-y-4 mx-auto p-6 max-w-3xl">
      <h1 className="font-semibold text-2xl">Page not found</h1>
      <p className="text-muted-foreground">The page you’re looking for doesn’t exist.</p>
      <Button asChild>
        <Link to={paths.home}>Go home</Link>
      </Button>
    </div>
  );
};
