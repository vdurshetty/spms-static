const appRootUrl = process.env.NEXT_PUBLIC_APP_BASE_URL || 'https://app.venu-sri.com';

export const appBaseUrl = appRootUrl.replace(/\/$/, '');
export const appLoginUrl =
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.NEXT_PUBLIC_APP_LOGIN_URL ||
  `${appBaseUrl}/auth/login`;
export const searchPropertiesUrl =
  process.env.NEXT_PUBLIC_SEARCH_URL ||
  process.env.NEXT_PUBLIC_SEARCH_PROPERTIES_URL ||
  `${appBaseUrl}/search`;
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@sripropertymanagement.com';
export const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 90000 00000';

export const services = [
  'Property onboarding and digital records',
  'Tenant and lease management',
  'Rent collection and receipt tracking',
  'Security deposit tracking',
  'Owner disbursement tracking',
  'Inspections and maintenance coordination',
  'Public property search support',
  'Manager, owner and tenant self-service access',
];
