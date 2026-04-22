// ── 20 Tasks across 6 categories ──
export const TASK_CATEGORIES = {
  app_install: { label: 'App Install', emoji: '📱', color: 'bg-blue-soft', textColor: 'text-blue-700' },
  survey: { label: 'Survey', emoji: '📋', color: 'bg-warn-bg', textColor: 'text-amber-700' },
  review: { label: 'Review', emoji: '⭐', color: 'bg-pink-soft', textColor: 'text-pink-700' },
  social_media: { label: 'Social Media', emoji: '📢', color: 'bg-indigo-soft', textColor: 'text-indigo-700' },
  fintech_signup: { label: 'Fintech Signup', emoji: '🏦', color: 'bg-accent-soft', textColor: 'text-accent-darker' },
  data_entry: { label: 'Data Entry', emoji: '⌨️', color: 'bg-warn-bg', textColor: 'text-amber-700' },
};

export const TASKS = [
  { id: 't1', title: 'Install Groww App & sign up', category: 'app_install', reward: 45, duration: 10, difficulty: 'easy', active: true, instructions: ['Download Groww from Play Store', 'Open the app and create an account', 'Complete KYC verification', 'Take a screenshot of the dashboard'] },
  { id: 't2', title: 'Complete savings habit survey', category: 'survey', reward: 15, duration: 5, difficulty: 'easy', active: true, instructions: ['Click the survey link below', 'Answer all 10 questions honestly', 'Submit the survey', 'Screenshot the completion page'] },
  { id: 't3', title: 'Rate & review PhonePe on Play Store', category: 'review', reward: 20, duration: 5, difficulty: 'easy', active: true, instructions: ['Open PhonePe on Play Store', 'Write a genuine review (min 50 words)', 'Give a star rating', 'Screenshot your published review'] },
  { id: 't4', title: 'Follow NeoEarn on Instagram', category: 'social_media', reward: 10, duration: 3, difficulty: 'easy', active: true, instructions: ['Open Instagram', 'Search for @neoearn_official', 'Follow the account', 'Screenshot the follow confirmation'] },
  { id: 't5', title: 'Sign up for Jupiter Bank account', category: 'fintech_signup', reward: 500, duration: 30, difficulty: 'hard', active: true, instructions: ['Download Jupiter app', 'Start account opening process', 'Complete KYC with Aadhaar', 'Get your virtual debit card', 'Screenshot the welcome screen'] },
  { id: 't6', title: 'Enter product catalog data', category: 'data_entry', reward: 60, duration: 20, difficulty: 'medium', active: true, instructions: ['Open the provided spreadsheet link', 'Enter 20 product details as shown', 'Double-check for accuracy', 'Submit and screenshot confirmation'] },
  { id: 't7', title: 'Install CRED & link credit card', category: 'app_install', reward: 45, duration: 10, difficulty: 'easy', active: true, instructions: ['Download CRED from Play Store', 'Sign up with your phone number', 'Link at least one credit card', 'Screenshot the dashboard'] },
  { id: 't8', title: 'Take online shopping survey', category: 'survey', reward: 15, duration: 8, difficulty: 'easy', active: true, instructions: ['Click the survey link', 'Answer all questions about shopping habits', 'Complete the full survey', 'Screenshot the thank you page'] },
  { id: 't9', title: 'Review Paytm on Google Play', category: 'review', reward: 20, duration: 5, difficulty: 'easy', active: true, instructions: ['Open Paytm on Google Play Store', 'Write a detailed review', 'Submit your rating', 'Screenshot your review'] },
  { id: 't10', title: 'Share NeoEarn post on Twitter', category: 'social_media', reward: 10, duration: 3, difficulty: 'easy', active: true, instructions: ['Open our pinned tweet', 'Retweet with your comment', 'Screenshot the retweet'] },
  { id: 't11', title: 'Install Zerodha Kite & explore', category: 'app_install', reward: 45, duration: 15, difficulty: 'medium', active: true, instructions: ['Download Zerodha Kite', 'Create a demo account', 'Browse the watchlist', 'Screenshot the app home screen'] },
  { id: 't12', title: 'UPI usage feedback survey', category: 'survey', reward: 15, duration: 5, difficulty: 'easy', active: true, instructions: ['Open the survey link', 'Share your UPI usage patterns', 'Complete all sections', 'Screenshot completion'] },
  { id: 't13', title: 'Review Google Pay on Play Store', category: 'review', reward: 20, duration: 5, difficulty: 'easy', active: true, instructions: ['Find Google Pay on Play Store', 'Write an honest review', 'Give star rating', 'Screenshot published review'] },
  { id: 't14', title: 'Join NeoEarn Telegram group', category: 'social_media', reward: 10, duration: 2, difficulty: 'easy', active: true, instructions: ['Click the Telegram invite link', 'Join the group', 'Send a greeting message', 'Screenshot showing you joined'] },
  { id: 't15', title: 'Open Fi Money account', category: 'fintech_signup', reward: 500, duration: 25, difficulty: 'hard', active: true, instructions: ['Download Fi Money app', 'Start account creation', 'Complete video KYC', 'Receive welcome kit notification', 'Screenshot the main dashboard'] },
  { id: 't16', title: 'Transcribe audio to text', category: 'data_entry', reward: 60, duration: 25, difficulty: 'medium', active: true, instructions: ['Listen to the 5-minute audio clip', 'Type out the full transcription', 'Proofread for errors', 'Submit via the form'] },
  { id: 't17', title: 'Install Flipkart & browse deals', category: 'app_install', reward: 45, duration: 8, difficulty: 'easy', active: true, instructions: ['Install Flipkart app', 'Create an account', 'Browse today\'s deals section', 'Screenshot the deals page'] },
  { id: 't18', title: 'Food delivery preferences survey', category: 'survey', reward: 15, duration: 7, difficulty: 'easy', active: true, instructions: ['Open the survey', 'Answer questions about food ordering', 'Rate different delivery apps', 'Screenshot the completion screen'] },
  { id: 't19', title: 'Like & comment on YouTube video', category: 'social_media', reward: 10, duration: 5, difficulty: 'easy', active: true, instructions: ['Watch our latest YouTube video', 'Like the video', 'Leave a meaningful comment', 'Screenshot showing like and comment'] },
  { id: 't20', title: 'Fill out address verification forms', category: 'data_entry', reward: 60, duration: 15, difficulty: 'medium', active: true, instructions: ['Open the form link', 'Enter 10 addresses accurately', 'Verify pin codes', 'Submit and screenshot'] },
];

// ── 15 Transactions (for demo user Priya) ──
export const TRANSACTIONS = [
  { id: 'tx1', type: 'task_approved', amount: 45, description: 'Install Groww App & sign up', date: '2026-04-20T14:30:00', task_id: 't1' },
  { id: 'tx2', type: 'task_approved', amount: 15, description: 'Complete savings habit survey', date: '2026-04-19T10:15:00', task_id: 't2' },
  { id: 'tx3', type: 'withdrawal_paid', amount: -200, description: 'Withdrawal to priya@oksbi', date: '2026-04-18T16:00:00' },
  { id: 'tx4', type: 'task_approved', amount: 500, description: 'Sign up for Jupiter Bank account', date: '2026-04-17T09:00:00', task_id: 't5' },
  { id: 'tx5', type: 'referral_bonus', amount: 50, description: 'Referral bonus — Amit joined', date: '2026-04-16T12:00:00' },
  { id: 'tx6', type: 'task_approved', amount: 20, description: 'Rate & review PhonePe', date: '2026-04-15T11:30:00', task_id: 't3' },
  { id: 'tx7', type: 'withdrawal_held', amount: -100, description: 'Withdrawal processing', date: '2026-04-14T15:00:00' },
  { id: 'tx8', type: 'task_approved', amount: 60, description: 'Enter product catalog data', date: '2026-04-13T08:45:00', task_id: 't6' },
  { id: 'tx9', type: 'referral_bonus', amount: 50, description: 'Referral bonus — Neha joined', date: '2026-04-12T17:00:00' },
  { id: 'tx10', type: 'task_approved', amount: 10, description: 'Follow NeoEarn on Instagram', date: '2026-04-11T13:20:00', task_id: 't4' },
  { id: 'tx11', type: 'withdrawal_paid', amount: -150, description: 'Withdrawal to priya@oksbi', date: '2026-04-10T09:30:00' },
  { id: 'tx12', type: 'task_approved', amount: 45, description: 'Install CRED & link credit card', date: '2026-04-09T14:00:00', task_id: 't7' },
  { id: 'tx13', type: 'task_approved', amount: 15, description: 'Take online shopping survey', date: '2026-04-08T10:00:00', task_id: 't8' },
  { id: 'tx14', type: 'admin_adjustment', amount: 25, description: 'Bonus adjustment by admin', date: '2026-04-07T16:30:00' },
  { id: 'tx15', type: 'task_approved', amount: 20, description: 'Review Paytm on Google Play', date: '2026-04-06T11:00:00', task_id: 't9' },
];

// ── 5 Referrals ──
export const REFERRALS = [
  { id: 'ref1', name: 'Amit Kumar', phone: '9876500001', tasks_completed: 3, status: 'completed', earned: 50, joined: '2026-04-10' },
  { id: 'ref2', name: 'Neha Gupta', phone: '9876500002', tasks_completed: 2, status: 'completed', earned: 50, joined: '2026-04-08' },
  { id: 'ref3', name: 'Rahul Verma', phone: '9876500003', tasks_completed: 1, status: 'pending', earned: 0, joined: '2026-04-15' },
  { id: 'ref4', name: 'Sneha Patel', phone: '9876500004', tasks_completed: 0, status: 'pending', earned: 0, joined: '2026-04-18' },
  { id: 'ref5', name: 'Vikram Singh', phone: '9876500005', tasks_completed: 2, status: 'completed', earned: 50, joined: '2026-04-05' },
];

// ── 8 Withdrawals ──
export const WITHDRAWALS = [
  { id: 'wd1', user: 'Priya Sharma', phone: '9876543210', amount: 200, upi: 'priya@oksbi', status: 'paid', requested: '2026-04-18T16:00:00', processed: '2026-04-18T18:00:00' },
  { id: 'wd2', user: 'Priya Sharma', phone: '9876543210', amount: 100, upi: 'priya@oksbi', status: 'pending', requested: '2026-04-21T15:00:00', processed: null },
  { id: 'wd3', user: 'Priya Sharma', phone: '9876543210', amount: 150, upi: 'priya@oksbi', status: 'paid', requested: '2026-04-10T09:30:00', processed: '2026-04-10T12:00:00' },
  { id: 'wd4', user: 'Amit Kumar', phone: '9876500001', amount: 300, upi: 'amit@paytm', status: 'pending', requested: '2026-04-20T10:00:00', processed: null },
  { id: 'wd5', user: 'Neha Gupta', phone: '9876500002', amount: 250, upi: 'neha@gpay', status: 'paid', requested: '2026-04-15T14:00:00', processed: '2026-04-15T16:30:00' },
  { id: 'wd6', user: 'Rahul Verma', phone: '9876500003', amount: 100, upi: 'rahul@ybl', status: 'rejected', requested: '2026-04-12T08:00:00', processed: '2026-04-12T10:00:00' },
  { id: 'wd7', user: 'Sneha Patel', phone: '9876500004', amount: 500, upi: 'sneha@oksbi', status: 'pending', requested: '2026-04-19T11:00:00', processed: null },
  { id: 'wd8', user: 'Vikram Singh', phone: '9876500005', amount: 200, upi: 'vikram@ibl', status: 'paid', requested: '2026-04-08T13:00:00', processed: '2026-04-08T15:00:00' },
];

// ── 6 Admin Users ──
export const ADMIN_USERS = [
  { id: 'user-1', name: 'Priya Sharma', phone: '9876543210', status: 'active', joined: '2025-06-10', tasks_done: 12, is_admin: false },
  { id: 'user-2', name: 'Amit Kumar', phone: '9876500001', status: 'active', joined: '2026-04-10', tasks_done: 3, is_admin: false },
  { id: 'user-3', name: 'Neha Gupta', phone: '9876500002', status: 'active', joined: '2026-04-08', tasks_done: 5, is_admin: false },
  { id: 'user-4', name: 'Rahul Verma', phone: '9876500003', status: 'active', joined: '2026-04-15', tasks_done: 1, is_admin: false },
  { id: 'user-5', name: 'Sneha Patel', phone: '9876500004', status: 'banned', joined: '2026-04-18', tasks_done: 0, is_admin: false },
  { id: 'user-6', name: 'Vikram Singh', phone: '9876500005', status: 'active', joined: '2026-04-05', tasks_done: 8, is_admin: false },
];

// ── User submissions (for admin queue) ──
export const SUBMISSIONS = [
  { id: 's1', user: 'Priya Sharma', user_id: 'user-1', task_id: 't1', task_title: 'Install Groww App & sign up', status: 'approved', proof_url: null, note: 'Completed successfully', submitted: '2026-04-20T14:00:00' },
  { id: 's2', user: 'Amit Kumar', user_id: 'user-2', task_id: 't2', task_title: 'Complete savings habit survey', status: 'pending', proof_url: null, note: 'Done', submitted: '2026-04-21T09:00:00' },
  { id: 's3', user: 'Neha Gupta', user_id: 'user-3', task_id: 't5', task_title: 'Sign up for Jupiter Bank account', status: 'pending', proof_url: null, note: 'KYC completed', submitted: '2026-04-21T11:30:00' },
  { id: 's4', user: 'Rahul Verma', user_id: 'user-4', task_id: 't4', task_title: 'Follow NeoEarn on Instagram', status: 'pending', proof_url: null, note: 'Followed', submitted: '2026-04-21T08:00:00' },
  { id: 's5', user: 'Priya Sharma', user_id: 'user-1', task_id: 't6', task_title: 'Enter product catalog data', status: 'approved', proof_url: null, note: 'All 20 entries done', submitted: '2026-04-13T08:00:00' },
  { id: 's6', user: 'Vikram Singh', user_id: 'user-6', task_id: 't3', task_title: 'Rate & review PhonePe', status: 'rejected', proof_url: null, note: 'Review too short', submitted: '2026-04-10T15:00:00' },
  { id: 's7', user: 'Amit Kumar', user_id: 'user-2', task_id: 't7', task_title: 'Install CRED & link credit card', status: 'pending', proof_url: null, note: 'Linked my card', submitted: '2026-04-21T16:00:00' },
  { id: 's8', user: 'Neha Gupta', user_id: 'user-3', task_id: 't8', task_title: 'Take online shopping survey', status: 'pending', proof_url: null, note: 'Completed all questions', submitted: '2026-04-22T07:00:00' },
];
