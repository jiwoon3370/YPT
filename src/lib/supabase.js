import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zbrvscouyfpnxbliyoea.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpicnZzY291eWZwbnhibGl5b2VhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4NjM2MTYsImV4cCI6MjA4ODQzOTYxNn0.G8gw2KyKpw1tOZshCVZIeX-xJ4BmPrRS9uX2YAfywTU'

export const supabase = createClient(supabaseUrl, supabaseKey)