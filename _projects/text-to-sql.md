---
title: Asking a database questions in plain language
key: text-to-sql
cover: cover-sql.svg
diagram: question-to-sql.svg
diagram_alt: >-
  A question goes to a language model, which writes an SQL query. The query runs on PostgreSQL and the answer goes back to the user.
diagram_caption: The path of one question. The question and query are made-up examples.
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
