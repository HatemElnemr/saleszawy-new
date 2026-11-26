export type FeatureGroup = "home" | "features";

export interface FeatureCategoryDto {
  id: number;
  group: FeatureGroup;
  name: string;
  slug: string;
  features_count: number;
}

export interface FeatureDto {
  id: number;
  group: FeatureGroup;
  category: {
    id: number;
    name: string;
    slug: string;
  };
  title: string;
  slug: string;
  summary: string | null;
  badge: string | null;
  description: string;
  points: string[];
  how_it_works: Array<{
    title: string;
    icon: string;
  }>;
  icon: string;
  cta: {
    label: string | null;
    url: string | null;
  };
}

export interface FeaturesResponse {
  categories: FeatureCategoryDto[];
  features: FeatureDto[];
}
