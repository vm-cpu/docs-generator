# Examples and Use Cases

This document provides example data and use cases for the PDF Generator Pack.

## Example 1: Tech Company Job Offer

**Scenario:** A tech startup hiring a senior software engineer

### Table Data:

| Field | Value |
|-------|-------|
| Candidate Name | Sarah Johnson |
| Company | TechFlow Solutions |
| Position | Senior Full-Stack Engineer |
| Start Date | March 1, 2024 |
| Compensation | $9,500/month + quarterly bonuses |
| Workload | Full-time, 40 hours/week, flexible hours |
| Cooperation Type | B2B Contract (renewable annually) |
| Additional Perk | MacBook Pro M3, $500 home office budget, conference budget |
| Paid Time Off | 26 days per year + public holidays |
| Responsibility 1 | Design and implement scalable microservices architecture |
| Responsibility 2 | Lead technical decisions and mentor junior developers |
| Responsibility 3 | Collaborate with product team on feature specifications |
| Responsibility 4 | Conduct code reviews and establish best practices |
| Responsibility 5 | Optimize application performance and database queries |
| Responsibility 6 | Participate in on-call rotation for production support |

### Formula:
```
=GenerateJobOffer(
  "Sarah Johnson",
  "TechFlow Solutions",
  "Senior Full-Stack Engineer",
  "March 1, 2024",
  "$9,500/month + quarterly bonuses",
  "Full-time, 40 hours/week, flexible hours",
  "B2B Contract (renewable annually)",
  "MacBook Pro M3, $500 home office budget, conference budget",
  "26 days per year + public holidays",
  "Design and implement scalable microservices architecture",
  "Lead technical decisions and mentor junior developers",
  "Collaborate with product team on feature specifications",
  "Conduct code reviews and establish best practices",
  "Optimize application performance and database queries",
  "Participate in on-call rotation for production support"
)
```

---

## Example 2: Marketing Role

**Scenario:** A marketing agency hiring a content strategist

### Table Data:

| Field | Value |
|-------|-------|
| Candidate Name | Michael Chen |
| Company | BrandCraft Agency |
| Position | Senior Content Strategist |
| Start Date | February 15, 2024 |
| Compensation | $7,200/month |
| Workload | Full-time, 40 hours/week |
| Cooperation Type | Employment Contract |
| Additional Perk | Professional development budget, gym membership |
| Paid Time Off | 22 days per year |
| Responsibility 1 | Develop and execute content strategies for major clients |
| Responsibility 2 | Manage a team of 3 content writers |
| Responsibility 3 | Analyze content performance and optimize based on metrics |
| Responsibility 4 | Collaborate with design and social media teams |
| Responsibility 5 | Present monthly reports to clients and stakeholders |
| Responsibility 6 | Stay updated on industry trends and best practices |

---

## Example 3: Part-Time Designer

**Scenario:** A design studio hiring a part-time graphic designer

### Table Data:

| Field | Value |
|-------|-------|
| Candidate Name | Emma Rodriguez |
| Company | PixelPerfect Studio |
| Position | Graphic Designer |
| Start Date | January 20, 2024 |
| Compensation | $3,800/month |
| Workload | Part-time, 20 hours/week |
| Cooperation Type | Freelance Contract |
| Additional Perk | Adobe Creative Cloud subscription |
| Paid Time Off | 10 days per year (prorated) |
| Responsibility 1 | Create visual designs for client projects |
| Responsibility 2 | Maintain brand consistency across deliverables |
| Responsibility 3 | Collaborate with the creative director |
| Responsibility 4 | Prepare files for print and digital distribution |

**Note:** When you have fewer than 6 responsibilities, the remaining fields can be left empty. The template will handle this gracefully.

---

## Example 4: Executive Position

**Scenario:** A corporation hiring a VP of Engineering

### Table Data:

| Field | Value |
|-------|-------|
| Candidate Name | Dr. James Patterson |
| Company | GlobalTech Industries |
| Position | Vice President of Engineering |
| Start Date | April 1, 2024 |
| Compensation | $18,000/month + performance bonus up to 30% |
| Workload | Full-time, executive schedule |
| Cooperation Type | Employment Contract with equity options |
| Additional Perk | Company car, executive health plan, relocation assistance |
| Paid Time Off | 30 days per year + executive time off policy |
| Responsibility 1 | Lead engineering organization of 150+ engineers across 5 locations |
| Responsibility 2 | Define technical vision and long-term technology roadmap |
| Responsibility 3 | Build and mentor engineering leadership team |
| Responsibility 4 | Drive innovation and establish engineering best practices |
| Responsibility 5 | Collaborate with C-suite on business strategy and product direction |
| Responsibility 6 | Manage $25M annual engineering budget and resource allocation |

---

## Example 5: Remote International Contractor

**Scenario:** A US company hiring a remote developer from Europe

### Table Data:

| Field | Value |
|-------|-------|
| Candidate Name | Anna Kowalski |
| Company | CloudBridge Inc. |
| Position | Backend Developer (Remote) |
| Start Date | February 1, 2024 |
| Compensation | €6,500/month |
| Workload | Full-time, 40 hours/week, overlap with US EST 10am-2pm |
| Cooperation Type | Independent Contractor Agreement |
| Additional Perk | Co-working space reimbursement, annual team meetup travel |
| Paid Time Off | Flexible time off policy |
| Responsibility 1 | Develop and maintain RESTful APIs and microservices |
| Responsibility 2 | Write comprehensive unit and integration tests |
| Responsibility 3 | Participate in daily stand-ups and sprint planning (async-friendly) |
| Responsibility 4 | Document technical specifications and API endpoints |
| Responsibility 5 | Troubleshoot production issues and implement fixes |
| Responsibility 6 | Contribute to technical discussions and architecture decisions |

---

## Using These Examples in Your Coda Table

### Quick Test Setup:

1. Copy any example data above
2. Paste into a new row in your Coda table
3. The formula will automatically generate the document
4. Click the link to view and print

### Bulk Import:

If you want to test multiple examples:

1. Create a CSV file with the example data
2. Import into Coda using "Import" button
3. Map the columns correctly
4. Apply the formula to all rows

---

## Customization Ideas

### Add Company Logo

Modify the template to include a logo:

```html
<div class="header">
    <img src="YOUR_LOGO_URL" alt="Company Logo" style="max-width: 150px; margin-bottom: 20px;">
    <div class="confidential">Personal and Confidential</div>
    ...
</div>
```

### Add Signature Section

Add at the bottom of the template:

```html
<div class="signature-section" style="margin-top: 50px;">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 60px;">
        <div>
            <div style="border-top: 2px solid #000; padding-top: 10px; margin-top: 50px;">
                <strong>Candidate Signature</strong><br>
                Date: _______________
            </div>
        </div>
        <div>
            <div style="border-top: 2px solid #000; padding-top: 10px; margin-top: 50px;">
                <strong>Company Representative</strong><br>
                Date: _______________
            </div>
        </div>
    </div>
</div>
```

### Add Terms and Conditions

Add a new section before the footer:

```html
<div class="section">
    <div class="section-title">Terms and Conditions</div>
    <div style="font-size: 12px; color: #6b7280; line-height: 1.8;">
        <p>1. This offer is contingent upon successful completion of background check.</p>
        <p>2. Employment is at-will and may be terminated by either party.</p>
        <p>3. Candidate agrees to sign NDA and non-compete agreements.</p>
        <!-- Add more terms as needed -->
    </div>
</div>
```

### Multi-Language Support

Create separate pack versions for different languages, or add a language parameter:

```typescript
const TEMPLATES = {
  en: ENGLISH_TEMPLATE,
  es: SPANISH_TEMPLATE,
  de: GERMAN_TEMPLATE,
};

// Then in your formula:
const template = TEMPLATES[language] || TEMPLATES.en;
```

---

## Advanced Use Cases

### 1. Automated Email with Attachment

Combine with Coda's automation to:
1. Generate the document when a row is added
2. Send an email to the candidate with the document attached
3. Update the row status to "Offer Sent"

### 2. Approval Workflow

Create a multi-step workflow:
1. Hiring manager fills in the data
2. Formula generates preview
3. Manager reviews and approves
4. Automation sends to candidate

### 3. Document Versioning

Track document versions by adding:
- Version number column
- Date generated column
- Generated by column
- Archive previous versions before regenerating

### 4. Batch Processing

Generate offers for multiple candidates:
1. Import bulk data from your ATS
2. Use Coda buttons to generate all at once
3. Download as a zip for distribution

---

## Tips for Best Results

1. **Consistent Formatting:** Keep date formats consistent (e.g., "March 1, 2024")
2. **Complete Data:** Fill all fields, use "N/A" for optional items
3. **Test First:** Always preview with test data before sending to candidates
4. **Proofread:** Review the generated document for accuracy
5. **Save Copies:** Keep generated PDFs in a structured folder system

---

## Need More Examples?

Check out these resources:

- **Coda Template Gallery:** Browse pre-built HR templates
- **Community Forum:** See how others are using this pack
- **Request Examples:** Open an issue with your use case

Happy hiring! 🎉
