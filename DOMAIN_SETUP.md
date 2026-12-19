# Custom Domain Setup Guide — `qualityalphonsomangoes.com`

Step-by-step guide to map **`https://qualityalphonsomangoes.com/`** to this GitHub Pages repository (**`https://github.com/RohanRS/rohanrs.github.io`**, branch **`main`**).

---

## Step 1: Push Your Updated Site to GitHub First

Push the revamped website (including `robots.txt` and `sitemap.xml`) to `main`. Do **not** manually add a `CNAME` file yet — GitHub will create it for you in Step 6.

```powershell
git add .
git commit -m "Revamp site with farm gallery, farmer profile, and SEO files"
git push origin main
```

Confirm your site currently loads at `https://rohanrs.github.io/`.

---

## Step 2: Open DNS Settings in GoDaddy

1. Sign in at **`https://dcc.godaddy.com/`** (GoDaddy Domain Control Center).
2. In your **Domain Portfolio**, click **`qualityalphonsomangoes.com`**.
3. Click the **`DNS`** tab (near the top, next to *Overview* and *Domain Settings*).
4. Confirm you are viewing **`DNS Records`**.
   - If GoDaddy displays a message saying your nameservers are managed elsewhere (e.g., Cloudflare or another host), update the DNS records at that DNS provider instead.

> **Important:** Do **NOT** delete or change any **`NS`**, **`SOA`**, **`MX`**, **`TXT`**, **`SPF`**, **`DKIM`**, or **`_domainconnect`** records. Only update **`A`**, **`AAAA`**, and **`CNAME`** records for **`@`** and **`www`**.

---

## Step 3: Clean Up Conflicting GoDaddy Records & Forwarding

1. **Check Domain Forwarding first:**
   - Scroll down on the **DNS** tab (or open **DNS → Forwarding**) and check if **Domain Forwarding** is set on **`qualityalphonsomangoes.com`** or **`www`**.
   - If forwarding is enabled, click **Delete** to remove it (forwarding locks your `@` `A` record so you can't delete/replace it).
2. **Remove conflicting `A` records on `@`:**
   - Look for existing **`A`** records with Name **`@`** (often one says `Parked`, `WebsiteBuilder`, or an old IP).
   - Click the **trash / Delete** icon (or click **Edit** on the existing `@` `A` record and change its **Value** to `185.199.108.153` — see Step 4).
3. **Remove conflicting `AAAA` records on `@`:**
   - If there are any **`AAAA`** records with Name **`@`** pointing elsewhere, delete them.
4. **Update existing `CNAME` record on `www`:**
   - GoDaddy usually ships with a default **`CNAME`** record: Name **`www`** → Value **`qualityalphonsomangoes.com.`** (or **`@`**). You will edit this exact record in Step 4C (do not create a duplicate `www` CNAME).

---

## Step 4: Add GitHub Pages DNS Records in GoDaddy

Click **`Add New Record`** for each new record below, and click **`Save`** after each one.

### A. Apex Domain (`@`) — Add all 4 `A` records

*(If you edited the existing `@` `A` record to `185.199.108.153`, only add the remaining 3.)*

| Type | Name | Value | TTL |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `185.199.108.153` | `1 Hour` (or `Default`) |
| `A` | `@` | `185.199.109.153` | `1 Hour` (or `Default`) |
| `A` | `@` | `185.199.110.153` | `1 Hour` (or `Default`) |
| `A` | `@` | `185.199.111.153` | `1 Hour` (or `Default`) |

### B. Optional IPv6 (`AAAA` records for `@`)

Optional, but safe to add if you want IPv6 support:

| Type | Name | Value | TTL |
| :--- | :--- | :--- | :--- |
| `AAAA` | `@` | `2606:50c0:8000::153` | `1 Hour` (or `Default`) |
| `AAAA` | `@` | `2606:50c0:8001::153` | `1 Hour` (or `Default`) |
| `AAAA` | `@` | `2606:50c0:8002::153` | `1 Hour` (or `Default`) |
| `AAAA` | `@` | `2606:50c0:8003::153` | `1 Hour` (or `Default`) |

### C. `www` Subdomain — Edit the existing `CNAME` record

1. Find the **`CNAME`** row where **Name** is **`www`**.
2. Click **Edit** (pencil icon).
3. Set:
   - **Type:** `CNAME`
   - **Name:** `www`
   - **Value:** `rohanrs.github.io` *(lowercase, no `https://`)*
   - **TTL:** `1 Hour` (or `Default`)
4. Click **Save**.

> **GoDaddy Note:** If GoDaddy says *"Record already exists"* for `www`, edit the existing `www` record instead of adding a new one. If GoDaddy asks you to confirm replacing a parked/forwarding record, accept it.

### Quick Sanity Check of Your GoDaddy DNS Table
When done, for web routing you should see:
- **Exactly 4 `A` records** for **`@`** → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- *(Optional)* **4 `AAAA` records** for **`@`** → `2606:50c0:8000::153` – `8003::153`
- **Exactly 1 `CNAME` record** for **`www`** → `rohanrs.github.io`
- **No** Domain Forwarding enabled on `@` or `www`

---

## Step 5: Verify DNS Propagation (Wait 10–30 Minutes)

DNS changes usually propagate within **5–30 minutes** (occasionally up to 24 hours). Run these commands in PowerShell:

```powershell
nslookup qualityalphonsomangoes.com
nslookup www.qualityalphonsomangoes.com
```

Expected results:
- `qualityalphonsomangoes.com` returns the **4 GitHub IPs** (`185.199.108.153` – `185.199.111.153`).
- `www.qualityalphonsomangoes.com` resolves to **`rohanrs.github.io`**.

You can also check worldwide propagation at `https://dnschecker.org/` (type `A` for `qualityalphonsomangoes.com`).

---

## Step 6: Connect the Domain in GitHub Pages

1. Open **`https://github.com/RohanRS/rohanrs.github.io`**.
2. Go to **Settings** → **Pages** (left sidebar under *Code and automation*).
3. Under **Build and deployment**, verify:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
4. Under **Custom domain**:
   - Enter **`qualityalphonsomangoes.com`** (no `https://`, no `www.`, no trailing slash).
   - Click **Save**.
5. Wait until the status turns green (**`DNS check successful`**). GitHub automatically commits a **`CNAME`** file to your `main` branch.

> **Important:** After GitHub saves the `CNAME` file, sync your local folder before making future pushes:
> ```powershell
> git pull origin main
> ```

*(Setting the apex domain plus the `www` CNAME record automatically redirects `www.qualityalphonsomangoes.com` → `https://qualityalphonsomangoes.com/`.)*

---

## Step 7: Enable HTTPS

1. Stay on **Settings → Pages** after **`DNS check successful`**.
2. Wait **10–60 minutes** while GitHub automatically provisions the free Let's Encrypt SSL certificate.
3. Once enabled, check **`Enforce HTTPS`**.

*(A temporary certificate warning during the first 15–30 minutes is normal.)*

---

## Step 8: Post-Launch Verification Checklist

- [ ] Open `https://qualityalphonsomangoes.com/` — padlock icon active, all images and sections load.
- [ ] Open `https://www.qualityalphonsomangoes.com/` — redirects cleanly to `https://qualityalphonsomangoes.com/`.
- [ ] Open `https://qualityalphonsomangoes.com/gallery.html` — test filters, lightbox, and `Home` link.
- [ ] Share `https://qualityalphonsomangoes.com/` on **WhatsApp** — confirm link preview shows title + golden mango pyramid (`card-ratnagiri.jpg`).
- [ ] In **Google Search Console** → **Sitemaps**, submit `https://qualityalphonsomangoes.com/sitemap.xml`.
- [ ] *(Optional)* Under GitHub **Account Settings → Pages**, verify ownership of `qualityalphonsomangoes.com` so no other GitHub repo can claim it.

---

## Troubleshooting

| Problem | Fix |
| :--- | :--- |
| **Cannot delete `@` `A` record in GoDaddy** | Domain Forwarding is turned on. Go to **DNS → Forwarding**, delete the forwarding rule, then edit/delete the `@` `A` record. |
| **GoDaddy says "`www` record already exists"** | Click **Edit** on the existing `www` `CNAME` record instead of adding a new one, and replace its Value with `rohanrs.github.io`. |
| **DNS check unsuccessful** | Check `nslookup` output and remove any leftover non-GitHub `A` or `AAAA` records on `@`, then wait 15–30 min and re-save. |
| **Enforce HTTPS stays disabled (>1 hr)** | Check for `CAA` records blocking `letsencrypt.org`. If still stuck, remove the custom domain in GitHub Pages, save, wait 2 minutes, and re-add `qualityalphonsomangoes.com`. |
| **`git push` rejected after Step 6** | GitHub auto-committed `CNAME` to `main`. Run `git pull origin main`, then push again. |
| **Old site still showing in browser** | Test in an Incognito window or run `ipconfig /flushdns` in PowerShell. |
