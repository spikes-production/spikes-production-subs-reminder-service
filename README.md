# AWS Lambda Subscription Expiration Notifier

A serverless Node.js solution that automates customer retention by monitoring subscription expiration dates and triggering notification emails via a centralized API.

## Overview

This AWS Lambda function is designed to run on a daily schedule (Cron). It identifies users whose subscriptions are set to expire in exactly **three days** and have auto-renewal disabled. For each matching record, it authenticates with the backend API and requests an expiration notification email to be sent to the user.

## Features

- **Automated Scheduling:** Designed to be triggered daily via AWS EventBridge (CloudWatch Events).
- **Smart Filtering:** Targets only active subscriptions with `is_auto_renewal = false`.
- **API Authentication:** Securely authenticates as an admin to perform cross-service actions.
- **Dynamic Calculation:** Uses Unix timestamps to precisely determine the 3-day notification window.

## Architecture

1.  **Trigger:** AWS EventBridge (Rule) triggers the Lambda function at a specified time (e.g., 08:00 AM UTC).
2.  **Authentication:** Lambda logs into the API Server using admin credentials to obtain a session cookie.
3.  **Fetch:** Retrieves a list of subscriptions that are "expiring soon" from the API.
4.  **Logic:** Iterates through the list, checking if the `renewal_date` is exactly 3 days from the current date.
5.  **Action:** Calls the `/api/v1/admin/send-expiring-soon-email` endpoint for every match.

