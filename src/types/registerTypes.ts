// types/registerTypes.ts
export interface RegisterFormData {
    [key: string]: string | boolean | undefined;
  first_name: string;
  last_name: string;
  email: string;
  phone_number: string;
  gst_no?: string; 
  pan_no?: string; 
  password: string;
  password_confirmation: string;
  role: string;
  privacy_policy_agreed: boolean;
}


export interface RegisterApiResponse {
  token?: string;
  user?: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    role_id: string;
    // aur bhi user fields agar milti hain
  };
  message?: string;
  errors?: Record<string, string[]>; // agar API validation errors deta hai
}
