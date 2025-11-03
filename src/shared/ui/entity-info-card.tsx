import { PropsWithChildren } from "react";

type Props = {
  title: string;
  subtitle?: string;
};

export const EntityInfoCard = ({
  title,
  subtitle,
  children,
}: PropsWithChildren<Props>) => {
  return (
    <div className="bg-white shadow-sm p-4 border rounded-lg">
      <div className="mb-2">
        <h3 className="font-semibold">{title}</h3>
        {subtitle ? <p className="text-gray-500 text-sm">{subtitle}</p> : null}
      </div>
      {children}
    </div>
  );
};
