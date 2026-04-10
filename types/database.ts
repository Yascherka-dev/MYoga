export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          phone: string | null
          avatar_url: string | null
          role: string
          created_at: string
        }
        Insert: {
          id: string
          full_name?: string
          phone?: string | null
          avatar_url?: string | null
          role?: string
          created_at?: string
        }
        Update: {
          id?: string
          full_name?: string
          phone?: string | null
          avatar_url?: string | null
          role?: string
          created_at?: string
        }
        Relationships: []
      }
      courses: {
        Row: {
          id: string
          title: string
          description: string
          image_url: string | null
          category: string
          instructor: string
          duration_min: number
          capacity: number
          price: number
          level: string
          is_active: boolean
          created_at: string
          benefits: Array<{ icon: string; label: string }> | null
          before_tips: string[] | null
          during_steps: string[] | null
          after_tips: string[] | null
        }
        Insert: {
          id?: string
          title: string
          description?: string
          image_url?: string | null
          category: string
          instructor: string
          duration_min?: number
          capacity?: number
          price?: number
          level?: string
          is_active?: boolean
          created_at?: string
          benefits?: Array<{ icon: string; label: string }> | null
          before_tips?: string[] | null
          during_steps?: string[] | null
          after_tips?: string[] | null
        }
        Update: {
          id?: string
          title?: string
          description?: string
          image_url?: string | null
          category?: string
          instructor?: string
          duration_min?: number
          capacity?: number
          price?: number
          level?: string
          is_active?: boolean
          created_at?: string
          benefits?: Array<{ icon: string; label: string }> | null
          before_tips?: string[] | null
          during_steps?: string[] | null
          after_tips?: string[] | null
        }
        Relationships: []
      }
      sessions: {
        Row: {
          id: string
          course_id: string
          starts_at: string
          ends_at: string
          location: string
          spots_left: number
          created_at: string
        }
        Insert: {
          id?: string
          course_id: string
          starts_at: string
          ends_at: string
          location?: string
          spots_left?: number
          created_at?: string
        }
        Update: {
          id?: string
          course_id?: string
          starts_at?: string
          ends_at?: string
          location?: string
          spots_left?: number
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sessions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          }
        ]
      }
      bookings: {
        Row: {
          id: string
          session_id: string
          user_id: string
          status: string
          payment_status: string
          stripe_payment_id: string | null
          stripe_session_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          session_id: string
          user_id: string
          status?: string
          payment_status?: string
          stripe_payment_id?: string | null
          stripe_session_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          session_id?: string
          user_id?: string
          status?: string
          payment_status?: string
          stripe_payment_id?: string | null
          stripe_session_id?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      email_logs: {
        Row: {
          id: string
          user_id: string | null
          type: string
          subject: string | null
          sent_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          type: string
          subject?: string | null
          sent_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          type?: string
          subject?: string | null
          sent_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Types pratiques dérivés du schéma
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Course = Database['public']['Tables']['courses']['Row']
export type Session = Database['public']['Tables']['sessions']['Row']
export type Booking = Database['public']['Tables']['bookings']['Row']
export type EmailLog = Database['public']['Tables']['email_logs']['Row']

export type CourseInsert = Database['public']['Tables']['courses']['Insert']
export type SessionInsert = Database['public']['Tables']['sessions']['Insert']
export type BookingInsert = Database['public']['Tables']['bookings']['Insert']

// Types enrichis (jointures)
export type SessionWithCourse = Session & { course: Course }
export type BookingWithSession = Booking & { session: SessionWithCourse }
export type CourseWithSessions = Course & { sessions: Session[] }
