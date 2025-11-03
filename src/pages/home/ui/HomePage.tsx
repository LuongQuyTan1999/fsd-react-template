import { Button } from "shared/ui/button";
import { EntityInfoCard } from "shared/ui/entity-info-card";
import { ExampleHero } from "widgets/example-hero";

export const HomePage = () => {
  return (
    <div className="space-y-6 mx-auto p-6 max-w-4xl">
      <h1 className="font-semibold text-2xl">FSD React Template</h1>
      <p className="text-gray-600">
        A clean starter aligning with Feature-Sliced Design.
      </p>

      <div className="gap-4 grid sm:grid-cols-2">
        <EntityInfoCard title="Features" subtitle="Where business flows live">
          <p>
            Place user-facing business logic in features/* with public API via
            index.ts.
          </p>
        </EntityInfoCard>
        <EntityInfoCard title="Entities" subtitle="Core business entities">
          <p>Place entity-specific UI, api, model, and lib in entities/*.</p>
        </EntityInfoCard>
      </div>

      <ExampleHero />

      <Button onClick={() => alert("It works!")}>Test Button</Button>
    </div>
  );
};
