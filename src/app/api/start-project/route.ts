
import { NextResponse } from "next/server";
import { ProxyAgent, setGlobalDispatcher } from "undici";

export const runtime = "nodejs";

const proxyUrl = process.env.HUBSPOT_PROXY_URL;

if (proxyUrl) {
  setGlobalDispatcher(new ProxyAgent(proxyUrl));
}

type ProjectFormData = {
  name?: string;
  email?: string;
  company?: string;
  projectType?: string;
  services?: string[];
  description?: string;
  budget?: string;
  timeline?: string;
  extra?: string;
};

async function readHubSpotResponse(response: Response) {
  const text = await response.text();

  try {
    return text ? JSON.parse(text) : {};
  } catch {
    console.error("HubSpot returned non-JSON response:", {
      status: response.status,
      body: text.slice(0, 500),
    });

    throw new Error("HubSpot returned an unexpected response.");
  }
}

export async function POST(request: Request) {
  try {
    const serviceKey = process.env.HUBSPOT_SERVICE_KEY;

    if (!serviceKey) {
      return NextResponse.json(
        { error: "HubSpot configuration is missing." },
        { status: 500 }
      );
    }

    const data: ProjectFormData = await request.json();

    const name = data.name?.trim();
    const email = data.email?.trim().toLowerCase();
    const company = data.company?.trim();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const nameParts = name.split(/\s+/);
    const firstname = nameParts[0];
    const lastname = nameParts.slice(1).join(" ");

    const headers = {
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
    };

    // 1. Save or update Contact
    const contactProperties = {
      email,
      firstname,
      lastname,
      ...(company ? { company } : {}),
    };

    const contactUrl =
      `https://api.hubapi.com/crm/v3/objects/contacts/${encodeURIComponent(email)}?idProperty=email`;

    let contactResponse = await fetch(contactUrl, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ properties: contactProperties }),
      cache: "no-store",
    });

    if (contactResponse.status === 404) {
      contactResponse = await fetch(
        "https://api.hubapi.com/crm/v3/objects/contacts",
        {
          method: "POST",
          headers,
          body: JSON.stringify({ properties: contactProperties }),
          cache: "no-store",
        }
      );
    }

    const contactResult = await readHubSpotResponse(contactResponse);

    if (!contactResponse.ok || !contactResult.id) {
      console.error("HubSpot contact save failed:", {
        status: contactResponse.status,
        result: contactResult,
      });

      return NextResponse.json(
        { error: "Could not save the contact in HubSpot." },
        { status: 502 }
      );
    }

    const contactId = contactResult.id;

    // 2. Prepare project details
    const projectType = data.projectType?.trim() || "Not specified";
    const services = Array.isArray(data.services)
      ? data.services.join(", ")
      : "";

    const projectDescription = [
      `Client: ${name}`,
      `Email: ${email}`,
      `Company: ${company || "Not specified"}`,
      `Project type: ${projectType}`,
      `Services: ${services || "Not specified"}`,
      `Project description: ${data.description?.trim() || "Not provided"}`,
      `Budget: ${data.budget?.trim() || "Not specified"}`,
      `Timeline: ${data.timeline?.trim() || "Not specified"}`,
      `Additional information: ${data.extra?.trim() || "None"}`,
    ].join("\n");

    // 3. Create Deal in New Inquiry stage
   const dealProperties = {
  dealname: `${name} — ${projectType}`,
  pipeline: "default",
  dealstage: "6688784605",

  description: projectDescription,

  lead_source: "Pixel Project website",
  client_lead_status: "new_inquiry",

  program_scope_summary:
    data.description?.trim() || services || projectType,

  project_budget_range: data.budget?.trim() || "",
  project_timeline: data.timeline?.trim() || "",
};

    const dealResponse = await fetch(
      "https://api.hubapi.com/crm/v3/objects/deals",
      {
        method: "POST",
        headers,
        body: JSON.stringify({ properties: dealProperties }),
        cache: "no-store",
      }
    );

    const dealResult = await readHubSpotResponse(dealResponse);

    if (!dealResponse.ok || !dealResult.id) {
      console.error("HubSpot deal creation failed:", {
        status: dealResponse.status,
        result: dealResult,
      });

      return NextResponse.json(
        {
          error:
            "Contact was saved, but the project deal could not be created.",
        },
        { status: 502 }
      );
    }

    const dealId = dealResult.id;

    // 4. Associate Deal with Contact
    const associationResponse = await fetch(
      `https://api.hubapi.com/crm/v4/objects/deals/${dealId}/associations/default/contacts/${contactId}`,
      {
        method: "PUT",
        headers,
        cache: "no-store",
      }
    );

    if (!associationResponse.ok) {
      const associationResult =
        await readHubSpotResponse(associationResponse);

      console.error("HubSpot deal association failed:", {
        status: associationResponse.status,
        result: associationResult,
        dealId,
        contactId,
      });

      return NextResponse.json(
        {
          error:
            "The deal was created, but could not be associated with the contact.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Project inquiry saved successfully.",
      contactId,
      dealId,
    });
  } catch (error) {
    console.error("Start project API error:", error);

    return NextResponse.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
