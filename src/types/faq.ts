export interface FaqItem {
  id?: string;
  q: string;
  a: string;
  category?: string;
}

export interface FaqApiDto {
  id: string | number;
  question: string;
  answer: string;
  category?: string;
  order?: number;
}
