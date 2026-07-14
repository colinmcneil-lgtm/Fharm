# Fharm Wellness — Shopify Theme

Custom Shopify theme for **Fharm Wellness**, a farm-to-scoop nutrition brand: grass-fed collagen, pasture protein, and honest daily essentials.

## Brand

Everything follows the official brand sheet (`Fharm_Brand Sheet.pdf` in the Fharm Brand Folder on Google Drive):

| Token | Color | Hex |
| --- | --- | --- |
| Primary | Bluebird | `#5C82C2` |
| Secondary | Cream | `#F9E5C2` |
| Spot | Rose | `#D4756B` |
| Grounding | Charcoal | `#262626` |

- **Display type:** [Fraunces](https://fonts.google.com/specimen/Fraunces) (Google Fonts)
- **Body type:** [Satoshi](https://www.fontshare.com/fonts/satoshi) (Fontshare)
- **Illustrations:** Romee's farm characters (`assets/illustration-*.png`) — used in the hero, homepage values, About page, and 404.

Colors are theme settings (Theme editor → Theme settings → Colors), so they can be tuned without code.

## Theme structure

- `templates/index.json` — homepage: hero, bestsellers, story, values, collections, testimonials, promise, newsletter
- `templates/page.about.json` — Our story page (assign to a page in admin)
- `templates/page.faq.json` — FAQ page with accordion
- `templates/page.contact.json` — contact page with working contact form
- `sections/main-product.liquid` — product page with trust badges and info accordions (Ingredients / Nutrition facts / How to use)

### Product info accordions

The product accordions read from product metafields first, then fall back to editable text:

| Accordion | Metafield |
| --- | --- |
| Ingredients | `fharm.ingredients` |
| Nutrition facts | `fharm.nutrition_facts` |
| How to use | `fharm.how_to_use` |

Create these in Admin → Settings → Custom data → Products (type: rich text) to give each product its own panel content.

## Launch checklist

1. **Push the theme**
   ```sh
   shopify theme push --store <your-store>.myshopify.com
   ```
2. **Import starter products** — Admin → Products → Import → `setup/products.csv` (6 products across Collagen / Protein / Daily essentials). Add product photography after import.
3. **Create collections** — `Collagen`, `Protein`, `Daily essentials` (automatic collections matching the Type field work well), plus a `Bestsellers` collection for the homepage featured section.
4. **Create pages** — Admin → Online Store → Pages:
   - "Our Story" → theme template `about`
   - "FAQ" → theme template `faq`
   - "Contact" → theme template `contact`
5. **Menus** — Admin → Navigation: main menu (Shop, Our Story, FAQ, Contact) and footer menu (FAQ, Contact, Shipping & Returns, Privacy).
6. **Wire the homepage** — in the theme editor, point the hero buttons, featured collection, and collection list at the collections created above, and upload lifestyle photography to the hero and story sections (the brand illustrations show as placeholders until then).
7. **Metafields** — fill `fharm.ingredients`, `fharm.nutrition_facts`, `fharm.how_to_use` per product.
8. **Before launch** — set shipping rates (free over $75 to match the trust badges), taxes, payments, and legal policies (Settings → Policies); test checkout end to end.
