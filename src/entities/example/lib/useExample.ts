import { useQuery } from '@tanstack/react-query';
import { queryKeys } from 'shared/lib/query-keys';
import { getExample } from '../api/example.api';

export const useExample = (id: string) => {
  return useQuery({
    queryKey: queryKeys.example(id),
    queryFn: () => getExample(id),
  });
};


