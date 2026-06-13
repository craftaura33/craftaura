# CraftAura Website - Setup & Deployment Guide

This is a complete website for your handmade keychains/crafts business with:

- 🛍️ Public storefront (product listing, product details, cart, checkout)
- 🔐 Admin panel (add/edit/delete products, view & manage orders)
- 🚚 Delivery charge calculator based on Indian state + order amount
- 📧 Order notification emails sent to craftaura33@gmail.com

No prior coding experience needed - just follow the steps below carefully.
Total cost: **Rs. 0** (all services used have free tiers).

---

## PART 1: What you need to create (all free)

1. A **GitHub** account - https://github.com/signup
2. A **MongoDB Atlas** account (free database) - https://www.mongodb.com/cloud/atlas/register
3. A **Vercel** account (free hosting) - https://vercel.com/signup (sign up using your GitHub account, it's easiest)
4. Your **Gmail account** (craftaura33@gmail.com) with an "App Password" (steps below)

---

## PART 2: Set up your free database (MongoDB Atlas)

1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account.
2. When asked, create a **free "M0" cluster** (it's free forever, ~512MB storage - plenty for a small store).
3. **Create a database user**:
   - Go to "Database Access" in the left menu → "Add New Database User"
   - Choose a username and password (write these down - you'll need them)
   - Give it "Read and write to any database" permission
4. **Allow network access**:
   - Go to "Network Access" in the left menu → "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0) - this is fine for this project
5. **Get your connection string**:
   - Go to "Database" → click "Connect" on your cluster
   - Choose "Drivers" → copy the connection string. It looks like:
     ```
     mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```
   - Replace `<username>` and `<password>` with the database user you created in step 3
   - Add a database name before the `?`, e.g.:
     ```
     mongodb+srv://myuser:mypass@cluster0.xxxxx.mongodb.net/craftaura?retryWrites=true&w=majority
     ```
   - **Save this full string** - this is your `MONGODB_URI`

---

## PART 3: Set up Gmail App Password (for order emails)

Gmail requires an "App Password" (not your normal password) for apps to send emails.

1. Go to your Google Account: https://myaccount.google.com/security
2. Enable **2-Step Verification** if it isn't already on (required for App Passwords)
3. Go to https://myaccount.google.com/apppasswords
4. Create a new App Password:
   - App name: type "CraftAura Website"
   - Click "Create"
5. Google will show you a **16-character password** (like `abcd efgh ijkl mnop`)
6. **Copy this** (remove spaces) - this is your `GMAIL_APP_PASSWORD`

> Note: This must be done on the Gmail account that will SEND the emails
> (craftaura33@gmail.com). It can also be the account that RECEIVES order emails.

---

## PART 4: Get the code onto your computer & GitHub

### Option A: Using GitHub directly (no terminal needed)

1. Unzip the project folder you downloaded from Claude.
2. Go to https://github.com/new and create a new repository called `craftaura` (keep it Private if you prefer).
3. On the new repo page, click "uploading an existing file" and drag in ALL the files/folders from the unzipped project (except `node_modules` and `.next` if present - these shouldn't be included).
4. Click "Commit changes".

### Option B: Using terminal (if you're comfortable)

```bash
cd craftaura
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/craftaura.git
git push -u origin main
```

---

## PART 5: Deploy to Vercel (make it LIVE)

1. Go to https://vercel.com and log in (with GitHub).
2. Click "Add New..." → "Project".
3. Import your `craftaura` GitHub repository.
4. Before clicking Deploy, expand **"Environment Variables"** and add the following
   (one by one - Name on the left, Value on the right):

   | Name | Value |
   |---|---|
   | `MONGODB_URI` | your MongoDB connection string from Part 2 |
   | `ADMIN_EMAIL` | the email YOU will use to log into /admin (e.g. `craftaura33@gmail.com`) |
   | `ADMIN_PASSWORD` | a strong password of your choice for admin login |
   | `ADMIN_SESSION_SECRET` | any long random string - e.g. generate one at https://randomkeygen.com (use a 64-character "CodeIgniter Encryption Key") |
   | `GMAIL_USER` | `craftaura33@gmail.com` |
   | `GMAIL_APP_PASSWORD` | the 16-character app password from Part 3 (no spaces) |
   | `ORDER_NOTIFY_EMAIL` | `craftaura33@gmail.com` |

5. Click **"Deploy"**.
6. Wait ~2 minutes. Vercel will give you a live URL like:
   ```
   https://craftaura-yourname.vercel.app
   ```
   **This is your live website!** Share this link with customers.

---

## PART 6: Using your website

### Adding products (Admin)

1. Go to `https://your-site.vercel.app/admin/login`
2. Log in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` you set in Vercel env variables.
3. Click **"+ Add Product"**.
4. Fill in:
   - Product name, description, price, stock quantity, category
   - **Image URLs**: Since this project doesn't include file upload, upload your product
     photos to a free image host first:
     - https://postimages.org (no account needed) - upload, then copy the "Direct link"
     - or https://imgur.com
     Paste the direct image link(s) into the "Image URLs" box, one per line.
5. Click "Add Product" - it instantly appears on your live site!
6. Edit/Delete anytime from the Admin dashboard.

### Viewing orders (Admin)

- Go to `/admin/orders` to see all orders placed by customers.
- Click "View" on any order to see full details and update its status
  (Pending → Confirmed → Shipped → Delivered).
- Every new order also sends an email to `craftaura33@gmail.com` automatically.

### Customer experience

- Customers visit your site, browse products, add to cart, and checkout.
- They cannot edit or see admin pages (these are protected by login).
- At checkout, they select their state - delivery charge is calculated
  automatically and shown before they place the order.

---

## PART 7: Customizing delivery charges

Open the file `lib/delivery.js` in your code. You can edit:

- `FREE_DELIVERY_THRESHOLD` - the order amount (currently Rs. 399) above which
  cheaper delivery rates apply
- `ZONE_RATES` - the delivery price for each zone, below/above the threshold
- `STATE_ZONE_MAP` - which Indian state belongs to which zone (e.g. mark your
  own state as "local" for the cheapest rate)

After editing, commit & push the change to GitHub - Vercel will automatically
re-deploy your site with the new rates within a minute or two.

---

## PART 8: Getting a custom domain (optional, later)

Your site works fine on the free `.vercel.app` address. When ready for a
custom domain (e.g. `craftaura.in`):

1. Buy a domain from a registrar (e.g. GoDaddy, BigRock, Namecheap) - `.in`
   domains are often available for Rs. 100-500/year, especially during sales.
2. In your Vercel project, go to "Settings" → "Domains" → add your domain.
3. Follow Vercel's instructions to update your domain's DNS settings at your registrar.

---

## Troubleshooting

- **"Application error" on the live site**: Check Vercel → your project →
  "Deployments" → click the latest deployment → "Logs" to see the error.
  Most common cause: a missing or incorrect environment variable.
- **Order emails not arriving**: Double-check `GMAIL_APP_PASSWORD` has no
  spaces, and that 2-Step Verification is enabled on the Gmail account.
  Also check the Spam folder.
- **Can't log into /admin**: Make sure `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and
  `ADMIN_SESSION_SECRET` are all set correctly in Vercel's environment
  variables, then redeploy (Vercel → Deployments → "..." → Redeploy).
- **Made code changes locally?** Push to GitHub - Vercel auto-deploys every
  push to the `main` branch.

---

## Running locally (optional, for testing before deploying)

If you have Node.js installed on your computer:

```bash
cd craftaura
npm install
cp .env.example .env.local
# Edit .env.local and fill in your real values
npm run dev
```

Then open http://localhost:3000 in your browser.
