import * as coda from "@codahq/packs-sdk";

export const pack = coda.newPack();

// Pack metadata
pack.addNetworkDomain("api.pdfshift.io");

pack.setUserAuthentication({
  type: coda.AuthenticationType.HeaderBearerToken,
  instructionsUrl: "https://pdfshift.io/",
});

// HTML Template
const JOB_OFFER_TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Job Offer</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.6;
            color: #1a1a1a;
            background: #ffffff;
            padding: 60px 80px;
        }

        .header {
            border-bottom: 3px solid #2563eb;
            padding-bottom: 20px;
            margin-bottom: 40px;
        }

        .confidential {
            color: #6b7280;
            font-size: 12px;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 10px;
        }

        .title {
            font-size: 32px;
            font-weight: 700;
            color: #111827;
            margin-bottom: 8px;
        }

        .candidate-name {
            font-size: 36px;
            font-weight: 700;
            color: #2563eb;
            margin-bottom: 30px;
        }

        .details-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            margin-bottom: 40px;
        }

        .detail-item {
            background: #f9fafb;
            border-left: 4px solid #2563eb;
            padding: 16px 20px;
            border-radius: 4px;
        }

        .detail-label {
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: #6b7280;
            margin-bottom: 6px;
        }

        .detail-value {
            font-size: 15px;
            font-weight: 500;
            color: #111827;
            line-height: 1.5;
        }

        .section {
            margin-bottom: 35px;
        }

        .section-title {
            font-size: 18px;
            font-weight: 700;
            color: #111827;
            margin-bottom: 16px;
            padding-bottom: 8px;
            border-bottom: 2px solid #e5e7eb;
        }

        .responsibilities-list {
            list-style: none;
            padding: 0;
        }

        .responsibilities-list li {
            padding-left: 30px;
            margin-bottom: 12px;
            position: relative;
            font-size: 14px;
            line-height: 1.7;
            color: #374151;
        }

        .responsibilities-list li:before {
            content: "●";
            position: absolute;
            left: 10px;
            color: #2563eb;
            font-weight: bold;
        }

        .footer {
            margin-top: 60px;
            padding-top: 30px;
            border-top: 2px solid #e5e7eb;
            text-align: center;
        }

        .welcome-message {
            font-size: 20px;
            font-weight: 600;
            color: #2563eb;
            margin-bottom: 8px;
        }

        .company-name {
            font-size: 24px;
            font-weight: 700;
            color: #111827;
        }

        @media print {
            body {
                padding: 40px;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="confidential">Personal and Confidential</div>
        <div class="title">Cooperation Offer for</div>
        <div class="candidate-name">{{candidate_name}}</div>
    </div>

    <div class="details-grid">
        <div class="detail-item">
            <div class="detail-label">Company</div>
            <div class="detail-value">{{company}}</div>
        </div>

        <div class="detail-item">
            <div class="detail-label">Function</div>
            <div class="detail-value">{{position}}</div>
        </div>

        <div class="detail-item">
            <div class="detail-label">Start Date</div>
            <div class="detail-value">{{start_date}}</div>
        </div>

        <div class="detail-item">
            <div class="detail-label">Net Monthly Compensation</div>
            <div class="detail-value">{{compensation}}</div>
        </div>

        <div class="detail-item">
            <div class="detail-label">Workload Schedule</div>
            <div class="detail-value">{{workload}}</div>
        </div>

        <div class="detail-item">
            <div class="detail-label">Type of Cooperation</div>
            <div class="detail-value">{{cooperation_type}}</div>
        </div>

        <div class="detail-item">
            <div class="detail-label">Additional Perk</div>
            <div class="detail-value">{{additional_perk}}</div>
        </div>

        <div class="detail-item">
            <div class="detail-label">Paid Time Off</div>
            <div class="detail-value">{{paid_time_off}}</div>
        </div>
    </div>

    <div class="section">
        <div class="section-title">Responsibilities</div>
        <ul class="responsibilities-list">
            <li>{{responsibility_1}}</li>
            <li>{{responsibility_2}}</li>
            <li>{{responsibility_3}}</li>
            <li>{{responsibility_4}}</li>
            <li>{{responsibility_5}}</li>
            <li>{{responsibility_6}}</li>
        </ul>
    </div>

    <div class="footer">
        <div class="welcome-message">We are excited to welcome you to</div>
        <div class="company-name">{{company}}!</div>
    </div>
</body>
</html>`;

// Helper function to fill template with values
function fillTemplate(template: string, values: Record<string, string>): string {
  let filledTemplate = template;

  for (const [key, value] of Object.entries(values)) {
    const placeholder = `{{${key}}}`;
    const safeValue = value || "";
    filledTemplate = filledTemplate.split(placeholder).join(safeValue);
  }

  return filledTemplate;
}

// Formula to generate HTML document
pack.addFormula({
  name: "GenerateJobOfferHTML",
  description: "Generates a filled HTML job offer document from table row data",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "candidateName",
      description: "Name of the candidate",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "company",
      description: "Company name",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "position",
      description: "Job position/function",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "startDate",
      description: "Start date",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "compensation",
      description: "Net monthly compensation",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "workload",
      description: "Workload schedule",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "cooperationType",
      description: "Type of cooperation",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "additionalPerk",
      description: "Additional perks",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paidTimeOff",
      description: "Paid time off policy",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility1",
      description: "First responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility2",
      description: "Second responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility3",
      description: "Third responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility4",
      description: "Fourth responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility5",
      description: "Fifth responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility6",
      description: "Sixth responsibility",
    }),
  ],
  resultType: coda.ValueType.String,
  execute: async function ([
    candidateName,
    company,
    position,
    startDate,
    compensation,
    workload,
    cooperationType,
    additionalPerk,
    paidTimeOff,
    responsibility1,
    responsibility2,
    responsibility3,
    responsibility4,
    responsibility5,
    responsibility6,
  ], context) {
    const values = {
      candidate_name: candidateName,
      company: company,
      position: position,
      start_date: startDate,
      compensation: compensation,
      workload: workload,
      cooperation_type: cooperationType,
      additional_perk: additionalPerk,
      paid_time_off: paidTimeOff,
      responsibility_1: responsibility1,
      responsibility_2: responsibility2,
      responsibility_3: responsibility3,
      responsibility_4: responsibility4,
      responsibility_5: responsibility5,
      responsibility_6: responsibility6,
    };

    return fillTemplate(JOB_OFFER_TEMPLATE, values);
  },
});

// Action to generate PDF document
pack.addFormula({
  name: "GenerateJobOfferPDF",
  description: "Generates a PDF job offer document from table row data and returns it as a file attachment",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "candidateName",
      description: "Name of the candidate",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "company",
      description: "Company name",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "position",
      description: "Job position/function",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "startDate",
      description: "Start date",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "compensation",
      description: "Net monthly compensation",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "workload",
      description: "Workload schedule",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "cooperationType",
      description: "Type of cooperation",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "additionalPerk",
      description: "Additional perks",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paidTimeOff",
      description: "Paid time off policy",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility1",
      description: "First responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility2",
      description: "Second responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility3",
      description: "Third responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility4",
      description: "Fourth responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility5",
      description: "Fifth responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility6",
      description: "Sixth responsibility",
    }),
  ],
  resultType: coda.ValueType.String,
  codaType: coda.ValueHintType.Url,
  isAction: true,
  execute: async function ([
    candidateName,
    company,
    position,
    startDate,
    compensation,
    workload,
    cooperationType,
    additionalPerk,
    paidTimeOff,
    responsibility1,
    responsibility2,
    responsibility3,
    responsibility4,
    responsibility5,
    responsibility6,
  ], context) {
    const values = {
      candidate_name: candidateName,
      company: company,
      position: position,
      start_date: startDate,
      compensation: compensation,
      workload: workload,
      cooperation_type: cooperationType,
      additional_perk: additionalPerk,
      paid_time_off: paidTimeOff,
      responsibility_1: responsibility1,
      responsibility_2: responsibility2,
      responsibility_3: responsibility3,
      responsibility_4: responsibility4,
      responsibility_5: responsibility5,
      responsibility_6: responsibility6,
    };

    const filledHtml = fillTemplate(JOB_OFFER_TEMPLATE, values);

    // Convert HTML to PDF using PDFShift API
    const response = await context.fetcher.fetch({
      method: "POST",
      url: "https://api.pdfshift.io/v3/convert/pdf",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source: filledHtml,
        format: "A4",
        margin: "0",
      }),
    });

    // PDFShift returns the PDF as binary data
    const pdfBuffer = response.body;

    // Convert to base64 data URI for Coda
    const base64Pdf = Buffer.from(pdfBuffer).toString('base64');
    const fileName = `JobOffer_${candidateName.replace(/\s+/g, '_')}.pdf`;

    // Return as data URI that Coda can handle
    return `data:application/pdf;name=${fileName};base64,${base64Pdf}`;
  },
});

// Alternative: Simple HTML file generator without external API dependency
pack.addFormula({
  name: "GenerateJobOfferHTMLFile",
  description: "Generates an HTML job offer file that can be downloaded or printed as PDF",
  parameters: [
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "candidateName",
      description: "Name of the candidate",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "company",
      description: "Company name",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "position",
      description: "Job position/function",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "startDate",
      description: "Start date",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "compensation",
      description: "Net monthly compensation",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "workload",
      description: "Workload schedule",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "cooperationType",
      description: "Type of cooperation",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "additionalPerk",
      description: "Additional perks",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "paidTimeOff",
      description: "Paid time off policy",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility1",
      description: "First responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility2",
      description: "Second responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility3",
      description: "Third responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility4",
      description: "Fourth responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility5",
      description: "Fifth responsibility",
    }),
    coda.makeParameter({
      type: coda.ParameterType.String,
      name: "responsibility6",
      description: "Sixth responsibility",
    }),
  ],
  resultType: coda.ValueType.String,
  codaType: coda.ValueHintType.Url,
  isAction: true,
  execute: async function ([
    candidateName,
    company,
    position,
    startDate,
    compensation,
    workload,
    cooperationType,
    additionalPerk,
    paidTimeOff,
    responsibility1,
    responsibility2,
    responsibility3,
    responsibility4,
    responsibility5,
    responsibility6,
  ], context) {
    const values = {
      candidate_name: candidateName,
      company: company,
      position: position,
      start_date: startDate,
      compensation: compensation,
      workload: workload,
      cooperation_type: cooperationType,
      additional_perk: additionalPerk,
      paid_time_off: paidTimeOff,
      responsibility_1: responsibility1,
      responsibility_2: responsibility2,
      responsibility_3: responsibility3,
      responsibility_4: responsibility4,
      responsibility_5: responsibility5,
      responsibility_6: responsibility6,
    };

    const filledHtml = fillTemplate(JOB_OFFER_TEMPLATE, values);
    const fileName = `JobOffer_${candidateName.replace(/\s+/g, '_')}.html`;

    // Return as data URI
    const base64Html = Buffer.from(filledHtml).toString('base64');
    return `data:text/html;name=${fileName};base64,${base64Html}`;
  },
});
