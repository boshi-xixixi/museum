export interface Collection {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  title: string;
  emotionType: string;
  curatorNote: string;
  catalogId: string;
  closingLine: string;
  originalText: string | null;
  saveMode: string;
  exportedCount: number;
}

export interface GenerateRequest {
  text: string;
}

export interface GenerateResponse {
  success: boolean;
  data?: {
    title: string;
    emotionType: string;
    curatorNote: string;
    catalogId: string;
    closingLine: string;
  };
  error?: {
    code: string;
    message: string;
  };
}

export interface CollectionsQuery {
  page?: number;
  limit?: number;
  emotionType?: string;
  keyword?: string;
  sortBy?: "createdAt" | "title";
  sortOrder?: "asc" | "desc";
}

export interface Settings {
  apiKey: string | null;
  baseUrl: string;
  modelName: string;
  saveOriginalByDefault: boolean;
  defaultExportFormat: string;
  museumName: string;
  isConfigured: boolean;
}

export interface Stats {
  totalCollections: number;
  monthlyNew: number;
  emotionDistribution: Array<{
    emotionType: string;
    count: number;
    percentage: number;
  }>;
  weeklyTrend: Array<{
    date: string;
    count: number;
  }>;
  totalExports: number;
}
