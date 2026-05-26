export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_notes: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note: string
          target_type: string
          target_user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note: string
          target_type: string
          target_user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string
          target_type?: string
          target_user_id?: string
        }
        Relationships: []
      }
      brand_profiles: {
        Row: {
          budget_range: string | null
          campaign_goals: string | null
          company_name: string | null
          created_at: string
          id: string
          industry: string | null
          logo_url: string | null
          preferred_tier: Database["public"]["Enums"]["influencer_tier"] | null
          status: Database["public"]["Enums"]["approval_status"]
          subscription_tier: Database["public"]["Enums"]["subscription_tier"]
          target_audience: string | null
          updated_at: string
          user_id: string
          website: string | null
        }
        Insert: {
          budget_range?: string | null
          campaign_goals?: string | null
          company_name?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          logo_url?: string | null
          preferred_tier?: Database["public"]["Enums"]["influencer_tier"] | null
          status?: Database["public"]["Enums"]["approval_status"]
          subscription_tier?: Database["public"]["Enums"]["subscription_tier"]
          target_audience?: string | null
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          budget_range?: string | null
          campaign_goals?: string | null
          company_name?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          logo_url?: string | null
          preferred_tier?: Database["public"]["Enums"]["influencer_tier"] | null
          status?: Database["public"]["Enums"]["approval_status"]
          subscription_tier?: Database["public"]["Enums"]["subscription_tier"]
          target_audience?: string | null
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      campaign_briefs: {
        Row: {
          brand_user_id: string
          budget: string | null
          created_at: string
          description: string | null
          goals: string | null
          id: string
          preferred_tier: Database["public"]["Enums"]["influencer_tier"] | null
          status: Database["public"]["Enums"]["brief_status"]
          target_audience: string | null
          title: string
          updated_at: string
        }
        Insert: {
          brand_user_id: string
          budget?: string | null
          created_at?: string
          description?: string | null
          goals?: string | null
          id?: string
          preferred_tier?: Database["public"]["Enums"]["influencer_tier"] | null
          status?: Database["public"]["Enums"]["brief_status"]
          target_audience?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          brand_user_id?: string
          budget?: string | null
          created_at?: string
          description?: string | null
          goals?: string | null
          id?: string
          preferred_tier?: Database["public"]["Enums"]["influencer_tier"] | null
          status?: Database["public"]["Enums"]["brief_status"]
          target_audience?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      campaigns: {
        Row: {
          brand_user_id: string
          brief_id: string | null
          created_at: string
          id: string
          kanban_status: Database["public"]["Enums"]["campaign_kanban"]
          notes: string | null
          proposal_id: string | null
          title: string
          updated_at: string
        }
        Insert: {
          brand_user_id: string
          brief_id?: string | null
          created_at?: string
          id?: string
          kanban_status?: Database["public"]["Enums"]["campaign_kanban"]
          notes?: string | null
          proposal_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          brand_user_id?: string
          brief_id?: string | null
          created_at?: string
          id?: string
          kanban_status?: Database["public"]["Enums"]["campaign_kanban"]
          notes?: string | null
          proposal_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_brief_id_fkey"
            columns: ["brief_id"]
            isOneToOne: false
            referencedRelation: "campaign_briefs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaigns_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      influencer_profiles: {
        Row: {
          age_group: string | null
          audience_demographics: Json | null
          availability: Database["public"]["Enums"]["availability_status"]
          bio: string | null
          collaboration_preferences: string | null
          created_at: string
          display_name: string | null
          engagement_rate: number | null
          follower_range: string | null
          id: string
          instagram_handle: string | null
          location: string | null
          media_kit_url: string | null
          niches: string[] | null
          photo_url: string | null
          status: Database["public"]["Enums"]["approval_status"]
          tiktok_handle: string | null
          updated_at: string
          user_id: string
          x_handle: string | null
          youtube_handle: string | null
        }
        Insert: {
          age_group?: string | null
          audience_demographics?: Json | null
          availability?: Database["public"]["Enums"]["availability_status"]
          bio?: string | null
          collaboration_preferences?: string | null
          created_at?: string
          display_name?: string | null
          engagement_rate?: number | null
          follower_range?: string | null
          id?: string
          instagram_handle?: string | null
          location?: string | null
          media_kit_url?: string | null
          niches?: string[] | null
          photo_url?: string | null
          status?: Database["public"]["Enums"]["approval_status"]
          tiktok_handle?: string | null
          updated_at?: string
          user_id: string
          x_handle?: string | null
          youtube_handle?: string | null
        }
        Update: {
          age_group?: string | null
          audience_demographics?: Json | null
          availability?: Database["public"]["Enums"]["availability_status"]
          bio?: string | null
          collaboration_preferences?: string | null
          created_at?: string
          display_name?: string | null
          engagement_rate?: number | null
          follower_range?: string | null
          id?: string
          instagram_handle?: string | null
          location?: string | null
          media_kit_url?: string | null
          niches?: string[] | null
          photo_url?: string | null
          status?: Database["public"]["Enums"]["approval_status"]
          tiktok_handle?: string | null
          updated_at?: string
          user_id?: string
          x_handle?: string | null
          youtube_handle?: string | null
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string
          id: string
          link: string | null
          message: string | null
          read: boolean
          title: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          link?: string | null
          message?: string | null
          read?: boolean
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          link?: string | null
          message?: string | null
          read?: boolean
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          updated_at: string
          user_id: string
          username: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          updated_at?: string
          user_id: string
          username: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          updated_at?: string
          user_id?: string
          username?: string
        }
        Relationships: []
      }
      proposal_influencers: {
        Row: {
          agency_pitch: string | null
          created_at: string
          id: string
          influencer_user_id: string
          proposal_id: string
        }
        Insert: {
          agency_pitch?: string | null
          created_at?: string
          id?: string
          influencer_user_id: string
          proposal_id: string
        }
        Update: {
          agency_pitch?: string | null
          created_at?: string
          id?: string
          influencer_user_id?: string
          proposal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_influencers_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      proposals: {
        Row: {
          brand_user_id: string
          brief_id: string
          created_at: string
          created_by: string | null
          id: string
          notes: string | null
          status: Database["public"]["Enums"]["proposal_status"]
          title: string
          updated_at: string
        }
        Insert: {
          brand_user_id: string
          brief_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          status?: Database["public"]["Enums"]["proposal_status"]
          title: string
          updated_at?: string
        }
        Update: {
          brand_user_id?: string
          brief_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          notes?: string | null
          status?: Database["public"]["Enums"]["proposal_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposals_brief_id_fkey"
            columns: ["brief_id"]
            isOneToOne: false
            referencedRelation: "campaign_briefs"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_for_username: { Args: { _username: string }; Returns: string }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_proposal_influencers: {
        Args: { _proposal_id: string }
        Returns: {
          agency_pitch: string
          bio: string
          display_name: string
          engagement_rate: number
          follower_range: string
          instagram_handle: string
          location: string
          niches: string[]
          photo_url: string
          tiktok_handle: string
          user_id: string
          x_handle: string
          youtube_handle: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      username_available: { Args: { _username: string }; Returns: boolean }
    }
    Enums: {
      app_role: "brand" | "influencer" | "admin"
      approval_status: "pending" | "approved" | "rejected"
      availability_status: "open" | "busy"
      brief_status:
        | "received"
        | "in_review"
        | "proposal_sent"
        | "in_progress"
        | "complete"
      campaign_kanban:
        | "planning"
        | "outreach"
        | "active"
        | "wrap_up"
        | "complete"
      influencer_tier: "nano" | "micro" | "macro" | "mega"
      proposal_status: "draft" | "sent" | "approved" | "declined"
      subscription_tier: "starter" | "growth" | "pro" | "elite"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["brand", "influencer", "admin"],
      approval_status: ["pending", "approved", "rejected"],
      availability_status: ["open", "busy"],
      brief_status: [
        "received",
        "in_review",
        "proposal_sent",
        "in_progress",
        "complete",
      ],
      campaign_kanban: [
        "planning",
        "outreach",
        "active",
        "wrap_up",
        "complete",
      ],
      influencer_tier: ["nano", "micro", "macro", "mega"],
      proposal_status: ["draft", "sent", "approved", "declined"],
      subscription_tier: ["starter", "growth", "pro", "elite"],
    },
  },
} as const
