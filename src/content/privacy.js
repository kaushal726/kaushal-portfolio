import { links } from "./site";

// Says what the code really does. Change it together with api/src and lib/.
export const privacyText = `You can read everything here without an account. There are no ads and no tracking.

## When you sign in with Google

Google sends your name, picture, email address and account ID. Your name and picture appear next to what you publish. Your email is only used to recognise your account, and is never shown to visitors.

I can’t see your password, your mail or anything else in your Google account.

## When you publish

- Articles, posts and guestbook notes become public after I approve them
- Likes are shown as a number, not as names
- For a guestbook note, a scrambled form of your internet address is kept to stop spam. It is cleared after a day, when the next note arrives

## When you write to me

The contact form sends your name, email and message to my inbox through EmailJS.

## On your device

Your browser keeps your sign-in, your unsent draft and your own waiting note, so they are there when you come back. Signing out removes the sign-in.

## Who else is involved

Netlify serves the pages, Cloudflare stores the posts, and Google provides the sign-in and the fonts. I don’t sell your data or share it with anyone else.

## Delete it

You can delete your own posts at any time. To remove your account or a guestbook note, write to **${links.email}** and I will delete it.`;
