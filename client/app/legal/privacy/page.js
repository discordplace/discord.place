import Link from 'next/link';

import config from '@/config';
import createMetadata from '@/lib/createMetadata';

export const metadata = createMetadata({
  title: 'Privacy Policy'
});

export default function Page() {
  return (
    <>
      <h1>Privacy Policy</h1>

      <p>Last updated: 29/12/2026</p>

      <h2>1. Introduction</h2>
      <p>Welcome to the privacy policy for discord.place. This document explains how we collect, use, and protect your information when you use our services.</p>

      <h2>2. Information We Collect</h2>
      <p>We may collect the following types of information:</p>
      <ul>
        <li><strong>Usage Data:</strong> When you use the bot, we receive the slash commands and button clicks you send, along with your user ID, username and the ID of the server where you used them. The bot does not read or store the content of your messages.</li>
        <li><strong>Device Information:</strong> We may collect information about your device, such as IP address, browser type, and operating system.</li>
        <li><strong>Cookies:</strong> We may use cookies to store information about your preferences and settings. For more information, please see our Cookie Policy.</li>
        <li><strong>Third-Party Services:</strong> We may collect information from third-party services, such as Discord, to provide our services, such as user IDs and email addresses.</li>
      </ul>

      <h2>3. Discord Bot and Server Member Data</h2>
      <p>discord.place runs a Discord bot that is installed on many servers. To give out roles and keep our own Discord server in sync, Discord sends the bot events when members join a server and the member list of our support server. The bot keeps this data in memory only, while it is running, and never writes it to our database. It asks for the member list of our support server only, not of the other servers where it is installed.</p>
      <p>The bot uses this data for the following:</p>
      <ul>
        <li><strong>Vote rewards:</strong> when a member joins a server that has vote rewards, the bot checks the voting record we store on discord.place and gives the matching reward role.</li>
        <li><strong>Support server roles:</strong> in our own Discord server, the bot keeps the Premium role for subscribers on discord.place and the Translator role for people on our translators list in sync.</li>
        <li><strong>Website permissions:</strong> roles in our Discord server decide which moderation tools you can use on discord.place, and they show as badges on your profile.</li>
      </ul>
      <p>For the website, we store the Discord user ID, username, display name, optional email address and encrypted OAuth access token of people who sign in, along with the content they publish, such as profiles, server and bot listings, votes, reviews and comments.</p>

      <h2>4. How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Provide and maintain our services.</li>
        <li>Improve and personalize user experience.</li>
        <li>Analyze usage patterns to improve the services.</li>
      </ul>

      <h2>5. Information Sharing and Disclosure</h2>
      <p>We do not share, sell, or disclose your personal information to third parties except as follows:</p>
      <ul>
        <li>If required by law or to comply with legal processes.</li>
        <li>To protect our rights and property.</li>
      </ul>

      <h2>6. Data Retention</h2>
      <p>We keep accounts, listings, profiles, votes and vote reward records until you delete them or ask us to delete them. Some records are removed automatically: vote cooldowns and vote reminders after 24 hours, profile view records after 1 hour, dashboard statistics and IP records after 7 days, and cached API responses after 1 day.</p>

      <h2>7. Data Security</h2>
      <p>We take reasonable measures to protect the information we collect from unauthorized access, disclosure, alteration, or destruction. Data is sent over HTTPS, and OAuth access tokens and bot API keys are encrypted in our database with AES-256-GCM. However, no internet or email transmission is ever fully secure or error-free.</p>

      <h2>8. Your Data Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access the information we hold about you.</li>
        <li>Request the correction of inaccurate information.</li>
        <li>Request the deletion of your information.</li>
        <li>Object to the processing of your data.</li>
      </ul>
      <p>To exercise these rights, please contact us at <a href='mailto:legal@discord.place'>legal@discord.place</a> or in our <Link href={config.supportInviteUrl}>Discord server</Link>.</p>

      <h2>9. Changes to This Privacy Policy</h2>
      <p>We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page. You are advised to review this privacy policy periodically for any changes.</p>

      <h2>10. Contact Us</h2>

      <p>
        You can reach us via the emails below or on our Discord server.
      </p>

      <div className='mt-2 flex gap-x-2'>
        <Link
          href={config.supportInviteUrl}
          className='rounded-lg bg-black px-3 py-1 text-sm font-medium text-white! no-underline hover:bg-black/70 dark:bg-white dark:text-black! dark:hover:bg-white/70'
        >
          Discord Server
        </Link>

        <Link
          href='mailto:legal@discord.place'
          className='rounded-lg bg-black px-3 py-1 text-sm font-medium text-white! no-underline hover:bg-black/70 dark:bg-white dark:text-black! dark:hover:bg-white/70'
        >
          Email
        </Link>
      </div>
    </>
  );
}
