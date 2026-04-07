export interface Photo {
  id: string;
  url: string;
  title: string;
  date: Date;
  width: number;
  height: number;
  location?: string;
  description?: string;
  originalAlbums?: string[]; // Track albums photo was in before being deleted
  rotation?: number;
  filter?: string;
}

export interface PhotoGroup {
  date: string;
  photos: Photo[];
}