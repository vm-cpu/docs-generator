# CLAUDE.md - AI Assistant Guide for Coda PDF Generator Pack

This document provides comprehensive guidance for AI assistants working with this codebase. It explains the project structure, development workflows, conventions, and best practices.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Codebase Structure](#codebase-structure)
3. [Development Setup](#development-setup)
4. [Key Technologies](#key-technologies)
5. [Code Conventions](#code-conventions)
6. [Working with Templates](#working-with-templates)
7. [Adding New Features](#adding-new-features)
8. [Testing and Validation](#testing-and-validation)
9. [Common Tasks](#common-tasks)
10. [Git Workflow](#git-workflow)
11. [Important Notes for AI Assistants](#important-notes-for-ai-assistants)

---

## Project Overview

### What This Project Does

This is a **Coda Pack** that generates professional job offer documents (PDF or HTML) from table row data using customizable templates. The pack provides formulas that can be used within Coda documents to automatically create beautifully formatted job offers.

### Purpose

- Generate professional job offer documents from structured data in Coda tables
- Support multiple output formats (HTML preview, HTML file, PDF)
- Provide customizable templates with clean, modern design
- Enable easy integration with existing HR workflows in Coda

### Key Features

- **Beautiful Job Offer Template**: Professional, modern design with clean typography
- **Multiple Output Formats**: HTML preview, downloadable HTML file, or PDF via API
- **Easy Integration**: Works seamlessly with Coda tables
- **Customizable**: Templates can be modified to match brand requirements
- **Two Versions**: Simple version (no API) and advanced version (with PDFShift API)

---

## Codebase Structure

```
docs-generator/
├── pack.ts                 # Main pack file with full functionality (PDF + HTML)
├── pack-simple.ts          # Simplified version (HTML only, no API required)
├── package.json            # Node.js dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── .gitignore             # Git ignore patterns
├── README.md              # User-facing documentation
├── CONTRIBUTING.md        # Contribution guidelines
├── QUICKSTART.md          # Quick start guide for users
├── EXAMPLES.md            # Usage examples and use cases
└── CLAUDE.md              # This file - AI assistant guide
```

### File Descriptions

#### `pack.ts` (Main Pack - ~500 lines)

The primary pack file containing:
- Pack metadata and network domain configuration
- User authentication setup for PDFShift API
- HTML template constant (`JOB_OFFER_TEMPLATE`)
- Template filling helper function
- Three formulas:
  1. `GenerateJobOfferHTML` - Returns HTML as string
  2. `GenerateJobOfferPDF` - Generates PDF via PDFShift API
  3. `GenerateJobOfferHTMLFile` - Generates downloadable HTML file

**Structure:**
```typescript
// Lines 1-11: Imports and pack setup with authentication
// Lines 14-224: HTML template with CSS styling
// Lines 226-237: Template filling helper function
// Lines 239-356: GenerateJobOfferHTML formula
// Lines 358-503: GenerateJobOfferPDF formula
// Lines 505-end: GenerateJobOfferHTMLFile formula
```

#### `pack-simple.ts` (~350 lines)

Simplified version without API dependencies:
- No authentication required
- Single formula: `GenerateJobOffer`
- Returns HTML file as data URI
- Includes "Print to PDF" button in generated HTML
- Ideal for users who don't want to set up API keys

#### Configuration Files

- **`package.json`**: Defines dependencies (`@codahq/packs-sdk`), scripts for build/validate/register, and project metadata
- **`tsconfig.json`**: TypeScript compiler settings (ES2020 target, strict mode, CommonJS modules)
- **`.gitignore`**: Excludes `node_modules/`, build artifacts, IDE files, and Coda CLI data

---

## Development Setup

### Prerequisites

```bash
# Required software
- Node.js 16 or higher
- npm (comes with Node.js)
- Git

# Recommended
- Coda CLI: npm install -g @codahq/packs-sdk
- A Coda account for testing
```

### Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd docs-generator

# Install dependencies
npm install

# Verify setup
npm run validate
```

### Available npm Scripts

| Command | Purpose | Usage |
|---------|---------|-------|
| `npm run build` | Execute/test the pack | Run after making changes |
| `npm run validate` | Validate pack syntax | Always run before commit |
| `npm run register` | Register pack with Coda | First-time setup |
| `npm run watch` | Watch mode for development | Continuous testing |

### Coda CLI Commands

```bash
# Validate pack syntax
coda validate pack.ts

# Execute/test pack locally
coda execute pack.ts

# Upload pack to Coda workspace
coda upload pack.ts

# Register new pack
coda register pack.ts

# Watch for changes
coda execute --watch pack.ts
```

---

## Key Technologies

### Coda Packs SDK

- **Version**: 1.7.0+
- **Documentation**: https://coda.io/packs/build/latest/
- **Purpose**: Framework for building Coda extensions

**Key Concepts:**
- **Pack**: The main container for formulas, actions, and sync tables
- **Formula**: A function that can be used in Coda documents
- **Parameter**: Input to a formula (typed and described)
- **Authentication**: Optional user authentication for external APIs
- **Network Domain**: Whitelist of allowed external API domains

### TypeScript

- **Version**: 5.0+
- **Configuration**: Strict mode enabled
- **Target**: ES2020
- **Module System**: CommonJS

**Important Settings:**
```json
{
  "strict": true,              // Enforce strict type checking
  "esModuleInterop": true,     // Better CommonJS interop
  "skipLibCheck": true,        // Skip lib declaration checks
  "forceConsistentCasingInFileNames": true
}
```

### PDFShift API (Optional)

- **Purpose**: Convert HTML to PDF
- **Endpoint**: `https://api.pdfshift.io/v3/convert/pdf`
- **Authentication**: Bearer token (API key)
- **Used in**: `pack.ts` only (not in `pack-simple.ts`)

---

## Code Conventions

### TypeScript Style

#### Naming Conventions

```typescript
// Constants: UPPER_SNAKE_CASE
const JOB_OFFER_TEMPLATE = `...`;

// Functions: camelCase
function fillTemplate(template: string, values: Record<string, string>): string

// Parameters: camelCase
coda.makeParameter({
  name: "candidateName",
  type: coda.ParameterType.String
})

// Pack variable: lowercase
export const pack = coda.newPack();
```

#### Type Annotations

Always include explicit types:

```typescript
// ✅ Good
function fillTemplate(template: string, values: Record<string, string>): string {
  // ...
}

// ❌ Avoid
function fillTemplate(template, values) {
  // ...
}
```

#### String Handling

```typescript
// Use template literals for multi-line strings
const HTML = `
  <div>
    <p>Content</p>
  </div>
`;

// Use split().join() for safe replacement (avoids regex issues)
filledTemplate = filledTemplate.split(placeholder).join(safeValue);
```

### HTML Template Conventions

#### Template Placeholders

Format: `{{variable_name}}`

```html
<div class="candidate-name">{{candidate_name}}</div>
<div class="detail-value">{{company}}</div>
```

**Variable Naming:**
- Use snake_case for placeholder names
- Match the camelCase parameter name but converted to snake_case
- Example: `candidateName` parameter → `{{candidate_name}}` placeholder

#### CSS Organization

The template CSS is organized into sections:

```css
/* 1. Reset and base styles */
* { margin: 0; padding: 0; box-sizing: border-box; }

/* 2. Typography and fonts */
body { font-family: 'Inter', -apple-system, ... }

/* 3. Layout components */
.header { border-bottom: 3px solid #2563eb; ... }
.details-grid { display: grid; ... }

/* 4. Detail components */
.detail-item { background: #f9fafb; ... }
.detail-label { font-size: 11px; ... }

/* 5. Content sections */
.section { margin-bottom: 35px; }
.responsibilities-list { list-style: none; }

/* 6. Footer */
.footer { margin-top: 60px; ... }

/* 7. Print styles */
@media print { body { padding: 40px; } }
```

### Formula Structure

Each formula follows this pattern:

```typescript
pack.addFormula({
  // 1. Metadata
  name: "FormulaName",
  description: "Clear description of what this does",

  // 2. Parameters array
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paramName",
      description: "What this parameter represents",
    }),
    // ... more parameters
  ],

  // 3. Result type
  resultType: coda.ValueType.String,

  // 4. Execute function
  execute: async function ([param1, param2, ...], context) {
    // 4a. Create values object
    const values = {
      template_var: param1,
      another_var: param2,
    };

    // 4b. Fill template
    const html = fillTemplate(TEMPLATE, values);

    // 4c. Return or process
    return html;
  },
});
```

---

## Working with Templates

### Template Structure

The job offer template has these main sections:

1. **Header** - Title, confidential notice, candidate name
2. **Details Grid** - 2-column grid with key information
3. **Responsibilities Section** - Bulleted list of job duties
4. **Footer** - Welcome message

### Modifying the Template

#### Adding a New Field

**Step 1: Add placeholder to HTML template**

```typescript
const JOB_OFFER_TEMPLATE = `
  ...
  <div class="detail-item">
    <div class="detail-label">Remote Work Policy</div>
    <div class="detail-value">{{remote_work}}</div>
  </div>
  ...
`;
```

**Step 2: Add parameter to formula**

```typescript
pack.addFormula({
  parameters: [
    // ... existing parameters
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "remoteWork",
      description: "Remote work policy",
    }),
  ],
  execute: async function ([candidateName, ..., remoteWork], context) {
    // ...
  }
});
```

**Step 3: Add to values mapping**

```typescript
const values = {
  candidate_name: candidateName,
  // ... other fields
  remote_work: remoteWork,
};
```

#### Styling Guidelines

- Use the Inter font family for consistency
- Primary color: `#2563eb` (blue)
- Text colors: `#111827` (dark), `#374151` (medium), `#6b7280` (light)
- Background: `#f9fafb` for subtle sections
- Border colors: `#e5e7eb`
- Maintain print-friendly styles in `@media print`

### Template Variables Reference

| Placeholder | Parameter Name | Description |
|------------|----------------|-------------|
| `{{candidate_name}}` | candidateName | Candidate's full name |
| `{{company}}` | company | Company name |
| `{{position}}` | position | Job title/function |
| `{{start_date}}` | startDate | Employment start date |
| `{{compensation}}` | compensation | Salary information |
| `{{workload}}` | workload | Work schedule |
| `{{cooperation_type}}` | cooperationType | Contract type |
| `{{additional_perk}}` | additionalPerk | Benefits |
| `{{paid_time_off}}` | paidTimeOff | PTO policy |
| `{{responsibility_1}}` to `{{responsibility_6}}` | responsibility1-6 | Job duties |

---

## Adding New Features

### Adding a New Formula

```typescript
pack.addFormula({
  name: "GenerateContractHTML",
  description: "Generates employment contract",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "employeeName",
      description: "Name of employee",
    }),
    // ... more parameters
  ],
  resultType: coda.ValueType.String,
  execute: async function ([employeeName, ...], context) {
    const values = { employee_name: employeeName };
    const html = fillTemplate(CONTRACT_TEMPLATE, values);
    return html;
  },
});
```

### Adding a New Template

1. Create template constant:

```typescript
const NEW_TEMPLATE = `<!DOCTYPE html>
<html>
  <head>...</head>
  <body>...</body>
</html>`;
```

2. Create corresponding formula(s)
3. Update documentation (README.md, EXAMPLES.md)

### Adding External API Integration

1. **Add network domain:**

```typescript
pack.addNetworkDomain("api.example.com");
```

2. **Set up authentication (if needed):**

```typescript
pack.setUserAuthentication({
  type: coda.AuthenticationType.HeaderBearerToken,
  instructionsUrl: "https://example.com/api-key",
});
```

3. **Make API call in formula:**

```typescript
const response = await context.fetcher.fetch({
  method: "POST",
  url: "https://api.example.com/endpoint",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ data: value }),
});
```

---

## Testing and Validation

### Pre-Commit Checklist

Before committing changes, always:

```bash
# 1. Validate syntax
npm run validate

# 2. Build/execute locally
npm run build

# 3. Test with sample data
# (Upload to Coda and test in a real document)

# 4. Check TypeScript compilation
npx tsc --noEmit
```

### Testing in Coda

1. **Upload the pack:**
   ```bash
   coda upload pack.ts
   ```

2. **Create test document** with sample table containing all required fields

3. **Test each formula** with:
   - Complete data (all fields filled)
   - Partial data (some fields empty)
   - Special characters (quotes, apostrophes, HTML entities)
   - Long text values
   - Edge cases (very short/long names, etc.)

4. **Verify output:**
   - HTML renders correctly
   - All placeholders are replaced
   - No broken styling
   - PDF generation works (for `pack.ts`)
   - Print-to-PDF works (for `pack-simple.ts`)

### Common Test Cases

```javascript
// Test 1: Complete data
=GenerateJobOffer(
  "John Smith",
  "Acme Corp",
  "Software Engineer",
  "Jan 1, 2024",
  "$85,000/year",
  "Full-time",
  "Employment",
  "Health insurance",
  "20 days/year",
  "Develop features", "Code reviews", "Testing",
  "Documentation", "Bug fixes", "Mentoring"
)

// Test 2: Empty optional fields
=GenerateJobOffer(
  "Jane Doe", "TechCo", "Designer", "Feb 1, 2024",
  "$75,000", "Full-time", "Contract", "", "",
  "Design", "", "", "", "", ""
)

// Test 3: Special characters
=GenerateJobOffer(
  "O'Brien & Associates",
  "Smith & Co.",
  "Developer/Engineer",
  ...
)
```

---

## Common Tasks

### Task 1: Update Template Styling

**File:** `pack.ts` (and/or `pack-simple.ts`)
**Location:** Lines 14-224 (within `JOB_OFFER_TEMPLATE` constant)

```typescript
// Find the relevant CSS section
.detail-item {
  background: #f9fafb;     // Change background color
  border-left: 4px solid #2563eb;  // Change accent color
  padding: 16px 20px;
}
```

**After changes:**
1. Run `npm run validate`
2. Upload to Coda: `coda upload pack.ts`
3. Refresh Coda document and test

### Task 2: Add New Parameter

**Example:** Adding a "Department" field

1. **Update template** (line ~170):
   ```html
   <div class="detail-item">
     <div class="detail-label">Department</div>
     <div class="detail-value">{{department}}</div>
   </div>
   ```

2. **Add parameter** (line ~250):
   ```typescript
   coda.makeParameter({
     type: coda.ParameterType.String,
     name: "department",
     description: "Department or team name",
   }),
   ```

3. **Update execute function signature** (line ~360):
   ```typescript
   execute: async function ([
     candidateName,
     // ... other params
     department,  // Add here
   ], context) {
   ```

4. **Add to values object** (line ~370):
   ```typescript
   const values = {
     // ... other mappings
     department: department,
   };
   ```

### Task 3: Fix Template Placeholder Issues

**Problem:** Placeholder not being replaced

**Solution:**
1. Check placeholder format: Must be exactly `{{variable_name}}`
2. Check values object mapping: Key must match placeholder name
3. Ensure parameter is passed to execute function
4. Verify no typos in variable names

**Debug approach:**
```typescript
// Add console logging (for local testing)
console.log('Values:', values);
console.log('Filled template contains placeholder:',
  filledTemplate.includes('{{candidate_name}}'));
```

### Task 4: Update Documentation

When making changes, update relevant docs:

- **README.md**: User-facing features, installation, usage
- **EXAMPLES.md**: Add example data for new fields
- **CONTRIBUTING.md**: Update if changing development process
- **QUICKSTART.md**: Update if changing basic setup
- **CLAUDE.md**: Update if changing code structure or conventions

---

## Git Workflow

### Branch Strategy

- **Main branch**: Production-ready code
- **Feature branches**: `feature/description` or `claude/session-id`
- Always create branches for new features or fixes

### Commit Message Format

Use conventional commit format:

```bash
# Features
git commit -m "feat: Add department field to job offer template"

# Bug fixes
git commit -m "fix: Escape HTML special characters in template values"

# Documentation
git commit -m "docs: Update README with new parameter examples"

# Refactoring
git commit -m "refactor: Extract template filling to separate function"

# Style changes
git commit -m "style: Format code with prettier"

# Tests
git commit -m "test: Add test cases for empty field handling"
```

**Prefixes:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation only
- `style:` - Formatting, no code change
- `refactor:` - Code restructuring
- `test:` - Adding tests
- `chore:` - Maintenance

### Before Pushing

```bash
# 1. Validate
npm run validate

# 2. Stage changes
git add .

# 3. Commit with clear message
git commit -m "feat: Add new template field"

# 4. Push to remote
git push -u origin branch-name
```

---

## Important Notes for AI Assistants

### When Working with This Codebase

#### 1. Always Read Before Modifying

- **Never modify `pack.ts` or `pack-simple.ts` without reading them first**
- The template is embedded as a large string literal - be careful with line numbers
- Use the Read tool to view current state before making edits

#### 2. Template Editing Best Practices

When editing the HTML template:
- Maintain consistent indentation (template starts at column 0 within the backticks)
- Don't break the template string literal syntax
- Keep CSS organized in the existing section structure
- Test placeholder replacements after changes

#### 3. Formula Parameter Order Matters

The order of parameters in the formula definition **must match** the order in the execute function:

```typescript
// Parameter definition order
parameters: [
  coda.makeParameter({ name: "candidateName" }),
  coda.makeParameter({ name: "company" }),
  coda.makeParameter({ name: "position" }),
  // ...
],

// Must match execute function order
execute: async function ([candidateName, company, position, ...], context) {
```

#### 4. Type Safety

- Always specify parameter types explicitly
- Use `coda.ParameterType.String` for text fields
- Use `coda.ValueType.String` for formula result type
- Don't use `any` types

#### 5. Template Variables vs Parameters

- **Template variables**: snake_case (`{{candidate_name}}`)
- **TypeScript parameters**: camelCase (`candidateName`)
- **Mapping**: Convert in values object

```typescript
const values = {
  candidate_name: candidateName,  // snake_case: camelCase
  start_date: startDate,
};
```

#### 6. Validation is Critical

Always run validation before considering a change complete:

```bash
npm run validate
```

Common validation errors:
- Missing parameter descriptions
- Type mismatches
- Invalid network domains
- Authentication configuration issues

#### 7. Two Pack Files

Remember there are **two separate pack files**:
- `pack.ts`: Full version with PDF API support
- `pack-simple.ts`: Simplified version without API

When making changes:
- Determine which file(s) need updating
- Don't assume changes to one apply to both
- Template changes likely need to be made in both

#### 8. Documentation Updates

After code changes, update:
- **README.md** if user-visible changes
- **EXAMPLES.md** if adding new fields/parameters
- **CLAUDE.md** (this file) if changing structure or conventions

#### 9. Security Considerations

- Always escape user input in templates (current implementation handles this)
- Don't log sensitive data (API keys, personal info)
- Be cautious with external API calls
- Validate data before passing to external services

#### 10. Common Pitfalls to Avoid

❌ **Don't:**
- Modify pack files without reading them first
- Break the template string literal syntax
- Add parameters without updating execute function
- Forget to map new parameters in the values object
- Skip validation before committing
- Use inconsistent naming conventions
- Add network domains without considering security

✅ **Do:**
- Read files before editing
- Maintain consistent formatting
- Test with real data in Coda
- Update all relevant documentation
- Follow TypeScript strict mode rules
- Use the helper function (`fillTemplate`) for template processing
- Keep template styling organized and print-friendly

### Debugging Tips

#### Issue: Formula not found in Coda

1. Check pack is installed in workspace
2. Verify formula name matches exactly (case-sensitive)
3. Refresh Coda document
4. Re-upload pack: `coda upload pack.ts`

#### Issue: Placeholder not replaced

1. Check placeholder syntax: `{{variable_name}}`
2. Verify values object has matching key
3. Check parameter is passed to execute function
4. Look for typos in variable names

#### Issue: Styling broken in output

1. Verify HTML template structure is valid
2. Check for unclosed tags
3. Ensure CSS syntax is correct
4. Test in browser developer tools

#### Issue: PDF generation fails

1. Verify PDFShift API key is set in Coda
2. Check network domain is whitelisted
3. Verify HTML is valid (some APIs reject malformed HTML)
4. Check API response for error messages

---

## Architecture and Design Patterns

### Template Engine

The pack uses a simple template engine:

```typescript
function fillTemplate(template: string, values: Record<string, string>): string {
  let filledTemplate = template;

  for (const [key, value] of Object.entries(values)) {
    const placeholder = `{{${key}}}`;
    const safeValue = value || "";
    filledTemplate = filledTemplate.split(placeholder).join(safeValue);
  }

  return filledTemplate;
}
```

**Why this approach:**
- Simple and predictable
- Handles empty values gracefully (`value || ""`)
- Uses `split().join()` instead of regex (safer for special characters)
- No external dependencies
- Easy to understand and modify

### Data Flow

```
Coda Table Row Data
       ↓
Formula Parameters (camelCase)
       ↓
Values Object (snake_case keys)
       ↓
fillTemplate() function
       ↓
HTML string with replaced placeholders
       ↓
Output (HTML string, Data URI, or PDF)
```

### Pack Structure Pattern

```typescript
// 1. Pack initialization
export const pack = coda.newPack();

// 2. Configuration
pack.addNetworkDomain("...");
pack.setUserAuthentication({...});

// 3. Constants (templates, configs)
const TEMPLATE = `...`;

// 4. Helper functions
function fillTemplate(...) {...}

// 5. Formulas
pack.addFormula({...});
pack.addFormula({...});
```

This structure keeps related code together and makes the pack easy to navigate.

---

## Resources

### Official Documentation

- **Coda Packs SDK**: https://coda.io/packs/build/latest/
- **Coda Community**: https://community.coda.io/
- **PDFShift API**: https://pdfshift.io/docs/
- **TypeScript Docs**: https://www.typescriptlang.org/docs/

### Project Documentation

- **README.md**: User guide and installation instructions
- **CONTRIBUTING.md**: How to contribute to the project
- **QUICKSTART.md**: 5-minute quick start guide
- **EXAMPLES.md**: Real-world examples and use cases

### Getting Help

1. Check existing documentation first
2. Review examples in EXAMPLES.md
3. Test with minimal example data
4. Check Coda Pack documentation for SDK questions
5. Review validation errors carefully (they're usually helpful)

---

## Changelog

### Version 1.0.0 (Initial Release)

- Created Coda PDF Generator Pack
- Two pack versions: full (`pack.ts`) and simple (`pack-simple.ts`)
- Three formula types: HTML preview, HTML file, PDF generation
- Beautiful job offer template with modern design
- Comprehensive documentation suite

---

**Last Updated**: 2025-11-28
**Maintained By**: Project maintainers
**For AI Assistants**: This document should be updated whenever significant changes are made to the codebase structure, conventions, or development workflow.
