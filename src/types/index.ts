export type ContentType = 'feed' | 'carousel' | 'reel' | 'story';
export type PostStatus = 'draft' | 'pending_approval' | 'approved' | 'scheduled' | 'published' | 'failed';

export interface Post {
  id: string;
  modelId: string;
  modelName: string;
  contentType: ContentType;
  caption: string;
  hashtags: string[];
  mediaUrls: string[];
  status: PostStatus;
  scheduledAt: string | null;
  publishedAt: string | null;
  igMediaId: string | null;
  createdAt: string;
}

export interface GenerateRequest {
  modelId: string;
  contentType: ContentType;
  theme?: string;
  mood?: string;
  imageUrls: string[];
}

export interface GenerateResponse {
  caption: string;
  hashtags: string[];
  suggestedTime: string;
  altText: string;
}

export interface AgencyModel {
  id: string;
  name: string;
  category: string;
  vibe: string;
  personaFile: string;
}

export interface ReelJob {
  jobId: string;
  status: 'processing' | 'completed' | 'failed';
  videoUrl?: string;
  duration?: number;
  error?: string;
}
