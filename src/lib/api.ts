const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.saleszawy.com/api/v1";

type FetchOptions = RequestInit & {
  params?: Record<string, string>;
};

async function fetchApi<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
  const { params, ...init } = options;
  
  let url = `${API_BASE_URL}${endpoint}`;
  if (params) {
    const searchParams = new URLSearchParams(params);
    url += `?${searchParams.toString()}`;
  }

  const response = await fetch(url, {
    ...init,
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || `API error: ${response.statusText}`);
  }

  const json = await response.json();
  return json.data !== undefined ? json.data : json;
}

// --- Specific API Endpoints ---

export const api = {
  // Get pricing plans (with currency support)
  getPlans: (currency = "EGP") => 
    fetchApi<any[]>("/plans", { params: { currency }, next: { revalidate: 3600 } }),

  // Get published blog posts (with pagination/search)
  getPosts: (category?: string, page = 1) => 
    fetchApi<{ data: any[]; meta: any }>("/posts", { params: { ...(category && { category }), page: String(page) } }),

  // Get single post by slug
  getPostBySlug: (slug: string) => 
    fetchApi<any>(`/posts/${slug}`),

  // Get FAQs
  getFaqs: () => 
    fetchApi<any[]>("/faqs", { next: { revalidate: 86400 } }),

  // Submit a lead from the contact/demo form
  submitLead: (data: { name: string; phone: string; company_name?: string; team_size?: string }) => 
    fetchApi<{ success: boolean; message: string }>("/leads", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Test Soli AI sandbox prompt
  testSoliDemo: (message: string, business_type = "b2b") => 
    fetchApi<{ reply: string; suggested_stage: string }>("/soli-demo", {
      method: "POST",
      body: JSON.stringify({ message, business_type }),
    }),
};