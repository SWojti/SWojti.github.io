import { mkdirSync, writeFileSync } from 'node:fs';

const contact = 'swojti.apps@gmail.com';
const updated = '10 December 2026';

const privacy = [
  ['Who we are', [
    'Potato is a calorie diary published by a private person. The seller name on the App Store is that person’s legal name.',
    `Contact: ${contact}`,
  ]],
  ['What Potato is', [
    'Potato stores what you eat and estimates calories and macros. A photo estimate is a guess. It is not medical, dietetic, or diagnostic advice.',
  ]],
  ['Data we store', [
    'Account: your email address, and a sign-in through Google if you use it. The password is handled by the sign-in service. We do not keep a readable copy of it.',
    'Body and goals: sex, date of birth, height, weight, target weight, how active you are, and the calorie targets.',
    'Diary: meals, foods, recipes, amounts, and dates. Recipes stay on your account.',
    'Photos: a meal photo you send to the scanner, a recipe photo, and progress photos. Meal and recipe photos you save, and progress photos, are stored for your account in a private folder.',
    'On the phone: a copy of the diary, so it can open without a network, and the sign-in session.',
  ]],
  ['Scanner and recipe import', [
    'When you use Premium to read a meal photo, a typed meal, or a recipe link or caption, that photo or text is sent to our server and then to Google’s Gemini model so it can return an estimate. We use the result to fill the review screen.',
    'We also store the time of each scan or import, tied to your account, so the daily limit can be enforced. The phone cannot edit that limit.',
  ]],
  ['Food search', [
    'A food name or barcode is sent to Open Food Facts and, when needed, USDA FoodData Central to look up a product. Your diary is not sent with that search.',
  ]],
  ['Payments', [
    'Premium is bought from Apple with your Apple ID. Apple processes the payment. We do not see your card number. RevenueCat tells Potato whether Premium is active for your account. It does not receive your diary.',
  ]],
  ['Reminders', [
    'If you allow notifications, the phone schedules a local reminder at 8 pm. That reminder is not sent through our server.',
  ]],
  ['What we do not do', [
    'We do not sell your data. We do not show ads. We do not run a third-party analytics product in the app.',
  ]],
  ['Who else processes it', [
    'Supabase hosts the account, the database, and the private photos.',
    'Google processes a photo or text only when you use the scanner or recipe import.',
    'Apple sells the subscription and can show the app’s seller name.',
    'RevenueCat checks whether the subscription is active.',
    'Open Food Facts and USDA answer food lookups.',
  ]],
  ['How long we keep it', [
    'We keep the account data while the account exists. Delete account in Settings erases the profile, diary, foods, recipes, and photos stored for that account, including the copy on this phone.',
    'Deleting the account does not cancel an Apple subscription. Cancel that with Manage subscription. The period already paid for is not refunded.',
  ]],
  ['Why we use it', [
    'We use the account and diary to provide the app you asked for. We use the scanner data to return an estimate and to enforce the limit. Camera, photo library, and notification access are asked by the phone, and you can refuse them.',
  ]],
  ['Your rights', [
    'If you are in the European Economic Area or the United Kingdom, you can ask for a copy of your data, a correction, or deletion, and you can complain to your data protection authority. In Poland that is the Prezes Urzędu Ochrony Danych Osobowych.',
    `Deletion is done in the app with Delete account. Other privacy requests go to ${contact}.`,
  ]],
  ['Children', ['Potato is not meant for anyone under 16. We do not knowingly collect their data.']],
  ['Changes', [`This policy was updated on ${updated}. The current text is also in the app.`]],
];

const terms = [
  ['The app', [
    'Potato is a calorie diary. Numbers, especially from a photo, are estimates and can be wrong. Potato is not a doctor and not medical advice. Do not use it to diagnose, treat, or decide a medical diet.',
    `These terms are between you and the private person who publishes Potato. The seller name on the App Store is that person’s legal name. Contact: ${contact}.`,
  ]],
  ['Your account', [
    'You need an account for the diary to follow you and for Premium checks. Keep the password to yourself. The diary, foods, and recipes on the account are private to that account.',
  ]],
  ['What you add', [
    'You keep what you write and the photos you add. You let Potato store them for your account, and you let Potato send a meal photo or recipe text to the scanner only to return an estimate.',
    'Do not upload something you have no right to store. Do not use the app to break into the service, to get around the scanner limit, or to overload it.',
  ]],
  ['Premium', [
    'Premium is an auto-renewable subscription sold by Apple. The price and the length, such as a month or a year, are shown in the app before you pay. Payment is charged to your Apple ID.',
    'The subscription renews unless you turn off renewal at least 24 hours before the current period ends. Apple may charge the renewal within 24 hours before that end.',
    'You manage and cancel the subscription in the iPhone settings, under your Apple ID, then Subscriptions. Potato’s Manage subscription row opens that page.',
    'If you cancel, Premium stays on until the end of the period you already paid for. Canceling does not refund that period. A refund is a separate request to Apple, and Apple decides it.',
    'If the purchase screen shows a free trial, any unused part of that trial ends when you buy the subscription.',
  ]],
  ['The service can change', [
    'We can change features, limits, and these terms. The copy in the app is the current one. If we shut the server down, sign-in, sync, and the scanner stop. A diary already saved on the phone can still open.',
  ]],
  ['Responsibility', [
    'Potato is provided as it is. We are not responsible for a decision you make from an estimate, or for a number that does not match the plate.',
    'Nothing here removes rights you have as a consumer under the law of your country of residence in the European Union.',
  ]],
  ['Law', [
    'Polish law applies. If you are a consumer in the European Union, you can also use the courts of your place of residence. Otherwise the courts of Poland decide a dispute.',
    `Questions: ${contact}. These terms were updated on ${updated}.`,
  ]],
];

function esc(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll(contact, `<a href="mailto:${contact}">${contact}</a>`);
}

const head = `<link rel="icon" href="/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@500;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">`;

function bar(current) {
  const link = (href, label, key) =>
    `<a href="${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<header class="bar">
<a class="brand" href="/"><img src="/logo.png" alt="">Potato</a>
<nav>
${link('/potato/privacy/', 'Privacy', 'privacy')}
${link('/potato/terms/', 'Terms', 'terms')}
<!-- APP_STORE: add the App Store badge in this nav when Potato is listed. -->
</nav>
</header>`;
}

function shell({ title, current, heading, intro, content }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${head}
</head>
<body>
${bar(current)}
<div class="page">
<main class="sheet">
<h1>${esc(heading)}</h1>
${intro}
<div class="doc">
${content}
</div>
</main>
<footer>
<p>Potato</p>
<p><a href="/potato/privacy/">Privacy Policy</a> · <a href="/potato/terms/">Terms of Use</a></p>
<p>Contact: <a href="mailto:${contact}">${contact}</a></p>
</footer>
</div>
</body>
</html>
`;
}

function page(title, current, blocks) {
  const body = blocks
    .map(([heading, paragraphs]) => `<section><h2>${esc(heading)}</h2>${paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('')}</section>`)
    .join('\n');
  return shell({
    title: `${title} · Potato`,
    current,
    heading: title,
    intro: `<p class="updated">Updated ${updated}</p>`,
    content: body,
  });
}

const features = [
  ['Diary', 'Log a meal and see what is left for the day.'],
  ['Photo', 'Photograph a plate, then fix the estimate before you save it.'],
  ['Foods', 'Search products, scan a barcode, and keep your own foods.'],
  ['Recipes', 'Save a recipe and log half a serving, one, or more.'],
  ['Progress', 'Record your weight and keep progress photos.'],
  ['Premium', 'Photo scans and recipe import. You pay Apple, and you can cancel in Settings.'],
];

const questions = [
  ['Is a photo an exact calorie count?', 'No. It is an estimate. You can change the foods and the grams before it goes in the diary.'],
  ['What does Premium include?', 'The meal photo, a typed meal description, and turning a messy recipe caption into ingredients.'],
  ['What happens if I cancel?', 'Premium stays until the end of the time you already paid for. Cancel it under Manage subscription.'],
  ['Can I delete my account?', 'Yes. Delete account in Settings removes the diary, recipes, and photos stored for that account.'],
];

const index = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Potato – Calorie diary</title>
${head}
</head>
<body>
${bar('')}
<div class="page">
<section class="hero">
<div class="hero-inner">
<div class="hero-copy">
<h1>Potato</h1>
<p>A calorie diary. Log what you eat, scan a plate, and keep the recipes you actually cook.</p>
</div>
<img class="hero-logo" src="/logo.png" alt="Potato">
</div>
</section>
<section class="block">
<h2>What it does</h2>
<div class="grid">
${features.map(([title, text]) => `<article><h3>${title}</h3><p>${text}</p></article>`).join('\n')}
</div>
</section>
<section class="block">
<h2>Questions</h2>
<div class="faqs">
${questions.map(([title, text]) => `<article><h3>${title}</h3><p>${text}</p></article>`).join('\n')}
</div>
</section>
<footer>
<p>Potato</p>
<p><a href="/potato/privacy/">Privacy Policy</a> · <a href="/potato/terms/">Terms of Use</a></p>
<p>Contact: <a href="mailto:${contact}">${contact}</a></p>
</footer>
</div>
</body>
</html>
`;

mkdirSync('potato/privacy', { recursive: true });
mkdirSync('potato/terms', { recursive: true });
writeFileSync('index.html', index);
writeFileSync('potato/privacy/index.html', page('Privacy Policy', 'privacy', privacy));
writeFileSync('potato/terms/index.html', page('Terms of Use', 'terms', terms));
