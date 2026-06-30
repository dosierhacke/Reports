import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const sampleReports = [
  { title: "Fake dating profile asked for money transfer", desc: "Met someone on a dating app who claimed to be working overseas. After weeks of chatting, they asked for money to help with a travel emergency.", loss: 2500, location: "New York, USA" },
  { title: "Suspicious email claiming to be from my bank", desc: "Received an email that looked like it was from my bank, asking me to verify my account by clicking a link. The URL was slightly different from the real bank website.", loss: 0, location: "Los Angeles, USA" },
  { title: "Cryptocurrency investment platform disappeared", desc: "Invested in what appeared to be a legitimate crypto trading platform. After making a deposit, the website went offline and support stopped responding.", loss: 15000, location: "London, UK" },
  { title: "Fake Microsoft support call", desc: "Received a call from someone claiming to be from Microsoft, saying my computer had a virus. They wanted remote access to fix it.", loss: 0, location: "Chicago, USA" },
  { title: "Apartment rental listing was fake", desc: "Found a great apartment listing at a suspiciously low price. Was asked to wire a deposit to secure the place before viewing it.", loss: 1200, location: "Austin, USA" },
  { title: "Online shopping site never delivered", desc: "Ordered electronics from a website that looked legitimate. Payment was taken but order never arrived and support is unreachable.", loss: 450, location: "Miami, USA" },
  { title: "Job offer required upfront payment for equipment", desc: "Received a job offer for a remote position. They asked me to pay for equipment upfront and promised reimbursement that never came.", loss: 800, location: "Seattle, USA" },
  { title: "Fake lottery win notification", desc: "Got an email saying I won an international lottery I never entered. They wanted me to pay taxes before claiming my prize.", loss: 0, location: "Toronto, Canada" },
  { title: "Investment scheme promised high returns", desc: "Was convinced to invest in a scheme promising 20% monthly returns. Initial small returns were paid, then they asked for more investment and disappeared.", loss: 5000, location: "Sydney, Australia" },
  { title: "Romance scammer on social media", desc: "Connected with someone who claimed to be a soldier deployed overseas. After months, they asked for money to come visit.", loss: 3200, location: "Boston, USA" },
  { title: "Phishing text message from delivery company", desc: "Received a text about a package delivery failure with a link to reschedule. The link led to a fake site asking for personal info.", loss: 0, location: "Denver, USA" },
  { title: "Fake charity donation request", desc: "Donated to what appeared to be a disaster relief charity. Later found out the organization didn't exist.", loss: 100, location: "Phoenix, USA" },
  { title: "IRS impersonation phone scam", desc: "Received a call claiming to be from the IRS saying I owed back taxes and would be arrested if I didn't pay immediately.", loss: 0, location: "Dallas, USA" },
  { title: "Tech support scam pop-up", desc: "Got a pop-up saying my computer was infected and to call a number for support. They wanted payment to fix non-existent issues.", loss: 200, location: "San Francisco, USA" },
  { title: "Social media marketplace scam", desc: "Bought a product through a social media marketplace. Paid via wire transfer and never received the item.", loss: 350, location: "Atlanta, USA" },
  { title: "Fake travel booking website", desc: "Booked a vacation package at a great price. Turned out the website was a clone and my booking was never made.", loss: 2800, location: "Vancouver, Canada" },
  { title: "WhatsApp investment group scam", desc: "Added to a WhatsApp group promising crypto investment tips. The tips led to losing money on fake platforms.", loss: 4500, location: "Dublin, Ireland" },
  { title: "Fake debt collection attempt", desc: "Received calls from someone claiming to be a debt collector threatening legal action for a debt I don't owe.", loss: 0, location: "Portland, USA" },
  { title: "Scholarship scam asking for fees", desc: "Was offered a scholarship but asked to pay a processing fee upfront. The scholarship was fake.", loss: 150, location: "Minneapolis, USA" },
  { title: "Loan approval scam", desc: "Applied for a personal loan online. Was approved but asked to pay an insurance fee before receiving funds.", loss: 300, location: "Houston, USA" },
];

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get all categories
    const { data: categories, error: categoriesError } = await supabase
      .from("scam_categories")
      .select("id");

    if (categoriesError || !categories || categories.length === 0) {
      throw new Error("Failed to fetch categories");
    }

    // Generate 3-5 new reports
    const numReports = Math.floor(Math.random() * 3) + 3;
    const shuffled = [...sampleReports].sort(() => Math.random() - 0.5);
    const reportsToCreate = shuffled.slice(0, numReports);

    const createdReports = [];

    for (const report of reportsToCreate) {
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      const statuses = ["pending", "investigating", "resolved", "closed"];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

      const { data: newReport, error: insertError } = await supabase
        .from("scam_reports")
        .insert({
          category_id: randomCategory.id,
          title: report.title,
          description: report.desc,
          financial_loss: report.loss,
          location: report.location,
          status: randomStatus,
        })
        .select()
        .maybeSingle();

      if (!insertError && newReport) {
        createdReports.push(newReport);
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: `Generated ${createdReports.length} new reports`,
        reports: createdReports,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
