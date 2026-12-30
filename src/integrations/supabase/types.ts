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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      cosmetic_catalog: {
        Row: {
          config: NonNullable<Json>
          id: string
          name: string
          price: number
          rarity: string
          slot: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          id: string
          name: string
          price?: number
          rarity?: string
          slot: string
          sort_order?: number
        }
        Update: {
          config?: NonNullable<Json>
          id?: string
          name?: string
          price?: number
          rarity?: string
          slot?: string
          sort_order?: number
        }
        Relationships: []
      }
      custom_arenas: {
        Row: {
          blocks: NonNullable<Json>
          confirmed: boolean
          created_at: string
          is_official: boolean
          name: string | null
          owner_id: string
          published: boolean
          room_id: string
          spawn_points: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blocks?: NonNullable<Json>
          confirmed?: boolean
          created_at?: string
          is_official?: boolean
          name?: string | null
          owner_id: string
          published?: boolean
          room_id: string
          spawn_points?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          blocks?: NonNullable<Json>
          confirmed?: boolean
          created_at?: string
          is_official?: boolean
          name?: string | null
          owner_id?: string
          published?: boolean
          room_id?: string
          spawn_points?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      custom_cosmetics: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          id: string
          name: string
          owner_id: string
          slot: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          name: string
          owner_id: string
          slot: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          slot?: string
        }
        Relationships: []
      }
      match_history: {
        Row: {
          deaths: number
          duration_seconds: number
          ended_at: string
          id: string
          kills: number
          room_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          deaths?: number
          duration_seconds?: number
          ended_at?: string
          id?: string
          kills?: number
          room_id: string
          user_id: string
        }
        Update: {
          deaths?: number
          duration_seconds?: number
          ended_at?: string
          id?: string
          kills?: number
          room_id?: string
          user_id?: string
        }
        Relationships: []
      }
      player_cosmetics: {
        Row: {
          acquired_at: string
          item_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acquired_at?: string
          item_id: string
          user_id: string
        }
        Update: {
          acquired_at?: string
          item_id?: string
          user_id?: string
        }
        Relationships: []
      }
      player_loadout: {
        Row: {
          skin: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          skin?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          skin?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      player_stats: {
        Row: {
          deaths: number
          kills: number
          matches_played: number
          playtime_seconds: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          deaths?: number
          kills?: number
          matches_played?: number
          playtime_seconds?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          deaths?: number
          kills?: number
          matches_played?: number
          playtime_seconds?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      player_wallets: {
        Row: {
          coins: number
          last_daily: string | null
          streak: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          coins?: number
          last_daily?: string | null
          streak?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          coins?: number
          last_daily?: string | null
          streak?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          updated_at: string
          username: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id: string
          updated_at?: string
          username: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          updated_at?: string
          username?: string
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
        ComputedFields: never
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
      award_play_coins: { Args: { _amount: number }; Returns: number }
      check_username_available: {
        Args: { candidate: string }
        Returns: boolean
      }
      claim_daily_reward: { Args: Record<PropertyKey, never>; Returns: Json }
      craft_custom_cosmetic: {
        Args: { _config: Json; _name: string; _slot: string }
        Returns: Json
      }
      ensure_wallet: {
        Args: Record<PropertyKey, never>
        Returns: {
          coins: number
          last_daily: string | null
          streak: number
          updated_at: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "player_wallets"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_game_owner: { Args: { uid: string }; Returns: boolean }
      purchase_cosmetic: { Args: { _item_id: string }; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
