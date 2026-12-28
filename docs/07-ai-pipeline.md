# 07 · AI Extraction Pipeline

## Goal
Turn a photo or PDF into this, reliably, on a CPU-only laptop:
```json
{
  "type": "PUC",
  "docNumber": "MH0120260012345",
  "holderName": "RAHUL SHARMA",
  "vehicleNumber": "MH12AB1234",
  "issueDate": "2026-07-10",
  "expiryDate": "2027-01-09",
  "confidence": { "type": 0.97, "expiryDate": 0.92, "docNumber": 0.85 }
}
```

## Pipeline
```mermaid
flowchart LR
    A["Decrypted file (in memory)"] --> B{"PDF?"}
    B -->|yes| C["Render pages to images (max 3)"]
    B -->|no| D["Image"]
    C --> E["OpenCV pre-process"]
    D --> E
    E --> F["PaddleOCR: lines + confidences"]
    F --> G["Rule-based hints: regex for dates, PAN, vehicle no., keywords"]
    G --> H["LLM: OCR text + hints → strict JSON"]
    H --> I["Validate: Zod schema + business rules"]
    I --> J["Score overall confidence"]
    J -->|"≥ 0.8"| K["ACTIVE + create reminders"]
    J -->|"< 0.8 or error"| L["NEEDS_REVIEW"]
```

## Step details

### 1. Pre-processing (OpenCV), in `services/ocr/app/preprocess.py`
- Resize so the longest side is about 1600 px (speed vs. accuracy)
- Convert to greyscale → detect and correct skew (deskew)
- Optional: detect the document outline and apply a perspective transform (flattens phone photos taken at an angle)
- CLAHE contrast boost, light denoise

### 2. OCR (PaddleOCR)
- `lang="en"` (most Indian documents print the key fields in English)
- Returns each line with its text, confidence and bounding box
- Lite mode: Tesseract (`OCR_ENGINE=tesseract`)

### 3. Rule-based hints, in `apps/api/src/modules/extraction/rules.ts`
Cheap and deterministic. They give the LLM hints and check its answers afterwards.
| Pattern | Regex (simplified) |
|---|---|
| Dates | `\b(\d{2})[\/\-.](\d{2})[\/\-.](\d{4})\b`, `\d{2}-[A-Za-z]{3}-\d{4}` |
| PAN | `[A-Z]{5}[0-9]{4}[A-Z]` |
| Vehicle number | `[A-Z]{2}\s?\d{1,2}\s?[A-Z]{1,3}\s?\d{4}` |
| Aadhaar | `\d{4}\s\d{4}\s\d{4}` → **keep only the last 4 digits** |
| Passport | `[A-Z][0-9]{7}` |
| Keywords | "Pollution Under Control", "Valid Upto", "Policy Period", "Date of Expiry"… |

### 4. LLM extraction, in `apps/api/src/modules/extraction/providers/`
Interface (so providers can be swapped):
```ts
interface ExtractionProvider {
  name: string;                          // "ollama:qwen2.5:3b"
  extract(input: { ocrText: string; hints: Hints; image?: Buffer }): Promise<RawExtraction>;
}
```
- **OllamaProvider** (default): `POST {OLLAMA_URL}/api/chat` with `format: <JSON schema>`, `temperature: 0`, `num_ctx: 4096`
- **GeminiProvider** (opt-in): sends the image + OCR text, structured output
- **RulesOnlyProvider** (lite mode / fallback if the LLM is unreachable)

**Prompt template (v1)**
```
You extract data from Indian identity and vehicle documents.
Given OCR text (may contain errors) and regex hints, return ONLY JSON matching the schema.
Rules:
- type must be one of: PUC, DRIVING_LICENCE, VEHICLE_RC, VEHICLE_INSURANCE, HEALTH_INSURANCE,
  PASSPORT, PAN, AADHAAR, RENT_AGREEMENT, WARRANTY, SUBSCRIPTION, OTHER
- Dates in ISO format YYYY-MM-DD. Indian documents use DD/MM/YYYY.
- expiryDate = "valid upto / valid till / date of expiry / policy end". null if not present.
- If unsure about a field, set it to null and give low confidence.
- confidence values are between 0 and 1.
OCR TEXT:
"""{ocrText}"""
HINTS: {hints}
```

### 5. Validation and scoring
- Zod parse (wrong shape → retry once, then NEEDS_REVIEW)
- Business rules: `expiryDate > issueDate`; the expiry date must appear in the regex date hints (otherwise it may be made up → confidence × 0.5); format check per type (PAN regex, etc.)
- `overall = min(conf.type, conf.expiryDate)` for types that expire; `conf.type` otherwise

## Evaluation
- `services/ocr/tests/fixtures/` and `apps/api/test/extraction/fixtures/`: **synthetic / anonymised** sample documents only, never real personal documents
- `npm run eval:extraction` reports per-field accuracy on the fixture set → target ≥ 90% for expiryDate
- Record model / prompt changes and their accuracy in `12-decisions.md`

## Performance targets (CPU, 16 GB laptop)
| Step | Target |
|---|---|
| Pre-process + OCR (1 page) | ≤ 8 s |
| LLM (qwen2.5:3b, ~600 tokens in, ~150 out) | ≤ 15 s |
| Total | ≤ 30 s |
