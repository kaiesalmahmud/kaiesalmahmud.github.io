---
title: Asking a database questions in plain language
key: text-to-sql
summary: A prototype that turns a question written in plain language into an SQL query and runs it.
period: "Jun to Nov 2023"
where: City Group, Dhaka
role: Machine learning engineer
tools: Python, LangChain, OpenAI API, PostgreSQL, Streamlit
group: earlier
order: 4
links:
  - { label: "Code on GitHub", url: "https://github.com/kaiesalmahmud/DB-Connect" }
---

Business users often need numbers from a database but do not write SQL. I
built a prototype web app where they type a question in plain language and get
the answer from a PostgreSQL database. It was meant for executives who wanted
answers from field operations and accounts data, and it was tested inside the
company.

## How it works

- An agent built with LangChain and GPT-4 looks up the tables, reads their
  structure, writes the SQL query and runs it.
- The answer comes back as a sentence, not as a table of raw results.
- A second model explains the logic of the query in simple words, so the user
  can judge whether the question was understood.
- For each company database I wrote instructions with example questions and
  queries. For the accounts data I also listed the values that a column can
  hold, so the agent could match the words in a question to them.

The agent is told not to change any data. That is only an instruction to the
model, so the app should connect with a read-only database user.

## Other tools in the app

- A page that connects to any PostgreSQL database, with an optional text file
  that describes its tables.
- A page that answers questions about uploaded PDF files.
- A daily operations report for a chosen date, built with fixed SQL queries
  and no language model. It can be downloaded as a CSV file.
