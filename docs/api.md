# API Documentation

## POST /api/appointment

Creates an appointment request response for the booking flow.

### Request Body

```json
{
  "name": "Patient Name",
  "phone": "9999999999",
  "reason": "Acne treatment",
  "time": "Morning, 10:00 AM - 01:00 PM",
  "message": "Optional notes"
}
```

### Validation

- `name` is required.
- `phone` is required.
- malformed JSON returns `400`.
- missing required fields return `400`.

### Success Response

```json
{
  "ok": true,
  "message": "Appointment request received.",
  "submittedAt": "2026-05-21T00:00:00.000Z",
  "request": {
    "name": "Patient Name",
    "phone": "9999999999",
    "reason": "Acne treatment",
    "time": "Morning, 10:00 AM - 01:00 PM",
    "message": "Optional notes"
  }
}
```

### Production Integration Notes

The current route is intentionally simple and deterministic. Before public launch, connect it to one of:

- verified clinic email
- hospital CRM
- Sanity document creation
- queue-backed notification service

Do not store sensitive medical details without a privacy and retention policy.
