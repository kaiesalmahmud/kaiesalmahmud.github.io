---
title: Asking a database questions in plain language
key: text-to-sql
summary: A prototype that turns a question written in plain language into an SQL query and runs it.
period: "Jun to Nov 2023"
where: City Group, Dhaka
role: Machine learning engineer
tools: OpenAI API, LangChain, PostgreSQL
group: earlier
order: 4
---

Business users often need numbers from a database but do not write SQL. I
built a prototype that takes a question in plain language, generates the SQL
query with a large language model, and returns the result from a PostgreSQL
database.

It was meant for executives who wanted answers from field operations data. The
prototype was tested inside the company.
