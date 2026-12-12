---
title: "Trusted email domains"
date: 2026-12-12
---

Trusted email domains lets Atomicwork admins control who can raise requests over email. I owned it end-to-end as the designer and frontend engineer, and this is how I designed it, why I scrapped my first version after building it, and how I rebuilt it around what admins actually needed.

## Context

Atomicwork is an ITSM platform. Employees use it to raise requests and report issues to teams like IT, HR or finance, either on the platform, through Atom (the AI coworker for IT Support) in Slack or Teams, or simply via email. Each team has its own inbound address, and every email sent to it becomes a request.

Team addresses are usually easy to guess, something like it@company.com. Anyone who knew the address could raise a request, and if they didn't already exist on the platform, they'd be created as an employee.

That meant a complete stranger could end up with access to the company's Atomicwork portal, where they could raise more requests and track their own. For an enterprise product, that's a real security risk.

There was a fix, sort of. The backend had a whitelist of domains for every customer: senders from those domains were created as employees, and everyone else was created as a guest. But:

- only our engineers could edit it,
- only when a customer asked,
- and by default it was empty, which meant everyone was trusted.

A few customers told us they wanted control over this list themselves. So the problem was simple:

- As an admin, I want to decide who can create requests via email, so that only the right people are added as users.
- As an admin, I want to decide what happens when someone I haven't approved emails us, so that nobody gets access by accident.

## The solution

We brought the whitelist into the UI as trusted email domains, a single setting under Security settings. Emails go to individual workspaces, but who you trust is an org-wide decision, so it made sense to keep it in one place.

- Admins add the domains they trust. Senders from those domains are created as employees.
- Once at least one domain is added, admins pick what happens to everyone else: add them as guests (the default), or ignore the email entirely. Ignoring was new; before this, it was only ever employee or guest.
- With no domains added, nothing changes and everyone is still trusted. This way it wasn't a breaking change for existing customers.

![Trusted email domains entry under Organization Security settings](../../assets/notes/trusted-email-domains/security-settings.jpg)

## Designing around the backend

The backend APIs already existed, and everyone around me said the same thing: the backend's done, just build the frontend and connect it. So I started with the (incorrect) assumption that the backend wouldn't need to be touched. I was also excited to build my first feature, so I sped through the design phase and started implementation. After all, it's a simple, straightforward feature.

The APIs could add one domain, add many domains, and remove one domain. That's it. Editing was a hack (delete the old domain, add a new one), and there was no way to remove many at once. I designed around that and ended up with:

- A table of trusted domains, with who added or updated each one and when, plus options to edit or delete a row. The fallback setting, shown upfront.
- A modal for adding one or many domains. If some domains in a batch were invalid, they were flagged only after submitting, while the valid ones were still added.
- A format check in the frontend before adding, then an MX check in the backend after.

![First version of Trusted email domains showing a table of domains with Created by and Last modified columns, and the fallback setting at the top](../../assets/notes/trusted-email-domains/v1-table.png)

![First version modal for adding one or many trusted domains](../../assets/notes/trusted-email-domains/v1-add-modal.png)

It 'technically' worked, but it was needlessly complex.

- **It's just a list of domains.** Tables are useful when there's metadata worth scanning, and adding meta simply to create more columns was useless noise.
- **The fallback doesn't matter until you've added a domain.** Showing it upfront wasn't right because the fallback is a secondary setting. Moving it below the table wouldn't be ideal either, because a growing table would push it out of the fold.
- **One check ran before adding a domain, the other after.**
  - Format check: before a domain was added.
  - MX check: only after it was saved.
  - So a domain could pass one, get added, then fail the other, and the admin would only find out the next time they opened this page.

**The real issue was where I'd started.** Those APIs were built for a world without a UI, where an engineer stepped in and updated the list whenever a customer asked. The APIs were exactly what an engineer needed to get that task out of the way, but an admin managing their own list doesn't think the way an engineer does.

## Back to the drawing board

So I did what I'd do for any other feature: figure out the ideal experience first. It ended up being a single page with a few states. I got feedback on the design before writing any code, and only then went back to the backend engineer.

This time, instead of asking what the APIs allowed, I asked what he'd need to change for this experience to work. He built the new APIs and shared the PR, and I picked it up from there. This worked a lot better.

![Redesigned Trusted email domains page in its empty state with a single input field](../../assets/notes/trusted-email-domains/v2-empty-state.png)

![Redesigned Trusted email domains page with six domains added as pills and the fallback setting shown below](../../assets/notes/trusted-email-domains/v2-populated-state.png)

## The details

Swapping a table for a field was only part of the job. Most of the work was in the small stuff, in both the experience and the implementation.

1. **The fallback shows up only when it matters.** Here's how it appears and disappears as domains are added and removed.

   <video src="/notes/trusted-email-domains/enter-domain.mp4" autoplay loop muted playsinline controls></video>

2. **Domains become pills.** Type a domain and hit comma or enter to turn it into a pill. Paste a comma-separated list and each domain gets its own pill.

   <video src="/notes/trusted-email-domains/typing-into-field.mp4" autoplay loop muted playsinline controls></video>

3. **Not everything becomes a pill.** Only entries that pass the format check turn into pills. Anything else stays as text with an inline error, so you can fix it right there.

   ![Inline validation error highlighting an invalid domain](../../assets/notes/trusted-email-domains/v2-validation-error.png)

4. **Deleting works the way your keyboard expects.**
   - Delete: turns a pill back into plain text, then removes it character by character.
   - Option+delete: empties a pill in one go.
   - Cmd+delete: clears everything before the cursor.

   <video src="/notes/trusted-email-domains/kb-actions.mp4" autoplay loop muted playsinline controls></video>

5. **All or nothing on submit.** Invalid domains are highlighted on submit (due to the MX record check), so you fix or remove them and submit only valid domains.

   <video src="/notes/trusted-email-domains/invalid-domain-check.mp4" autoplay loop muted playsinline controls></video>

6. **Two checks before submission.** So a domain that would fail can never get added in the first place.
   - **Domain format, as you type.** A semantic check so the list doesn't fill up with gibberish.

     ```regex
     ^\S+\.[a-zA-Z]{2,}$
     ```

     - No spaces
     - At least one dot
     - Only letters after the last dot (at least 2), which covers both short & long TLDs

     <video src="/notes/trusted-email-domains/semantic-check.mp4" autoplay loop muted playsinline controls></video>

   - **MX records, on submit.** Something can look like a domain and still not be a real one. Every domain is checked for MX records, which is how developers usually check that a domain actually exists.

## What I learned building what I designed

- **Don't let the backend design the experience.** I started out treating the existing APIs as fixed, and my first version showed it. They were built for engineers, not users, who don't care how the backend works. It showed me how enterprise products end up clunky: design bends around rigid architecture.
- **Know when to push for backend changes.** I didn't push at first, because everyone said the backend was done. Now I start with the ideal experience and then ask: can the current system support it? If not, how big is the change, and what halfway point is worth taking?
- **Keep PRs small & reviewable.** One-shotting didn't help, and it's crazy to share a 1,000-line PR and expect my dev to review it 😅. Logical, stacked PRs of 300 to 400 lines were much easier for my engineer teammate, and made it easier to resolve comments and improve the code in small steps.
- **Building it yourself builds empathy.** I understand APIs much better now, and have more empathy for the engineers who work with them. Theory only gets you so far.

Doing it once gave me the confidence to do it again. It took longer than I'd care to admit, but it was the first time I owned a feature from the experience all the way to shipped code. I fear there's no going back now. Designing something and then building it exactly the way I meant it is way too empowering not to do again.

That confidence carried straight into my next piece of work, revamping Atomicwork's Spotlight search. But that's for another day.
