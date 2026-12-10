export interface Toilet {
  id: string;
  name: string;
  address: string | null;
  latitude: number;
  longitude: number;
  is_free: boolean;
  price: string | number | null;
  is_accessible: boolean;
  has_changing_table: boolean;
  comment: string | null;
  comment_created_at: string | null;
  is_approved: boolean;
  opening_hours: Record<string, string> | null;
  created_at: string;
}
