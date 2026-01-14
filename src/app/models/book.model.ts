export interface Book {
  key: string;
  title: string;
  edition_count: number;
  cover_id: number;
  first_publish_year?: number;
  first_publish_date?: string; 
  created?: { value: string };
  subtitle: string;
  description: string | { value: string };
}
