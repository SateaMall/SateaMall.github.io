# Satea's portfolio knowledge, for the new assistant

| Path                  | Content                                                                                                                                                                       |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docs/satea-*.md`     | The 9 original docs, with the photo exhibitions corrected: who Satea is, background, Ivalua, LIRMM, data and AI projects, student projects, skills, photography, volunteering |
| `docs/letmelens-*.md` | How Let Me Lens and its AI assistant are built, as portfolio projects                                                                                                         |
| `questions.md`        | The test questions: about Satea, about the projects, and the ones to refuse                                                                                                   |

In the docs, each `##` section is one answer that makes sense alone and ends with an "Also asked as:"
line, so they can be split on `##` for a search index.

## Facts that are only on the portfolio site

These are in the `SateaMall.github.io` project, not in the docs:

- Driving licence (category B); open to relocation and business travel anywhere in France.
- Portfolio: https://sateamall.github.io, with the CV in French (`/cv/CV_ALMALLOUHI_FR.pdf`) and English
  (`/cv/CV_ALMALLOUHI_EN.pdf`).
- Fake news detection notebooks and results:
  https://drive.google.com/drive/folders/17DcHbUSssG3ZmoPG9PckYUmQe_I69vxq?usp=sharing
- Example questions in its chat panel: "What is LetMeLens?", "Which AI projects has he built?",
  "How does this chatbot work?"

## Differences with the portfolio site

- **Contact email**: use sate3.mallouhi@live.com, as in the docs. The portfolio site and the two CV PDFs
  still show the Gmail address.
- **Photo exhibitions**: Montpellier City Hall and the Maison des relations internationales, as on the
  portfolio site. Never the Boutographies or La Gacilly festivals: that was a mistake in the first docs.

The portfolio site also describes the first version of the Let Me Lens chatbot: it says that it answers
questions about its creator, and gives its results on 179 questions (99% at k=6, 85% at k=1).

## Things the new assistant must not say

From the writing rules in the portfolio project's `CLAUDE.md`:

- Let Me Lens is a personal SaaS project in production: not a hobby, not a company.
- Ivalua: never "support", "Technical Account Manager" or "configuration work" (paramétrage).
- LIRMM: no migration from Django to Flask.
- Machine learning project: no deep learning, no cross-validation, GridSearch, F-measure or class
  rebalancing, not the figure of 92%, and never that Satea did it alone.
- Data warehouse: no ETL, BI tool or big data (Hadoop, Spark).
- Hairbrb: never that Satea wrote the Node.js server alone.
