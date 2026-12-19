# FastGlow Cosmetics website demo

Responsive pink, white and deep-rose storefront inspired by the supplied skincare reference.

## Features
Responsive navigation and mobile menu; hero, category filters, searchable product catalogue, brand story, editorial section and footer; shopping bag with quantity controls and subtotal; WhatsApp order enquiry builder; configurable hosted payment link; CSV or published Google Sheets product feed; SEO and social-sharing metadata.

## Store configuration
Edit config.js. Set whatsappNumber to the store number in international digits-only format, email to the confirmed customer-care email, paymentUrl to an optional hosted payment link, and googleSheetCsvUrl to the published product CSV URL. Do not put payment secrets or private API keys in frontend files.

## Product catalogue
The included products.csv is demonstration content only. Replace names, descriptions, images, ZAR prices and stock with verified FastGlow catalogue data. Required columns: id,name,category,price,description,image,stock.

To connect Google Sheets: create a sheet with those exact columns in row 1; add one product per row with unique IDs and public HTTPS image URLs; choose File > Share > Publish to web; select the product tab and CSV format; publish; copy the published CSV URL into config.js. The storefront fetches the published feed on page load. Edit rows to update products, add rows to add products, and remove rows to remove products. Do not publish customer information.

## WhatsApp and payments
Checkout opens a prefilled WhatsApp enquiry with customer name, contact details, products, quantities, individual line totals and subtotal. It does not confirm stock or create a confirmed order. The WhatsApp number must be configured. Payment options remain unavailable until a hosted payment URL is supplied. Secure automated payment verification requires a backend and provider webhooks.

## Deployment
Static site. Relative paths work inside the marketplace GitHub Pages subfolder. Before accepting orders, replace demo product data and configure verified business contact and payment details.