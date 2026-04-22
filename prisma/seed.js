import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });
import { PrismaClient } from '../src/generated/prisma/client.ts';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('Seeding database...');

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { phone: '9999999999' },
    update: {},
    create: {
      name: 'Admin User',
      phone: '9999999999',
      isAdmin: true,
      referralCode: 'NEO-ADMIN1',
      level: 4,
      levelName: 'Diamond',
      xp: 5000,
    },
  });
  console.log('Admin user created:', admin.phone);

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { phone: '9876543210' },
    update: {},
    create: {
      name: 'Priya Sharma',
      phone: '9876543210',
      referralCode: 'NEO-PRIYA8',
      level: 2,
      levelName: 'Silver',
      xp: 1200,
    },
  });
  console.log('Demo user created:', demoUser.phone);

  // Create 20 tasks
  const tasks = [
    { title: 'Install Groww App & sign up', category: 'app_install', reward: 45, duration: 10, difficulty: 'easy', instructions: ['Download Groww from Play Store', 'Open the app and create an account', 'Complete KYC verification', 'Take a screenshot of the dashboard'] },
    { title: 'Complete savings habit survey', category: 'survey', reward: 15, duration: 5, difficulty: 'easy', instructions: ['Click the survey link below', 'Answer all 10 questions honestly', 'Submit the survey', 'Screenshot the completion page'] },
    { title: 'Rate & review PhonePe on Play Store', category: 'review', reward: 20, duration: 5, difficulty: 'easy', instructions: ['Open PhonePe on Play Store', 'Write a genuine review (min 50 words)', 'Give a star rating', 'Screenshot your published review'] },
    { title: 'Follow NeoEarn on Instagram', category: 'social_media', reward: 10, duration: 3, difficulty: 'easy', instructions: ['Open Instagram', 'Search for @neoearn_official', 'Follow the account', 'Screenshot the follow confirmation'] },
    { title: 'Sign up for Jupiter Bank account', category: 'fintech_signup', reward: 500, duration: 30, difficulty: 'hard', instructions: ['Download Jupiter app', 'Start account opening process', 'Complete KYC with Aadhaar', 'Get your virtual debit card', 'Screenshot the welcome screen'] },
    { title: 'Enter product catalog data', category: 'data_entry', reward: 60, duration: 20, difficulty: 'medium', instructions: ['Open the provided spreadsheet link', 'Enter 20 product details as shown', 'Double-check for accuracy', 'Submit and screenshot confirmation'] },
    { title: 'Install CRED & link credit card', category: 'app_install', reward: 45, duration: 10, difficulty: 'easy', instructions: ['Download CRED from Play Store', 'Sign up with your phone number', 'Link at least one credit card', 'Screenshot the dashboard'] },
    { title: 'Take online shopping survey', category: 'survey', reward: 15, duration: 8, difficulty: 'easy', instructions: ['Click the survey link', 'Answer all questions about shopping habits', 'Complete the full survey', 'Screenshot the thank you page'] },
    { title: 'Review Paytm on Google Play', category: 'review', reward: 20, duration: 5, difficulty: 'easy', instructions: ['Open Paytm on Google Play Store', 'Write a detailed review', 'Submit your rating', 'Screenshot your review'] },
    { title: 'Share NeoEarn post on Twitter', category: 'social_media', reward: 10, duration: 3, difficulty: 'easy', instructions: ['Open our pinned tweet', 'Retweet with your comment', 'Screenshot the retweet'] },
    { title: 'Install Zerodha Kite & explore', category: 'app_install', reward: 45, duration: 15, difficulty: 'medium', instructions: ['Download Zerodha Kite', 'Create a demo account', 'Browse the watchlist', 'Screenshot the app home screen'] },
    { title: 'UPI usage feedback survey', category: 'survey', reward: 15, duration: 5, difficulty: 'easy', instructions: ['Open the survey link', 'Share your UPI usage patterns', 'Complete all sections', 'Screenshot completion'] },
    { title: 'Review Google Pay on Play Store', category: 'review', reward: 20, duration: 5, difficulty: 'easy', instructions: ['Find Google Pay on Play Store', 'Write an honest review', 'Give star rating', 'Screenshot published review'] },
    { title: 'Join NeoEarn Telegram group', category: 'social_media', reward: 10, duration: 2, difficulty: 'easy', instructions: ['Click the Telegram invite link', 'Join the group', 'Send a greeting message', 'Screenshot showing you joined'] },
    { title: 'Open Fi Money account', category: 'fintech_signup', reward: 500, duration: 25, difficulty: 'hard', instructions: ['Download Fi Money app', 'Start account creation', 'Complete video KYC', 'Receive welcome kit notification', 'Screenshot the main dashboard'] },
    { title: 'Transcribe audio to text', category: 'data_entry', reward: 60, duration: 25, difficulty: 'medium', instructions: ['Listen to the 5-minute audio clip', 'Type out the full transcription', 'Proofread for errors', 'Submit via the form'] },
    { title: 'Install Flipkart & browse deals', category: 'app_install', reward: 45, duration: 8, difficulty: 'easy', instructions: ['Install Flipkart app', 'Create an account', 'Browse today\'s deals section', 'Screenshot the deals page'] },
    { title: 'Food delivery preferences survey', category: 'survey', reward: 15, duration: 7, difficulty: 'easy', instructions: ['Open the survey', 'Answer questions about food ordering', 'Rate different delivery apps', 'Screenshot the completion screen'] },
    { title: 'Like & comment on YouTube video', category: 'social_media', reward: 10, duration: 5, difficulty: 'easy', instructions: ['Watch our latest YouTube video', 'Like the video', 'Leave a meaningful comment', 'Screenshot showing like and comment'] },
    { title: 'Fill out address verification forms', category: 'data_entry', reward: 60, duration: 15, difficulty: 'medium', instructions: ['Open the form link', 'Enter 10 addresses accurately', 'Verify pin codes', 'Submit and screenshot'] },
  ];

  for (const task of tasks) {
    await prisma.task.upsert({
      where: { id: task.title.replace(/\s+/g, '-').toLowerCase().slice(0, 20) },
      update: {},
      create: task,
    });
  }
  console.log(`${tasks.length} tasks seeded`);

  // Add some sample transactions for demo user
  const sampleTx = [
    { userId: demoUser.id, type: 'task_approved', amount: 45, description: 'Install Groww App & sign up' },
    { userId: demoUser.id, type: 'task_approved', amount: 15, description: 'Complete savings habit survey' },
    { userId: demoUser.id, type: 'task_approved', amount: 500, description: 'Sign up for Jupiter Bank account' },
    { userId: demoUser.id, type: 'referral_bonus', amount: 50, description: 'Referral bonus — Amit joined' },
    { userId: demoUser.id, type: 'task_approved', amount: 20, description: 'Rate & review PhonePe' },
    { userId: demoUser.id, type: 'withdrawal_paid', amount: -200, description: 'Withdrawal to priya@oksbi' },
    { userId: demoUser.id, type: 'task_approved', amount: 60, description: 'Enter product catalog data' },
    { userId: demoUser.id, type: 'task_approved', amount: 10, description: 'Follow NeoEarn on Instagram' },
    { userId: demoUser.id, type: 'admin_adjustment', amount: 25, description: 'Bonus adjustment by admin' },
  ];

  // Only seed if no transactions exist
  const txCount = await prisma.transaction.count({ where: { userId: demoUser.id } });
  if (txCount === 0) {
    for (const tx of sampleTx) {
      await prisma.transaction.create({ data: tx });
    }
    console.log(`${sampleTx.length} transactions seeded for demo user`);
  }

  console.log('Seeding complete!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
