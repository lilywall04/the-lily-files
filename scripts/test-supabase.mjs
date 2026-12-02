console.log("Starting Supabase test...");

import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  console.error("Missing Supabase environment variables.");
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

const { data: posts, error } = await supabase
  .from("posts")
  .select("id, title, slug, status");

if (error) {
  console.error("Database connection failed:");
  console.error(error.message);
  process.exit(1);
}

console.log("Supabase connection successful!");
console.log("Visible posts:", posts.length);
console.table(posts);

const { data: draft, error: draftError } =
  await supabase
    .from("posts")
    .select("id")
    .eq("slug", "private-test-draft")
    .maybeSingle();

if (draftError || draft !== null) {
  console.error("Draft security test failed.");
  process.exit(1);
}

console.log("PASS: Private draft is not publicly visible.");

const { error: writeError } = await supabase
  .from("posts")
  .insert({
    slug: "unauthorized-write-test",
    title: "Unauthorized write test",
    category: "life",
  });

if (writeError?.code === "42501") {
  console.log("PASS: Anonymous writes are blocked.");
} else {
  console.error(
    "FAIL: Unexpected write test result.",
    writeError
  );
  process.exit(1);
}

console.log("All database tests passed!");