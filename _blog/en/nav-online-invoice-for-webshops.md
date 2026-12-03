---
title: "Invoicing for a Hungarian webshop: NAV Online Számla and connecting your store"
meta_title: "NAV Online Számla for Webshops: How to Connect | Webnify"
description: "Hungarian webshops must report invoice data to the tax authority. How NAV Online Számla works and how to connect Számlázz.hu or Billingo to your store."
date: 2026-12-03 14:00:00 +0100
categories: [E-Commerce]
tags: [Hungary, Invoicing, NAV, WooCommerce, Shopify]
image: /assets/img/blog/cover-nav-online-invoice-for-webshops.jpg
services: [ecommerce-store-development, website-builder-integration, website-maintenance-optimization]
image_alt: "NAV Online Számla for webshops cover"
---
A webshop that sells in Hungary has to do more than email a PDF invoice. Invoice data must also reach the tax authority, NAV, through its Online Számla system. Set up properly, this happens in the background with every order.

This article explains the setup. It is not tax advice. Confirm your own obligations with your accountant.

## What must be reported

According to NAV, a business must send data about every invoice, modifying invoice and cancelling invoice that falls under the invoicing rules of the VAT Act. Számlázz.hu's guide gives 4 January 2021 as the date from which this has covered all such invoices.

NAV says this applies whether you use invoicing software or write invoices by hand. For a webshop, invoicing software connected to the store is the practical choice.

## How the connection works

There are three parts:

1. **Your store** (Shopify or WooCommerce) creates the order.
2. **An invoicing service** such as Számlázz.hu or Billingo creates the invoice from the order data.
3. **The invoicing service reports the data to NAV** using access details you create in the Online Számla system.

## Setting up NAV access

The steps below follow the guides from NAV and Számlázz.hu.

1. Log in to the Online Számla site as the primary user. Identification goes through the central government login.
2. Create a **technical user**. This is the account the software uses, and only a primary user can create it.
3. Generate the keys. You will have four values: the technical user's name, its password, the XML signature key and the XML exchange key.
4. Enter these four values in your invoicing service's NAV settings.
5. Check that the connection shows as active.

NAV also runs a separate test system. Keys from the test system do not work in the live one, which is a common reason for a failed connection.

## Connecting the store

- **WooCommerce:** both Számlázz.hu and Billingo have plugins on WordPress.org that create invoices from orders.
- **Shopify:** Számlázz.hu has an official app in the Shopify App Store.

Whichever you use, decide these settings on purpose:

- when the invoice is created (on payment or on fulfilment)
- which VAT rate each product uses
- how refunds create a cancelling or modifying invoice
- what happens to orders paid by cash on delivery

## Test before launch

Place a test order for each payment method and check three things: the invoice has the right buyer and VAT details, the customer receives it, and the invoicing service shows the report to NAV as accepted. Then refund one test order and check the correcting invoice.

## Sources

- [NAV: using the Online Számla system](https://nav.gov.hu/Elethelyzetek-adozasa/vallalkozas/Regisztracio-az-Online-Szamla-rendszerben)
- [Számlázz.hu: technical guide for NAV online invoicing data registration](https://tudastar.szamlazz.hu/en/gyik/technical-guide-for-nav-online-invoicing-data-registration)
- [WordPress.org: Számlázz.hu integration for WooCommerce](https://wordpress.org/plugins/integration-for-szamlazzhu-woocommerce/)
- [WordPress.org: Billingo Official for WooCommerce](https://wordpress.org/plugins/billingo/)
- [Shopify App Store: Számlázz.hu, official app](https://apps.shopify.com/szamlazz-hu-1)
