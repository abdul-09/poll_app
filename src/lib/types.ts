export interface Poll {
  id: string
  title: string
  description: string
  options: string[]
  created_at: string
  user_id: string
}

export interface Vote {
  id: string
  poll_id: string
  user_id: string
  option: string
  created_at: string
}

export interface User {
  id: string
  email: string
}