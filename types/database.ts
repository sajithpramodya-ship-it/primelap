// AUTO-GENERATED from the live PRIME LAP Supabase project (esxhexvvnirtauccztdc).
// Regenerate with: supabase gen types typescript --project-id esxhexvvnirtauccztdc > types/database.ts
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      addresses: {
        Row: {
          city: string
          created_at: string
          full_name: string
          id: string
          is_default: boolean
          line1: string
          line2: string | null
          phone: string
          postal_code: string | null
          province: string | null
          user_id: string
        }
        Insert: {
          city: string
          created_at?: string
          full_name: string
          id?: string
          is_default?: boolean
          line1: string
          line2?: string | null
          phone: string
          postal_code?: string | null
          province?: string | null
          user_id: string
        }
        Update: {
          city?: string
          created_at?: string
          full_name?: string
          id?: string
          is_default?: boolean
          line1?: string
          line2?: string | null
          phone?: string
          postal_code?: string | null
          province?: string | null
          user_id?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          entity: string | null
          entity_id: string | null
          id: string
          new_value: Json | null
          old_value: Json | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          new_value?: Json | null
          old_value?: Json | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          entity?: string | null
          entity_id?: string | null
          id?: string
          new_value?: Json | null
          old_value?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      brands: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          slug: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          slug?: string
        }
        Relationships: []
      }
      cart_items: {
        Row: {
          cart_id: string
          created_at: string
          id: string
          product_id: string
          quantity: number
        }
        Insert: {
          cart_id: string
          created_at?: string
          id?: string
          product_id: string
          quantity?: number
        }
        Update: {
          cart_id?: string
          created_at?: string
          id?: string
          product_id?: string
          quantity?: number
        }
        Relationships: []
      }
      carts: {
        Row: {
          created_at: string
          id: string
          session_id: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          session_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          session_id?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          slug: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          slug?: string
        }
        Relationships: []
      }
      coupons: {
        Row: {
          code: string
          created_at: string
          customer_usage_limit: number | null
          ends_at: string | null
          id: string
          is_active: boolean
          max_discount: number | null
          min_order_value: number | null
          starts_at: string | null
          type: string
          usage_count: number
          usage_limit: number | null
          value: number
        }
        Insert: {
          code: string
          created_at?: string
          customer_usage_limit?: number | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          max_discount?: number | null
          min_order_value?: number | null
          starts_at?: string | null
          type: string
          usage_count?: number
          usage_limit?: number | null
          value: number
        }
        Update: {
          code?: string
          created_at?: string
          customer_usage_limit?: number | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          max_discount?: number | null
          min_order_value?: number | null
          starts_at?: string | null
          type?: string
          usage_count?: number
          usage_limit?: number | null
          value?: number
        }
        Relationships: []
      }
      inventory: {
        Row: {
          id: string
          low_stock_threshold: number
          product_id: string
          quantity_available: number
          quantity_reserved: number
          updated_at: string
        }
        Insert: {
          id?: string
          low_stock_threshold?: number
          product_id: string
          quantity_available?: number
          quantity_reserved?: number
          updated_at?: string
        }
        Update: {
          id?: string
          low_stock_threshold?: number
          product_id?: string
          quantity_available?: number
          quantity_reserved?: number
          updated_at?: string
        }
        Relationships: []
      }
      inventory_movements: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          note: string | null
          product_id: string
          quantity: number
          type: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          product_id: string
          quantity: number
          type: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          note?: string | null
          product_id?: string
          quantity?: number
          type?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          id: string
          line_total: number
          order_id: string
          product_id: string | null
          product_name: string
          product_sku: string
          quantity: number
          unit_price: number
        }
        Insert: {
          id?: string
          line_total: number
          order_id: string
          product_id?: string | null
          product_name: string
          product_sku: string
          quantity: number
          unit_price: number
        }
        Update: {
          id?: string
          line_total?: number
          order_id?: string
          product_id?: string | null
          product_name?: string
          product_sku?: string
          quantity?: number
          unit_price?: number
        }
        Relationships: []
      }
      orders: {
        Row: {
          coupon_code: string | null
          created_at: string
          customer_email: string
          customer_name: string
          customer_phone: string
          discount_total: number
          grand_total: number
          id: string
          internal_notes: string | null
          notes: string | null
          order_number: string
          shipping_address: Json
          shipping_total: number
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          tax_total: number
          updated_at: string
          user_id: string | null
        }
        Insert: {
          coupon_code?: string | null
          created_at?: string
          customer_email: string
          customer_name: string
          customer_phone: string
          discount_total?: number
          grand_total: number
          id?: string
          internal_notes?: string | null
          notes?: string | null
          order_number: string
          shipping_address: Json
          shipping_total?: number
          status?: Database["public"]["Enums"]["order_status"]
          subtotal: number
          tax_total?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          coupon_code?: string | null
          created_at?: string
          customer_email?: string
          customer_name?: string
          customer_phone?: string
          discount_total?: number
          grand_total?: number
          id?: string
          internal_notes?: string | null
          notes?: string | null
          order_number?: string
          shipping_address?: Json
          shipping_total?: number
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          tax_total?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      payment_providers: {
        Row: {
          config: Json
          id: string
          is_configured: boolean
          is_enabled: boolean
          name: string
          updated_at: string
        }
        Insert: {
          config?: Json
          id: string
          is_configured?: boolean
          is_enabled?: boolean
          name: string
          updated_at?: string
        }
        Update: {
          config?: Json
          id?: string
          is_configured?: boolean
          is_enabled?: boolean
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      payment_transactions: {
        Row: {
          created_at: string
          id: string
          payment_id: string
          provider_reference: string | null
          raw_response: Json | null
          status: Database["public"]["Enums"]["payment_status"]
        }
        Insert: {
          created_at?: string
          id?: string
          payment_id: string
          provider_reference?: string | null
          raw_response?: Json | null
          status: Database["public"]["Enums"]["payment_status"]
        }
        Update: {
          created_at?: string
          id?: string
          payment_id?: string
          provider_reference?: string | null
          raw_response?: Json | null
          status?: Database["public"]["Enums"]["payment_status"]
        }
        Relationships: []
      }
      payment_webhooks: {
        Row: {
          created_at: string
          event_type: string | null
          id: string
          payload: Json
          processed: boolean
          provider: Database["public"]["Enums"]["payment_method"]
          signature_valid: boolean
        }
        Insert: {
          created_at?: string
          event_type?: string | null
          id?: string
          payload: Json
          processed?: boolean
          provider: Database["public"]["Enums"]["payment_method"]
          signature_valid?: boolean
        }
        Update: {
          created_at?: string
          event_type?: string | null
          id?: string
          payload?: Json
          processed?: boolean
          provider?: Database["public"]["Enums"]["payment_method"]
          signature_valid?: boolean
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          order_id: string
          provider: Database["public"]["Enums"]["payment_method"]
          status: Database["public"]["Enums"]["payment_status"]
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          order_id: string
          provider: Database["public"]["Enums"]["payment_method"]
          status?: Database["public"]["Enums"]["payment_status"]
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          order_id?: string
          provider?: Database["public"]["Enums"]["payment_method"]
          status?: Database["public"]["Enums"]["payment_status"]
          updated_at?: string
        }
        Relationships: []
      }
      product_images: {
        Row: {
          alt_text: string | null
          created_at: string
          id: string
          is_primary: boolean
          product_id: string
          sort_order: number
          url: string
        }
        Insert: {
          alt_text?: string | null
          created_at?: string
          id?: string
          is_primary?: boolean
          product_id: string
          sort_order?: number
          url: string
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          id?: string
          is_primary?: boolean
          product_id?: string
          sort_order?: number
          url?: string
        }
        Relationships: []
      }
      product_inspections: {
        Row: {
          battery_status: string | null
          bluetooth_status: string | null
          camera_status: string | null
          display_status: string | null
          hdmi_status: string | null
          id: string
          keyboard_status: string | null
          notes: string | null
          overall_score: number | null
          product_id: string
          speakers_status: string | null
          ssd_health: string | null
          thermals_status: string | null
          touchpad_status: string | null
          updated_at: string
          usb_ports_status: string | null
          wifi_status: string | null
        }
        Insert: {
          battery_status?: string | null
          bluetooth_status?: string | null
          camera_status?: string | null
          display_status?: string | null
          hdmi_status?: string | null
          id?: string
          keyboard_status?: string | null
          notes?: string | null
          overall_score?: number | null
          product_id: string
          speakers_status?: string | null
          ssd_health?: string | null
          thermals_status?: string | null
          touchpad_status?: string | null
          updated_at?: string
          usb_ports_status?: string | null
          wifi_status?: string | null
        }
        Update: {
          battery_status?: string | null
          bluetooth_status?: string | null
          camera_status?: string | null
          display_status?: string | null
          hdmi_status?: string | null
          id?: string
          keyboard_status?: string | null
          notes?: string | null
          overall_score?: number | null
          product_id?: string
          speakers_status?: string | null
          ssd_health?: string | null
          thermals_status?: string | null
          touchpad_status?: string | null
          updated_at?: string
          usb_ports_status?: string | null
          wifi_status?: string | null
        }
        Relationships: []
      }
      products: {
        Row: {
          battery_health: string | null
          brand_id: string | null
          category_id: string | null
          compare_at_price: number | null
          condition: Database["public"]["Enums"]["product_condition"]
          created_at: string
          created_by: string | null
          deleted_at: string | null
          description: string | null
          display: string | null
          graphics: string | null
          id: string
          is_featured: boolean
          name: string
          price: number
          processor: string | null
          processor_generation: string | null
          ram: string | null
          seo_description: string | null
          seo_title: string | null
          short_description: string | null
          sku: string
          slug: string
          status: Database["public"]["Enums"]["product_status"]
          storage: string | null
          updated_at: string
          updated_by: string | null
          warranty_months: number
        }
        Insert: {
          battery_health?: string | null
          brand_id?: string | null
          category_id?: string | null
          compare_at_price?: number | null
          condition?: Database["public"]["Enums"]["product_condition"]
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          description?: string | null
          display?: string | null
          graphics?: string | null
          id?: string
          is_featured?: boolean
          name: string
          price: number
          processor?: string | null
          processor_generation?: string | null
          ram?: string | null
          seo_description?: string | null
          seo_title?: string | null
          short_description?: string | null
          sku: string
          slug: string
          status?: Database["public"]["Enums"]["product_status"]
          storage?: string | null
          updated_at?: string
          updated_by?: string | null
          warranty_months?: number
        }
        Update: {
          battery_health?: string | null
          brand_id?: string | null
          category_id?: string | null
          compare_at_price?: number | null
          condition?: Database["public"]["Enums"]["product_condition"]
          created_at?: string
          created_by?: string | null
          deleted_at?: string | null
          description?: string | null
          display?: string | null
          graphics?: string | null
          id?: string
          is_featured?: boolean
          name?: string
          price?: number
          processor?: string | null
          processor_generation?: string | null
          ram?: string | null
          seo_description?: string | null
          seo_title?: string | null
          short_description?: string | null
          sku?: string
          slug?: string
          status?: Database["public"]["Enums"]["product_status"]
          storage?: string | null
          updated_at?: string
          updated_by?: string | null
          warranty_months?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string | null
          id: string
          is_active: boolean
          phone: string | null
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          is_active?: boolean
          phone?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          is_active?: boolean
          phone?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          is_approved: boolean
          is_verified_purchase: boolean
          order_id: string | null
          product_id: string
          rating: number
          title: string | null
          user_id: string | null
        }
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          is_approved?: boolean
          is_verified_purchase?: boolean
          order_id?: string | null
          product_id: string
          rating: number
          title?: string | null
          user_id?: string | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          is_approved?: boolean
          is_verified_purchase?: boolean
          order_id?: string | null
          product_id?: string
          rating?: number
          title?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      stock_alerts: {
        Row: {
          created_at: string
          email: string
          id: string
          notified: boolean
          product_id: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          notified?: boolean
          product_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          notified?: boolean
          product_id?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      wishlist_items: {
        Row: {
          created_at: string
          id: string
          product_id: string
          wishlist_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          wishlist_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          wishlist_id?: string
        }
        Relationships: []
      }
      wishlists: {
        Row: {
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_staff: { Args: never; Returns: boolean }
      is_super_admin: { Args: never; Returns: boolean }
    }
    Enums: {
      app_role:
        | "SUPER_ADMIN"
        | "ADMIN"
        | "MANAGER"
        | "INVENTORY_MANAGER"
        | "SALES_MANAGER"
        | "CUSTOMER_SUPPORT"
        | "MARKETING_MANAGER"
        | "VIEWER"
        | "CUSTOMER"
      order_status:
        | "PENDING"
        | "PAYMENT_PENDING"
        | "PAID"
        | "PROCESSING"
        | "PACKED"
        | "SHIPPED"
        | "DELIVERED"
        | "CANCELLED"
        | "REFUNDED"
      payment_method: "CARD" | "COD" | "KOKO" | "MINTPAY"
      payment_status:
        | "PENDING"
        | "PROCESSING"
        | "SUCCEEDED"
        | "FAILED"
        | "REFUNDED"
        | "CANCELLED"
      product_condition: "PRIME_A_PLUS" | "PRIME_A" | "PRIME_B" | "PRIME_C"
      product_status: "DRAFT" | "PUBLISHED" | "ARCHIVED"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"]
export type TablesInsert<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"]
export type TablesUpdate<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"]
export type Enums<T extends keyof Database["public"]["Enums"]> =
  Database["public"]["Enums"][T]
