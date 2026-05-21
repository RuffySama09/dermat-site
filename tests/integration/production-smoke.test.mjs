import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { test } from "node:test";

const port = 3100;
const baseUrl = `http://127.0.0.1:${port}`;

async function waitForServer(url, timeoutMs = 45000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 750));
    }
  }
  throw new Error(`Server did not become ready at ${url}`);
}

test("production server serves critical pages and appointment API", async (t) => {
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      cwd: process.cwd(),
      stdio: ["ignore", "pipe", "pipe"]
    }
  );

  t.after(() => {
    server.kill();
  });

  await waitForServer(baseUrl);

  const home = await fetch(baseUrl);
  assert.equal(home.status, 200);

  const contact = await fetch(`${baseUrl}/contact`).then((response) => response.text());
  assert.match(contact, /role="combobox"/);

  const clinics = await fetch(`${baseUrl}/clinics-consultation`).then((response) => response.text());
  assert.match(clinics, /Manipal Hospitals, Malleshwaram/);
  assert.match(clinics, /Fortis Hospital, Bannerghatta Road/);
  assert.match(clinics, /Philomena/);

  const appointment = await fetch(`${baseUrl}/api/appointment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Verification Patient",
      phone: "9999999999",
      reason: "Acne treatment",
      time: "Morning, 10:00 AM - 01:00 PM",
      message: "Automated verification"
    })
  });
  assert.equal(appointment.status, 200);

  const malformed = await fetch(`${baseUrl}/api/appointment`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{bad json}"
  });
  assert.equal(malformed.status, 400);
});
