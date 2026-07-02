import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const fetchPrice = async (symbol = 'RFC') => {
  const response = await axios.get('/api/rfc-price', {
    params: {
      symbol,
    },
  });

  return response.data.data[symbol];
};

export const usePrice = (symbol?: string) => {
  return useQuery({
    queryKey: ['rfcPrice', symbol],
    queryFn: () => fetchPrice(symbol),
    staleTime: 60000, // 1 minute
  });
};
