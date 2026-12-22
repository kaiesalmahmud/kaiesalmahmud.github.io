---
title: Asking a PostgreSQL database questions in plain language
description: A prototype for City Group executives that translated questions into SQL and explained how it arrived at each answer.
---

## Translating business terms into queries

At City Group in Dhaka, I worked with two kinds of data, field operations
and accounts. Each database had its own vocabulary. I wrote example
questions and matching SQL queries for each one. For accounts, I also
listed the values that particular columns could hold so the model could
match a user’s wording to the stored values.

## Making the answer easy to check

I built a Streamlit interface backed by LangChain and GPT-4. The agent
inspected the PostgreSQL tables, wrote a query, ran it and summarized the
result in a sentence. A second model explained the query in plain
language so an executive could check how the app had interpreted the
question.

For the daily operations report, the questions were already known. I used
fixed SQL queries and let users pick a date and download the report as a
CSV file.
