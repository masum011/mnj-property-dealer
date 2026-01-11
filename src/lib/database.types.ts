export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      lands: {
        Row: {
          id: string | null;
          title: string;
          description: string;
          location: string;
          city: string;
          state: string;
          price: number;
          area_sqft: number;
          area_acres: number;
          image_url: string;
          features: string[];
          status: string;
          contact_name: string;
          contact_phone: string;
          contact_email: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string | null;
          title: string;
          description: string;
          location: string;
          city: string;
          state: string;
          price: number;
          area_sqft: number;
          area_acres: number;
          image_url: string;
          features?: string[];
          status?: string;
          contact_name: string;
          contact_phone: string;
          contact_email: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string | null;
          title?: string;
          description?: string;
          location?: string;
          city?: string;
          state?: string;
          price?: number;
          area_sqft?: number;
          area_acres?: number;
          image_url?: string;
          features?: string[];
          status?: string;
          contact_name?: string;
          contact_phone?: string;
          contact_email?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      enquiries: {
        Row: {
          id: string | null;
          land_id: string | null;
          name: string;
          email: string;
          phone: string | null;
          message: string;
          created_at: string;
        };
        Insert: {
          id?: string | null;
          land_id?: string | null;
          name: string;
          email: string;
          phone?: string | null;
          message: string;
          created_at?: string;
        };
        Update: {
          id?: string | null;
          land_id?: string | null;
          name?: string;
          email?: string;
          phone?: string | null;
          message?: string;
          created_at?: string;
        };
      };
    };
  };
}
