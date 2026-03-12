const BASE_URL = 'https://api.castly.co/v1/' // 'https://castly-stagging-be.multisyn.tech/';
const MEDIA_URL = 'https://quri-staging.s3.me-central-1.amazonaws.com/'

export const ROUTES = {
  BASE_URL,
  MEDIA_URL,
  Sign_up: 'auth/register',
  Login: 'auth/login',
  googleSingin: 'auth/oauth',
  add_user_data: 'portfolio/create-profile',
  create_skills_bundle: 'portfolio/create-bulk-skill',
  portfolio_create_or_update_measurement: 'portfolio/create-or-update-measurement',
  portfolio_bank_accounts: 'portfolio/bank-accounts',
  files_presign: 'files/presign',
  portfolio_create_bulk_media: 'portfolio/create-bulk-media',
  portfolio: 'portfolio',
  create_media: "portfolio/create-media",
  auth_profile: 'auth/profile',
  all_jobs: 'projects/get-all-projects',
  specific_job: 'projects/',
  specific_applied_job: 'project-apply/applications/',
  project_apply: 'project-apply/',
  get_applied_projects: 'project-apply/applications/me',

  forgot_password: 'auth/forgot-password',
  reset_password: 'auth/reset-password',
  verify_otp: 'auth/verify-otp',

  delete_portfolio_media: 'portfolio/delete-media',
  update_description: 'portfolio/update-description',

  get_notifications: 'notifications/me',

};