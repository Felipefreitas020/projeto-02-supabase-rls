
import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://koejrdfdthhnbvqggyst.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtvZWpyZGZkdGhobmJ2cWdneXN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEwMTQ5MTgsImV4cCI6MjA5NjU5MDkxOH0.GprY-0sRxkFYWioo8yC2yRjYXldeemcV-e4ZkwWWcyQ';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
)