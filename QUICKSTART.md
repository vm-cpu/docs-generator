# Quick Start Guide

Get your PDF generator up and running in 5 minutes!

## Step 1: Choose Your Pack Version

We offer two versions:

### 🚀 Simple Version (Recommended for beginners)
- **File:** `pack-simple.ts`
- **No API key required**
- **Generates HTML files that can be printed to PDF**
- **Ready to use immediately**

### 🔧 Advanced Version
- **File:** `pack.ts`
- **Supports direct PDF generation via PDFShift API**
- **Requires API authentication**
- **Best for automated workflows**

**For this guide, we'll use the Simple Version.**

## Step 2: Install the Pack

### Option A: Use Coda Pack Studio (Easiest)

1. Go to https://coda.io/packs
2. Click "Create Pack"
3. Copy the entire contents of `pack-simple.ts`
4. Paste into the Pack Studio editor
5. Click "Build" then "Install"

### Option B: Use Coda CLI

```bash
# Install Coda CLI
npm install -g @codahq/packs-sdk

# Clone this repo
git clone <repo-url>
cd docs-generator

# Install dependencies
npm install

# Upload to Coda
coda register pack-simple.ts
```

## Step 3: Set Up Your Coda Table

Create a new table in Coda with these columns:

| Column Name | Type | Example |
|------------|------|---------|
| Candidate Name | Text | John Smith |
| Company | Text | Acme Corp |
| Position | Text | Software Engineer |
| Start Date | Text | January 15, 2024 |
| Compensation | Text | $85,000/year |
| Workload | Text | Full-time |
| Cooperation Type | Text | Employment |
| Additional Perk | Text | Health insurance |
| Paid Time Off | Text | 20 days/year |
| Responsibility 1 | Text | Develop features |
| Responsibility 2 | Text | Code reviews |
| Responsibility 3 | Text | Team collaboration |
| Responsibility 4 | Text | Bug fixes |
| Responsibility 5 | Text | Documentation |
| Responsibility 6 | Text | Testing |
| **Generated Offer** | Text | *(Formula goes here)* |

## Step 4: Add the Formula

In the "Generated Offer" column, add this formula:

```
=GenerateJobOffer(
  thisRow.[Candidate Name],
  thisRow.Company,
  thisRow.Position,
  thisRow.[Start Date],
  thisRow.Compensation,
  thisRow.Workload,
  thisRow.[Cooperation Type],
  thisRow.[Additional Perk],
  thisRow.[Paid Time Off],
  thisRow.[Responsibility 1],
  thisRow.[Responsibility 2],
  thisRow.[Responsibility 3],
  thisRow.[Responsibility 4],
  thisRow.[Responsibility 5],
  thisRow.[Responsibility 6]
)
```

## Step 5: Generate Your First Document

1. Fill in a row with sample data
2. The formula will automatically generate a link
3. Click the link to open the HTML document
4. Click "Print to PDF" button in the document
5. Save as PDF using your browser's print dialog

## That's It! 🎉

You now have a working PDF generator!

## Next Steps

### Customize the Template

1. Open `pack-simple.ts`
2. Find the `JOB_OFFER_TEMPLATE` constant (around line 6)
3. Modify the HTML/CSS as needed
4. Save and re-upload to Coda

### Add More Fields

Want to add a new field like "Remote Work Policy"?

1. Add it to the template: `{{remote_work}}`
2. Add a new column in your Coda table
3. Add the parameter to the formula (see README.md for details)
4. Update your formula to include the new field

### Use the Advanced Version

Ready for automatic PDF generation?

1. Sign up at https://pdfshift.io/
2. Get your API key
3. Use `pack.ts` instead of `pack-simple.ts`
4. Configure authentication in Coda Pack settings

## Common Issues

### "Formula not found"
- Make sure the pack is installed in your workspace
- Refresh your Coda document
- Check the pack name matches exactly

### "Link doesn't work"
- Try clicking and holding to "Open in new tab"
- Some browsers may block data URIs - use Chrome or Firefox
- Check that all required fields have values

### "Document looks broken"
- Verify all column names match the formula exactly
- Check for special characters in your data
- Make sure no fields are completely empty (use "N/A" instead)

## Tips & Tricks

1. **Use a button:** Create a button column that triggers the formula for better UX
2. **Batch generate:** Use Coda's "Fill column" to generate multiple documents at once
3. **Save templates:** Create multiple template versions for different job types
4. **Add validation:** Use Coda formulas to validate required fields before generating

## Support

Need help? Check these resources:

- 📖 Full README: `README.md`
- 🔧 Coda Pack Docs: https://coda.io/packs/build/latest/
- 💬 Coda Community: https://community.coda.io/

Happy document generating! 🚀
