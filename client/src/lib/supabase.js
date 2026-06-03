import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://kqvdgmmsofimtlqappda.supabase.co";

const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtxdmRnbW1zb2ZpbXRscWFwcGRhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0MjAzNDEsImV4cCI6MjA5NTk5NjM0MX0.cmbNZw-_pUx-8n5worM_nEFXrcRN3s-TsnheX8YWecc";

export const supabase = createClient(supabaseUrl, supabaseKey);