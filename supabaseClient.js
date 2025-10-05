import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  "https://vjadpnmrqcowwwbnbyap.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqYWRwbm1ycWNvd3d3Ym5ieWFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2NDAwMTUsImV4cCI6MjA3NTIxNjAxNX0.TcgEcpc6WQDR9wUppbXRe6EWLE_0l4wL2wJl5vIe5Go"
)

export default supabase