/**
 * Enquiry form (/start/): options, fields, limits, messages and validation.
 * Copy comes from content/start.md, word for word.
 *
 * Plain TypeScript with no Astro or DOM imports: the page, the client script
 * and the Pages Function (functions/api/enquiry.ts) all import this file.
 *
 * KEEP IN STEP: the field keys and their order below are the Sheet columns in
 * ops/forms/apps-script.gs (FIELD_KEYS there). Change both together.
 */

export const paths = ['company', 'partner'] as const;
export type EnquiryPath = (typeof paths)[number];

export const sources = ['site', 'ig', 'x', 'fb'] as const;
export type EnquirySource = (typeof sources)[number];
export const defaultSource: EnquirySource = 'site';

/** Largest request body the function accepts, in bytes. */
export const maxBodyBytes = 20 * 1024;

export const limits = {
  name: 100,
  email: 254,
  company: 150,
  website: 200,
  instagram: 60,
  notes: 1000,
} as const;

/** The only value the consent tick box posts, and the only one accepted. */
export const consentValue = 'yes';

export const pathQuestion = 'Which describes you?';
export const pathLabels: Record<EnquiryPath, string> = {
  company: 'I have a company and want to license its data',
  partner: 'I want to refer companies',
};
export const pathLegends: Record<EnquiryPath, string> = {
  company: 'About your company',
  partner: 'About you',
};

export const messages = {
  required: 'Please fill this in.',
  choose: 'Please choose one.',
  tick: 'Please tick at least one.',
  email: 'Please enter a valid email address.',
  consent: 'Please tick the box to send the form.',
  failed:
    "Sorry, that didn't send. Please try again, or email hello@dataceam.com.",
  tooLong: 'Please make this shorter.',
  companyEmail:
    "Please use your company email address. Personal addresses such as Gmail or Outlook can't be accepted here.",
} as const;

/** Submit button text. `fallback` shows when the script has not run. */
export const submitLabels = {
  company: 'Check my company',
  partner: 'Send me the details',
  fallback: 'Send',
} as const;

export const thankYouHeading = 'Thank you';
export const thankYou: Record<EnquiryPath, string> = {
  company:
    "Thank you for your interest! I'll review your details and reply within 1 business day. In the meantime, please check your inbox and spam folder for my confirmation email. If you find it in spam, please mark it as \"Not spam\". If a buyer's published criteria fit, I'll share your company details with that buyer and they will reach out to you to set up a meeting.",
  partner: `Thank you for signing up! Your partner link is on its way by email. Please check your inbox and your spam folder. If it hasn't arrived within 1 hour, message me the word RESEND on Instagram and I'll send it to you there.`,
};

export const roles = [
  'Owner or founder',
  'Director',
  'Manager',
  'Liquidator or trustee',
  'Other',
] as const;

export const industries = [
  'Software or SaaS',
  'Game studio',
  'IT services',
  'Agency',
  'Manufacturing',
  'Logistics',
  'Wholesale',
  'Professional services',
  'Other',
] as const;

export const staffSizes = [
  'Under 10',
  '10 to 19',
  '20 to 29',
  '30 to 49',
  '50 to 199',
  '200 to 500',
  'Over 500',
] as const;

export const companyStatuses = [
  'Running',
  'Closing down',
  'Already closed',
] as const;

export const recordYears = ['Under 2', '2 to 5', 'Over 5'] as const;

export const recordKinds = [
  'Conversations (Slack, Teams, email)',
  'Code and engineering',
  'Documents',
  'Sales and CRM',
  'Finance and accounting',
  'Support tickets',
  'Operations and logistics',
  'Legal and compliance',
] as const;

export const recordOwners = [
  'The company',
  'Partly clients',
  'Not sure',
] as const;

export const reachSizes = ['1 to 5', '6 to 20', 'More than 20'] as const;

export const inMindAnswers = ['Yes', 'Not yet'] as const;

/** ISO 3166 country names in English, A to Z. */
export const countries = [
  'Afghanistan',
  'Albania',
  'Algeria',
  'Andorra',
  'Angola',
  'Antigua and Barbuda',
  'Argentina',
  'Armenia',
  'Australia',
  'Austria',
  'Azerbaijan',
  'Bahamas',
  'Bahrain',
  'Bangladesh',
  'Barbados',
  'Belarus',
  'Belgium',
  'Belize',
  'Benin',
  'Bhutan',
  'Bolivia',
  'Bosnia and Herzegovina',
  'Botswana',
  'Brazil',
  'Brunei',
  'Bulgaria',
  'Burkina Faso',
  'Burundi',
  'Cabo Verde',
  'Cambodia',
  'Cameroon',
  'Canada',
  'Central African Republic',
  'Chad',
  'Chile',
  'China',
  'Colombia',
  'Comoros',
  'Congo',
  'Congo (Democratic Republic)',
  'Costa Rica',
  "Côte d'Ivoire",
  'Croatia',
  'Cuba',
  'Cyprus',
  'Czechia',
  'Denmark',
  'Djibouti',
  'Dominica',
  'Dominican Republic',
  'Ecuador',
  'Egypt',
  'El Salvador',
  'Equatorial Guinea',
  'Eritrea',
  'Estonia',
  'Eswatini',
  'Ethiopia',
  'Fiji',
  'Finland',
  'France',
  'Gabon',
  'Gambia',
  'Georgia',
  'Germany',
  'Ghana',
  'Greece',
  'Grenada',
  'Guatemala',
  'Guinea',
  'Guinea-Bissau',
  'Guyana',
  'Haiti',
  'Honduras',
  'Hong Kong',
  'Hungary',
  'Iceland',
  'India',
  'Indonesia',
  'Iran',
  'Iraq',
  'Ireland',
  'Israel',
  'Italy',
  'Jamaica',
  'Japan',
  'Jordan',
  'Kazakhstan',
  'Kenya',
  'Kiribati',
  'Kosovo',
  'Kuwait',
  'Kyrgyzstan',
  'Laos',
  'Latvia',
  'Lebanon',
  'Lesotho',
  'Liberia',
  'Libya',
  'Liechtenstein',
  'Lithuania',
  'Luxembourg',
  'Macao',
  'Madagascar',
  'Malawi',
  'Malaysia',
  'Maldives',
  'Mali',
  'Malta',
  'Marshall Islands',
  'Mauritania',
  'Mauritius',
  'Mexico',
  'Micronesia',
  'Moldova',
  'Monaco',
  'Mongolia',
  'Montenegro',
  'Morocco',
  'Mozambique',
  'Myanmar',
  'Namibia',
  'Nauru',
  'Nepal',
  'Netherlands',
  'New Zealand',
  'Nicaragua',
  'Niger',
  'Nigeria',
  'North Korea',
  'North Macedonia',
  'Norway',
  'Oman',
  'Pakistan',
  'Palau',
  'Palestine',
  'Panama',
  'Papua New Guinea',
  'Paraguay',
  'Peru',
  'Philippines',
  'Poland',
  'Portugal',
  'Puerto Rico',
  'Qatar',
  'Romania',
  'Russia',
  'Rwanda',
  'Saint Kitts and Nevis',
  'Saint Lucia',
  'Saint Vincent and the Grenadines',
  'Samoa',
  'San Marino',
  'Sao Tome and Principe',
  'Saudi Arabia',
  'Senegal',
  'Serbia',
  'Seychelles',
  'Sierra Leone',
  'Singapore',
  'Slovakia',
  'Slovenia',
  'Solomon Islands',
  'Somalia',
  'South Africa',
  'South Korea',
  'South Sudan',
  'Spain',
  'Sri Lanka',
  'Sudan',
  'Suriname',
  'Sweden',
  'Switzerland',
  'Syria',
  'Taiwan',
  'Tajikistan',
  'Tanzania',
  'Thailand',
  'Timor-Leste',
  'Togo',
  'Tonga',
  'Trinidad and Tobago',
  'Tunisia',
  'Türkiye',
  'Turkmenistan',
  'Tuvalu',
  'Uganda',
  'Ukraine',
  'United Arab Emirates',
  'United Kingdom',
  'United States',
  'Uruguay',
  'Uzbekistan',
  'Vanuatu',
  'Vatican City',
  'Venezuela',
  'Vietnam',
  'Yemen',
  'Zambia',
  'Zimbabwe',
] as const;

export type FieldType =
  'text' | 'email' | 'textarea' | 'select' | 'radio' | 'checkboxes' | 'consent';

export type FieldDef = {
  /** Form control name, key in the forwarded entry and Sheet column. */
  key: string;
  label: string;
  type: FieldType;
  required: boolean;
  options?: readonly string[];
  /** Longest accepted text, in characters. */
  max?: number;
  hint?: string;
  autocomplete?: string;
  inputmode?: 'email' | 'url' | 'text';
  /** True for website and Instagram: no automatic capital letter. */
  noCapitals?: boolean;
  /** True for the company path's email: free and personal providers are refused. */
  companyEmailOnly?: boolean;
};

export const companyFields: readonly FieldDef[] = [
  {
    key: 'c_name',
    label: 'Your name',
    type: 'text',
    required: true,
    max: limits.name,
    autocomplete: 'name',
  },
  {
    key: 'c_role',
    label: 'Your role',
    type: 'radio',
    required: true,
    options: roles,
  },
  {
    key: 'c_email',
    label: 'Work email',
    type: 'email',
    required: true,
    hint: 'Your company address, not Gmail, Outlook or similar.',
    companyEmailOnly: true,
    max: limits.email,
    autocomplete: 'email',
    inputmode: 'email',
  },
  {
    key: 'c_company',
    label: 'Company name',
    type: 'text',
    required: true,
    max: limits.company,
    autocomplete: 'organization',
  },
  {
    key: 'c_website',
    label: 'Company website',
    type: 'text',
    required: true,
    max: limits.website,
    hint: 'For example yourcompany.com',
    autocomplete: 'url',
    inputmode: 'url',
    noCapitals: true,
  },
  {
    key: 'c_country',
    label: 'Country',
    type: 'select',
    required: true,
    options: countries,
    autocomplete: 'country-name',
  },
  {
    key: 'c_industry',
    label: 'Industry',
    type: 'select',
    required: true,
    options: industries,
  },
  {
    key: 'c_staff',
    label: "Staff at the company's largest",
    type: 'select',
    required: true,
    options: staffSizes,
  },
  {
    key: 'c_status',
    label: 'Company status',
    type: 'radio',
    required: true,
    options: companyStatuses,
  },
  {
    key: 'c_years',
    label: 'Years of records',
    type: 'radio',
    required: true,
    options: recordYears,
  },
  {
    key: 'c_records',
    label: 'Where the records are',
    type: 'checkboxes',
    required: true,
    options: recordKinds,
  },
  {
    key: 'c_ownership',
    label: 'Who owns the records',
    type: 'radio',
    required: true,
    options: recordOwners,
  },
  {
    key: 'c_instagram',
    label: 'Instagram handle',
    type: 'text',
    required: false,
    max: limits.instagram,
    autocomplete: 'off',
    noCapitals: true,
  },
  {
    key: 'c_notes',
    label: 'Anything else',
    type: 'textarea',
    required: false,
    max: limits.notes,
    hint: "Please don't send files, data samples or passwords.",
  },
  {
    key: 'c_consent',
    label:
      'By sending this form, I agree that Syed Jawad can contact me about this enquiry and share my company details with AI companies that license business data.',
    type: 'consent',
    required: true,
  },
];

export const partnerFields: readonly FieldDef[] = [
  {
    key: 'p_name',
    label: 'Your name',
    type: 'text',
    required: true,
    max: limits.name,
    autocomplete: 'name',
  },
  {
    key: 'p_email',
    label: 'Email',
    type: 'email',
    required: true,
    max: limits.email,
    autocomplete: 'email',
    inputmode: 'email',
  },
  {
    key: 'p_country',
    label: 'Country',
    type: 'select',
    required: true,
    options: countries,
    autocomplete: 'country-name',
  },
  {
    key: 'p_industries',
    label: 'Industries where you know company owners',
    type: 'checkboxes',
    required: true,
    options: industries,
  },
  {
    key: 'p_reach',
    label: 'Roughly how many companies could you approach?',
    type: 'radio',
    required: true,
    options: reachSizes,
  },
  {
    key: 'p_in_mind',
    label: 'Do you already have a company in mind?',
    type: 'radio',
    required: true,
    options: inMindAnswers,
  },
  {
    key: 'p_instagram',
    label: 'Instagram handle',
    type: 'text',
    required: false,
    max: limits.instagram,
    autocomplete: 'off',
    noCapitals: true,
  },
  {
    key: 'p_notes',
    label: 'Anything else',
    type: 'textarea',
    required: false,
    max: limits.notes,
    hint: "Please don't name the company yet.",
  },
  {
    key: 'p_consent',
    label:
      'I agree that Syed Jawad can contact me with details of the referral programme and a sign-up link.',
    type: 'consent',
    required: true,
  },
];

export const fieldsByPath: Record<EnquiryPath, readonly FieldDef[]> = {
  company: companyFields,
  partner: partnerFields,
};

export type EnquiryFields = Record<string, string | string[]>;
export type EnquiryErrors = Record<string, string>;
export type EnquiryResult =
  | {
      ok: true;
      path: EnquiryPath;
      source: EnquirySource;
      fields: EnquiryFields;
    }
  | { ok: false; errors: EnquiryErrors };

const EMAIL = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

/**
 * Free and personal email providers, refused on the company path.
 * `brands` match with any country ending (yahoo.co.uk, hotmail.fr, gmx.de);
 * `domains` match exactly. Subdomains of either match too.
 */
const personalEmailBrands = [
  'gmail',
  'googlemail',
  'outlook',
  'hotmail',
  'live',
  'msn',
  'yahoo',
  'ymail',
  'rocketmail',
  'icloud',
  'aol',
  'proton',
  'protonmail',
  'gmx',
  'zoho',
  'zohomail',
  'yandex',
  'tutanota',
  'tuta',
  'fastmail',
  'hushmail',
  'rediffmail',
  'mail',
  'inbox',
  'email',
] as const;
const personalEmailDomains = [
  'me.com',
  'mac.com',
  'pm.me',
  'hey.com',
  'duck.com',
  'passport.com',
  'windowslive.com',
  'web.de',
  'freenet.de',
  't-online.de',
  'mail.ru',
  'bk.ru',
  'list.ru',
  'inbox.ru',
  'qq.com',
  '163.com',
  '126.com',
  'sina.com',
  'naver.com',
  'daum.net',
  'hanmail.net',
  'libero.it',
  'virgilio.it',
  'orange.fr',
  'wanadoo.fr',
  'free.fr',
  'laposte.net',
  'sfr.fr',
  'seznam.cz',
  'wp.pl',
  'o2.pl',
  'interia.pl',
  'onet.pl',
  'ukr.net',
  'btinternet.com',
  'sky.com',
  'comcast.net',
  'verizon.net',
  'att.net',
  'sbcglobal.net',
  'bellsouth.net',
  'cox.net',
  'earthlink.net',
  'mailinator.com',
  'guerrillamail.com',
  '10minutemail.com',
  'yopmail.com',
  'tempmail.com',
] as const;
/** Country endings a brand may carry: .com, .de, .co.uk, .com.au and so on. */
const BRAND_ENDING = /^(?:[a-z]{2,3}|(?:com?|net|org)\.[a-z]{2})$/;

/** True when the address is at a free or personal provider. */
export function isPersonalEmail(email: string): boolean {
  const domain = email.slice(email.lastIndexOf('@') + 1).toLowerCase();
  const labels = domain.split('.');
  for (let start = 0; start < labels.length - 1; start += 1) {
    const rest = labels.slice(start);
    if ((personalEmailDomains as readonly string[]).includes(rest.join('.')))
      return true;
    if (
      (personalEmailBrands as readonly string[]).includes(rest[0]) &&
      BRAND_ENDING.test(rest.slice(1).join('.'))
    )
      return true;
  }
  return false;
}

export function isPath(value: unknown): value is EnquiryPath {
  return (paths as readonly unknown[]).includes(value);
}

/** Any value outside the allow-list becomes `site`. */
export function cleanSource(value: unknown): EnquirySource {
  return (sources as readonly unknown[]).includes(value)
    ? (value as EnquirySource)
    : defaultSource;
}

function single(value: unknown): string {
  const first = Array.isArray(value) ? value[0] : value;
  return typeof first === 'string' ? first.trim() : '';
}

function many(value: unknown): string[] {
  const list = Array.isArray(value) ? value : value == null ? [] : [value];
  const cleaned = list
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim())
    .filter(Boolean);
  return [...new Set(cleaned)];
}

/** The message for one field, or undefined when its value is fine. */
export function fieldError(
  field: FieldDef,
  value: string | string[],
): string | undefined {
  if (field.type === 'checkboxes') {
    const list = Array.isArray(value) ? value : [value].filter(Boolean);
    if (list.length === 0) return field.required ? messages.tick : undefined;
    return list.every((item) => field.options?.includes(item))
      ? undefined
      : messages.tick;
  }
  const text = Array.isArray(value) ? (value[0] ?? '') : value;
  if (field.type === 'consent')
    return text ? undefined : field.required ? messages.consent : undefined;
  if (field.type === 'select' || field.type === 'radio') {
    if (!text) return field.required ? messages.choose : undefined;
    return field.options?.includes(text) ? undefined : messages.choose;
  }
  if (!text) return field.required ? messages.required : undefined;
  if (field.max && text.length > field.max) return messages.tooLong;
  if (field.type === 'email' && !EMAIL.test(text)) return messages.email;
  if (field.companyEmailOnly && isPersonalEmail(text))
    return messages.companyEmail;
  return undefined;
}

/**
 * Checks one entry. `raw` is the posted form as an object: each value a
 * string, or a list of strings for tick-box groups. Only the chosen path's
 * fields come back, trimmed; everything else is dropped.
 */
export function validateEnquiry(raw: unknown): EnquiryResult {
  const input =
    raw && typeof raw === 'object' && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};
  const path = single(input.path);
  if (!isPath(path)) return { ok: false, errors: { path: messages.choose } };

  const errors: EnquiryErrors = {};
  const fields: EnquiryFields = {};
  for (const field of fieldsByPath[path]) {
    let value: string | string[];
    if (field.type === 'checkboxes') value = many(input[field.key]);
    else if (field.type === 'consent')
      value = single(input[field.key]) === consentValue ? consentValue : '';
    else if (field.type === 'textarea') value = single(input[field.key]);
    else value = single(input[field.key]).replace(/\s+/g, ' ');

    const error = fieldError(field, value);
    if (error) errors[field.key] = error;
    else fields[field.key] = value;
  }
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, path, source: cleanSource(single(input.source)), fields };
}
