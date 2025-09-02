const API_ENDPOINTS = {
  REGISTER: "/auth/register",
    // LOGIN: "/api/auth/login", laraval api url
    LOGIN: "/auth/login",
      // EMAIL_VERIFY: "/api/auth/login/verify",   laraval api url
      EMAIL_VERIFY: "/auth/verify",
      FORGET_PASSWORD: "/auth/forgot-password",
      RESET_PASSWORD: "/auth/reset-password",
      RESEND_OTP: "/auth/resend-otp",
      // API_SERVICE_DATA: (category: string) => `/api/auth/api-services?category=${category}`,
      API_SERVICE_DATA: (category: string) => `/api-service?name=${category}`,
      // API_SERVICE_DROPDOWN: "/api/auth/api-services/categories",
      API_SERVICE_DROPDOWN: "/categories ",
      // SANDBOX_POST_API: "/api/auth/sandbox/verify",
      SANDBOX_POST_API: "/sandbox",
      SANDBOX_CATEGORY: "/sandbox/categories",
      SANDBOX_SEARCH: "/sandbox/search",
     SANDBOX_SUBCATEGORY: (categoryId: string) => `/sandbox/services/${categoryId}`,
      SUBSCRIBE_STATUS: "/api-service/subscribe",
      ISSUE_STORE: "/issue/store",
      REPORT_GET: "/reports",
      REPORT_POST: "/reports",
      REPORT_DOWNLOAD: (id: string) => `/reports/${id}/download`,
      API_SERVICE_USER: (userId: string) => `/api-service/user/${userId}`,
getSubscribedServices: (userId: string, page: number) => `/api-service/subscribed-services?userId=${userId}&page=${page}&limit=10`,
getPlanHistory: (userId: string,page: number ) =>  `/plan-history?userId=${userId}&page=${page}&limit=10`,
GET_CURRENTLY_ACTIVE_PLAN: (userId: string) => `/plan-history/active/${userId}`,
    
  };
  
  export default API_ENDPOINTS;