export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2";
  };
  public: {
    Tables: {
      generations: {
        Row: {
          audio_path: string | null;
          cost_usd: number | null;
          created_at: string | null;
          error: string | null;
          generation_id: string | null;
          id: string;
          model: string | null;
          project_id: string;
          script: string;
          seconds: number | null;
          status: Database["public"]["Enums"]["generation_status"];
          turns: Json | null;
          user_id: string;
          voice: string;
        };
        ComputedFields: never;
        Insert: {
          audio_path?: string | null;
          cost_usd?: number | null;
          created_at?: string | null;
          error?: string | null;
          generation_id?: string | null;
          id?: string;
          model?: string | null;
          project_id: string;
          script: string;
          seconds?: number | null;
          status?: Database["public"]["Enums"]["generation_status"];
          turns?: Json | null;
          user_id: string;
          voice: string;
        };
        Update: {
          audio_path?: string | null;
          cost_usd?: number | null;
          created_at?: string | null;
          error?: string | null;
          generation_id?: string | null;
          id?: string;
          model?: string | null;
          project_id?: string;
          script?: string;
          seconds?: number | null;
          status?: Database["public"]["Enums"]["generation_status"];
          turns?: Json | null;
          user_id?: string;
          voice?: string;
        };
        Relationships: [
          {
            foreignKeyName: "generations_project_id_fkey";
            columns: ["project_id"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "generations_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["clerk_id"];
          },
        ];
      };
      messages: {
        Row: {
          content: string;
          created_at: string | null;
          id: string;
          project_id: string;
          role: Database["public"]["Enums"]["message_role"];
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          content: string;
          created_at?: string | null;
          id?: string;
          project_id: string;
          role: Database["public"]["Enums"]["message_role"];
          user_id: string;
        };
        Update: {
          content?: string;
          created_at?: string | null;
          id?: string;
          project_id?: string;
          role?: Database["public"]["Enums"]["message_role"];
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "messages_project_id_fkey";
            columns: ["project_id"];
            isOneToOne: false;
            referencedRelation: "projects";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "messages_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["clerk_id"];
          },
        ];
      };
      projects: {
        Row: {
          approved_at: string | null;
          brief: string;
          created_at: string | null;
          format: Database["public"]["Enums"]["project_format"];
          id: string;
          revision: number;
          script: string;
          speakers: number;
          status: Database["public"]["Enums"]["project_status"];
          target_seconds: number;
          title: string;
          turns: Json | null;
          updated_at: string | null;
          user_id: string;
          word_count: number;
        };
        ComputedFields: never;
        Insert: {
          approved_at?: string | null;
          brief?: string;
          created_at?: string | null;
          format?: Database["public"]["Enums"]["project_format"];
          id?: string;
          revision?: number;
          script?: string;
          speakers?: number;
          status?: Database["public"]["Enums"]["project_status"];
          target_seconds?: number;
          title?: string;
          turns?: Json | null;
          updated_at?: string | null;
          user_id: string;
          word_count?: number;
        };
        Update: {
          approved_at?: string | null;
          brief?: string;
          created_at?: string | null;
          format?: Database["public"]["Enums"]["project_format"];
          id?: string;
          revision?: number;
          script?: string;
          speakers?: number;
          status?: Database["public"]["Enums"]["project_status"];
          target_seconds?: number;
          title?: string;
          turns?: Json | null;
          updated_at?: string | null;
          user_id?: string;
          word_count?: number;
        };
        Relationships: [
          {
            foreignKeyName: "projects_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["clerk_id"];
          },
        ];
      };
      usage_events: {
        Row: {
          cost_usd: number;
          created_at: string | null;
          id: string;
          kind: Database["public"]["Enums"]["usage_kind"];
          model: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          cost_usd?: number;
          created_at?: string | null;
          id?: string;
          kind: Database["public"]["Enums"]["usage_kind"];
          model?: string | null;
          user_id: string;
        };
        Update: {
          cost_usd?: number;
          created_at?: string | null;
          id?: string;
          kind?: Database["public"]["Enums"]["usage_kind"];
          model?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "usage_events_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["clerk_id"];
          },
        ];
      };
      users: {
        Row: {
          clerk_id: string;
          created_at: string | null;
          email: string;
          image_url: string | null;
          name: string | null;
        };
        ComputedFields: never;
        Insert: {
          clerk_id: string;
          created_at?: string | null;
          email: string;
          image_url?: string | null;
          name?: string | null;
        };
        Update: {
          clerk_id?: string;
          created_at?: string | null;
          email?: string;
          image_url?: string | null;
          name?: string | null;
        };
        Relationships: [];
      };
      voices: {
        Row: {
          clip_path: string | null;
          color: string | null;
          created_at: string | null;
          fish_voice_id: string | null;
          id: string;
          name: string;
          photo_path: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          clip_path?: string | null;
          color?: string | null;
          created_at?: string | null;
          fish_voice_id?: string | null;
          id?: string;
          name: string;
          photo_path?: string | null;
          user_id: string;
        };
        Update: {
          clip_path?: string | null;
          color?: string | null;
          created_at?: string | null;
          fish_voice_id?: string | null;
          id?: string;
          name?: string;
          photo_path?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "voices_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["clerk_id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      generation_status: "PENDING" | "RUNNING" | "DONE" | "FAILED";
      message_role: "user" | "assistant";
      project_format:
        "SHORT" | "EXPLAINER" | "NARRATION" | "STORY" | "AD" | "PODCAST_INTRO";
      project_status: "DRAFT" | "APPROVED";
      usage_kind: "CHAT" | "TTS" | "CLONE";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      generation_status: ["PENDING", "RUNNING", "DONE", "FAILED"],
      message_role: ["user", "assistant"],
      project_format: [
        "SHORT",
        "EXPLAINER",
        "NARRATION",
        "STORY",
        "AD",
        "PODCAST_INTRO",
      ],
      project_status: ["DRAFT", "APPROVED"],
      usage_kind: ["CHAT", "TTS", "CLONE"],
    },
  },
} as const;
