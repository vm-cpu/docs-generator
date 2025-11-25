# Coda PDF Generator Pack

A powerful Coda Pack that generates professional job offer documents (PDF or HTML) from table row data using customizable templates.

## Features

- 🎨 **Beautiful Job Offer Template** - Professional, modern design with clean typography
- 📄 **Multiple Output Formats** - Generate HTML or PDF documents
- 🔄 **Easy Integration** - Works seamlessly with Coda tables
- ⚡ **Fast & Reliable** - Quick document generation from row data
- 🎯 **Customizable** - Easy to modify templates for your needs

## Available Formulas

### 1. GenerateJobOfferHTML
Generates filled HTML content as a string that can be displayed or stored.

**Use case:** Preview the document or store HTML for later processing.

### 2. GenerateJobOfferPDF
Generates a PDF file using PDFShift API (requires API key).

**Use case:** Create professional PDF documents for download and printing.

**Requirements:** PDFShift API key (get one at https://pdfshift.io/)

### 3. GenerateJobOfferHTMLFile
Generates an HTML file as a downloadable data URI (no API key required).

**Use case:** Create HTML files that can be opened in a browser and printed to PDF.

**Requirements:** None - works out of the box!

## Installation

### Option 1: Install from this repository

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd docs-generator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Coda CLI (if not already installed):
   ```bash
   npm install -g @codahq/packs-sdk
   ```

4. Register your pack with Coda:
   ```bash
   coda register pack.ts
   ```

5. Follow the prompts to authenticate and upload your pack

### Option 2: Use in Coda directly

1. Go to your Coda workspace
2. Create a new Pack or use Pack Studio
3. Copy the contents of `pack.ts` into your pack
4. Publish the pack to your workspace

## Usage

### Setting up your Coda table

Create a table with the following columns (or map your existing columns):

| Column Name | Type | Description |
|------------|------|-------------|
| Candidate Name | Text | Full name of the candidate |
| Company | Text | Your company name |
| Position | Text | Job title/function |
| Start Date | Text/Date | Employment start date |
| Compensation | Text | Monthly salary information |
| Workload | Text | Work schedule (e.g., "Full-time, 40 hours/week") |
| Cooperation Type | Text | Contract type (e.g., "B2B Contract") |
| Additional Perk | Text | Benefits information |
| Paid Time Off | Text | PTO policy |
| Responsibility 1-6 | Text | Job responsibilities (up to 6) |
| Generated Document | Text/File | Output column for the document |

### Using the formulas

#### For HTML Preview:
```
=GenerateJobOfferHTML(
  [Candidate Name],
  [Company],
  [Position],
  [Start Date],
  [Compensation],
  [Workload],
  [Cooperation Type],
  [Additional Perk],
  [Paid Time Off],
  [Responsibility 1],
  [Responsibility 2],
  [Responsibility 3],
  [Responsibility 4],
  [Responsibility 5],
  [Responsibility 6]
)
```

#### For HTML File (Recommended - No API Key Required):
```
=GenerateJobOfferHTMLFile(
  [Candidate Name],
  [Company],
  [Position],
  [Start Date],
  [Compensation],
  [Workload],
  [Cooperation Type],
  [Additional Perk],
  [Paid Time Off],
  [Responsibility 1],
  [Responsibility 2],
  [Responsibility 3],
  [Responsibility 4],
  [Responsibility 5],
  [Responsibility 6]
)
```

#### For PDF File (Requires PDFShift API Key):
```
=GenerateJobOfferPDF(
  [Candidate Name],
  [Company],
  [Position],
  [Start Date],
  [Compensation],
  [Workload],
  [Cooperation Type],
  [Additional Perk],
  [Paid Time Off],
  [Responsibility 1],
  [Responsibility 2],
  [Responsibility 3],
  [Responsibility 4],
  [Responsibility 5],
  [Responsibility 6]
)
```

### Example Data

Here's an example row you can use to test:

| Field | Example Value |
|-------|--------------|
| Candidate Name | Sarah Johnson |
| Company | TechCorp Solutions |
| Position | Senior Software Engineer |
| Start Date | March 1, 2024 |
| Compensation | $8,500 + performance bonus |
| Workload | Full-time, 40 hours/week |
| Cooperation Type | B2B Contract |
| Additional Perk | MacBook Pro, home office budget |
| Paid Time Off | 26 days per year |
| Responsibility 1 | Design and implement scalable backend services |
| Responsibility 2 | Lead code reviews and mentor junior developers |
| Responsibility 3 | Collaborate with product team on feature planning |
| Responsibility 4 | Optimize database queries and API performance |
| Responsibility 5 | Participate in on-call rotation for production support |
| Responsibility 6 | Document technical decisions and system architecture |

## Customization

### Modifying the Template

To customize the job offer template:

1. Open `pack.ts`
2. Find the `JOB_OFFER_TEMPLATE` constant
3. Modify the HTML and CSS as needed
4. Keep the `{{variable_name}}` placeholders for dynamic content
5. Re-upload your pack to Coda

### Available Template Variables

The template uses these placeholders that get replaced with actual data:

- `{{candidate_name}}` - Candidate's full name
- `{{company}}` - Company name
- `{{position}}` - Job position
- `{{start_date}}` - Start date
- `{{compensation}}` - Salary information
- `{{workload}}` - Work schedule
- `{{cooperation_type}}` - Contract type
- `{{additional_perk}}` - Benefits
- `{{paid_time_off}}` - PTO policy
- `{{responsibility_1}}` through `{{responsibility_6}}` - Job duties

### Adding More Fields

To add additional fields:

1. Add the new placeholder to the HTML template (e.g., `{{new_field}}`)
2. Add a new parameter to the formula in `pack.ts`:
   ```typescript
   coda.makeParameter({
     type: coda.ParameterType.String,
     name: "newField",
     description: "Description of the new field",
   }),
   ```
3. Add the parameter to the execute function signature
4. Add the field to the `values` object with the correct key matching your placeholder

## PDF Generation Options

### Option 1: HTML File (Recommended for beginners)
- ✅ No API key required
- ✅ Works immediately
- ✅ Can be printed to PDF from any browser
- ⚠️ Requires manual print-to-PDF step

### Option 2: PDFShift API
- ✅ Automatic PDF generation
- ✅ Professional quality
- ✅ No manual steps
- ⚠️ Requires API key and authentication setup
- ⚠️ May have costs for high volume

### Option 3: Alternative PDF APIs

You can modify the pack to use other PDF generation services:

- **Puppeteer/Playwright** - Self-hosted solution
- **DocRaptor** - https://docraptor.com/
- **HTML2PDF** - https://html2pdf.com/
- **CloudConvert** - https://cloudconvert.com/

To switch services, modify the `GenerateJobOfferPDF` formula's API call section.

## Development

### Local Development Setup

```bash
# Install dependencies
npm install

# Validate the pack
npm run validate

# Execute/test the pack
npm run build

# Watch for changes
npm run watch
```

### Project Structure

```
docs-generator/
├── pack.ts           # Main pack file with formulas
├── package.json      # Dependencies and scripts
├── tsconfig.json     # TypeScript configuration
├── README.md         # This file
└── .gitignore        # Git ignore rules
```

## Troubleshooting

### "Authentication required" error
- Make sure you've set up the PDFShift API key in Coda's pack settings
- Or use `GenerateJobOfferHTMLFile` which doesn't require authentication

### Empty fields in document
- Ensure all table columns are properly mapped to formula parameters
- Check that column names match exactly (case-sensitive)
- Use empty strings for optional fields

### PDF not generating
- Verify your PDFShift API key is valid
- Check network connectivity
- Try the HTML file option as an alternative

### Formula not found
- Make sure the pack is properly installed in your Coda workspace
- Refresh your Coda document
- Check that the pack has been published

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use and modify for your needs.

## Support

For issues and questions:
- Check the troubleshooting section above
- Review Coda Pack documentation: https://coda.io/packs
- Open an issue in this repository

## Roadmap

Future enhancements planned:
- [ ] Multiple template options
- [ ] Custom template upload
- [ ] Dynamic field mapping
- [ ] Batch document generation
- [ ] Email integration
- [ ] Digital signature support
- [ ] Multi-language support

---

Made with ❤️ for the Coda community
