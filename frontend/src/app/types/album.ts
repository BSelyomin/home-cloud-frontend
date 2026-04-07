export interface Album {
  id: string;
  name: string;
  photoIds: string[];
  coverPhotoUrl?: string;
  createdAt: Date;
  description?: string;
}