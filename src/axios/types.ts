export interface ApiResponse<T = unknown> {
  categories: any;
  data: T;
  status?: number;
  message?: string;
}

// Avoid `any` here by using `unknown`
export type ApiParams = Record<string, string | number | boolean | undefined>;


// export interface ApiParams {
//   params?: Record<string, string | number | boolean | undefined>;
//   headers?: Record<string, string>;
//   responseType?: "json" | "blob";
// }
export interface CategoryResponse {
  categories: any[]
  data: any
  status: number
  message?: string
}
