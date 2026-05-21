const baseUrl = process.argv[2] || process.env.SITE_URL || "http://127.0.0.1:3000";

const checks = [
  { path: "/", expect: "42 Years of Trusted Dermatology" },
  { path: "/contact", expect: "Request a consultation" },
  { path: "/clinics-consultation", expect: "Manipal Hospitals, Malleshwaram" },
  { path: "/faq", expect: "Clear answers before consultation" }
];

for (const check of checks) {
  const url = new URL(check.path, baseUrl).toString();
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`);
  }
  const html = await response.text();
  if (!html.includes(check.expect)) {
    throw new Error(`${url} did not include expected text: ${check.expect}`);
  }
  console.log(`ok ${url}`);
}

const apiResponse = await fetch(new URL("/api/appointment", baseUrl), {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Healthcheck",
    phone: "9999999999",
    reason: "General dermatology consultation",
    time: "Morning, 10:00 AM - 01:00 PM",
    message: "Healthcheck request"
  })
});

if (!apiResponse.ok) {
  throw new Error(`/api/appointment returned ${apiResponse.status}`);
}

console.log("ok appointment api");
