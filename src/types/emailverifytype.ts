// types/emailverifytype.ts

export interface EmailVerifyFormData {
  email: string;
  otp: string;
}

export type EmailVerifyResponse = {
  message: string;
  token: string;
  user: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone_number: string;
    address: string | null;
    gst_no: string;
    pan_no: string;
    credit_balance: string;
    role_id: number;
    is_active: number;
    privacy_policy_agreed: number;
    client_id: string;
    company_name: string | null;
    created_at: string;
    updated_at: string;
  };
};
