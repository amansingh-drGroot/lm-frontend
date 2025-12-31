// Authentication Types
export interface AdminLoginRequest {
  email: string
  password: string
}

export interface CustomerLoginRequest {
  email: string
  password: string
}

export interface CustomerSignupRequest {
  name: string
  email: string
  password: string
  phone: string
}

export interface LoginResponse {
  success: boolean
  token: string
  email?: string
  name?: string
  phone?: string
  expires_in: number
}

export interface SignupResponse {
  success: boolean
  message: string
  token: string
  name: string
  phone: string
  expires_in: number
}

// Common Types
export interface ErrorResponse {
  success: false
  message: string
}

export interface SuccessResponse {
  success: boolean
  message: string
}

export interface PaginationInfo {
  page: number
  limit: number
  total: number
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  pagination: PaginationInfo
}

// Customer Types
export interface Customer {
  id: string
  name: string
  email: string
  phone?: string
  created_at?: string
  updated_at?: string
}

export interface CustomerCreateRequest {
  name: string
  email: string
  phone: string
}

export interface CustomerUpdateRequest {
  name?: string
  phone?: string
}

export interface CustomerDetailResponse {
  success: boolean
  customer: Customer
}

// Subscription Pack Types
export interface SubscriptionPack {
  id: string
  name: string
  description?: string
  sku: string
  price: number
  validity_months: number
  created_at?: string
  updated_at?: string
}

export interface SubscriptionPackCreateRequest {
  name: string
  description?: string
  sku: string
  price: number
  validity_months: number
}

export interface SubscriptionPackUpdateRequest {
  name?: string
  description?: string
  sku?: string
  price?: number
  validity_months?: number
}

export interface PackDetailResponse {
  success: boolean
  pack: SubscriptionPack
}

// Subscription Types
export type SubscriptionStatus = 'requested' | 'approved' | 'active' | 'inactive' | 'expired'

export interface Subscription {
  id: string
  customer_id: string
  pack_id: string
  status: SubscriptionStatus
  pack_name: string
  pack_sku: string
  price: number
  validity_months: number
  requested_at?: string
  approved_at?: string
  assigned_at?: string
  expires_at?: string
  deactivated_at?: string
  created_at?: string
  updated_at?: string
}

export interface SubscriptionRequest {
  sku: string
}

export interface AssignSubscriptionRequest {
  pack_id: string
}

export interface SubscriptionDetailResponse {
  id: string
  pack: PackInfo
  status: SubscriptionStatus
  assigned_at?: string
  expires_at?: string
  is_valid: boolean
}

export interface PackInfo {
  name: string
  sku: string
  price: number
  validity_months: number
}

export interface CustomerSubscriptionResponse {
  success: boolean
  subscription: SubscriptionDetailResponse
}

export interface SubscriptionHistoryItem {
  id: string
  pack_name: string
  status: SubscriptionStatus
  assigned_at?: string
  expires_at?: string
}

export interface SubscriptionHistoryResponse {
  success: boolean
  history: SubscriptionHistoryItem[]
  pagination: PaginationInfo
}

// Dashboard Types
export interface ActivityItem {
  type: string
  customer: string
  pack: string
  timestamp: string
}

export interface DashboardData {
  total_customers: number
  active_subscriptions: number
  pending_requests: number
  total_revenue: number
  recent_activities: ActivityItem[]
}

export interface DashboardResponse {
  success: boolean
  data: DashboardData
}

