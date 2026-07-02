export interface ClaimResponseData {
  data: {
    statusCode: number;
    message: string;
    data: PaginatedData<ClaimData>;
  };
}

export interface PaginatedData<T> {
  data: T[];
  totalCount: number;
  totalPages: number;
  page: number;
  limit: number;
}

export interface ClaimData {
  _id: string;
  name: string;
  email: string;
  phone: string;
  wallet?: string;
  createdAt: string;
  updatedAt: string;
  locale: string;
  __v: number;
}
