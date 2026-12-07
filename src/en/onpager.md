---
title: Brochures
description: "Brochures to download about ADHDoTECH's services: for organizations (general information, the introductory lecture, the management workshop, organizational ADHD mapping) and the mentoring program (for mentees, for mentors, and its ESG report)."
organizations:
  - title: General information
    text: Who we are and what we offer organizations, employees and managers.
    file: /media/pdf/adhdotech-onepager-en.pdf
    image: /media/pdf/previews/adhdotech-onepager-en.webp
  - title: Introductory lecture
    text: A one-hour lecture for all employees on ADHD in high-tech, its challenges and its strengths.
    file: /media/pdf/lecture-onepager-he.pdf
    image: /media/pdf/previews/lecture-onepager-he.webp
    note: (in Hebrew)
  - title: Management workshop
    text: A practical workshop that gives managers tools to manage employees with ADHD effectively.
    file: /media/pdf/managers-training-en.pdf
    image: /media/pdf/previews/managers-training-en.webp
  - title: Organizational ADHD mapping
    text: An anonymous survey of employees and managers, and a report with an action plan for your organization.
    file: /media/pdf/org-mapping-en.pdf
    image: /media/pdf/previews/org-mapping-en.webp
mentoring:
  - title: For mentees
    text: "For anyone who wants to join the program: what you get and how it works."
    file: /media/pdf/mentee-onepager-en.pdf
    image: /media/pdf/previews/mentee-onepager-en.webp
  - title: For mentors
    text: For anyone who wants to mentor employees with ADHD in high-tech.
    file: /media/pdf/mentor-onepager-en.pdf
    image: /media/pdf/previews/mentor-onepager-en.webp
  - title: "ESG report: the program's results"
    text: The program's results in 2023–2024, in ESG terms, for organizations and partners.
    file: /media/pdf/esg-report-2023-2024-en.pdf
    image: /media/pdf/previews/esg-report-2023-2024-en.webp
---
{% from "components.njk" import brochures %}
# Brochures to download

Our brochures on our services for organizations and on the mentoring program. Download them and share them with your team or with whoever decides in your organization.

## For organizations

{{ brochures(organizations, "Download") }}

All our services: [Services for organizations](/en/org-solutions)

## Mentoring program

{{ brochures(mentoring, "Download") }}

Details and registration: [Mentoring program](/en/mentoring-program)

Questions? Write to us: [{{ site.email }}](mailto:{{ site.email }})
