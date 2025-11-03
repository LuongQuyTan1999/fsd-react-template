export const paths = {
  home: '/',
  notFound: '*',
  projectDetails: '/projects/:projectId',
  customerDetails: '/customers/:customerId',
  jobDetails: '/jobs/:jobId',
  drillholeDetails: '/drillholes/:drillholeId',
} as const;

export type AppPath = (typeof paths)[keyof typeof paths];

// Helpers to build concrete paths
export const buildProjectPath = (projectId: string | number) => `/projects/${projectId}`;
export const buildCustomerPath = (customerId: string | number) => `/customers/${customerId}`;
export const buildJobPath = (jobId: string | number) => `/jobs/${jobId}`;
export const buildDrillholePath = (drillholeId: string | number) => `/drillholes/${drillholeId}`;
