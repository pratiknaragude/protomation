# Protomation website clarity audit and rewrite plan

## Implementation status

Implemented in the working checkout; not deployed:

- Explicit clinic hero, workflow benefits, compatible-tool qualification and consistent call-request CTA.
- Homepage reordered; hiring relocated to `/careers` with a footer link.
- Seven solution scopes explain setup, inputs, limits and staff handoff; pricing cards identify best fit and extra costs.
- Education calculator/FAQ no longer present clinic pricing or a clinic audit as the admissions offer; education has its own delivery explanation.
- Demo and sample labels, monthly report entitlement, account ownership and retention wording aligned.
- Calculator labels describe scenarios; gross-revenue-to-monthly-fee comparison removed from the display.
- Contact expectations, SEO, share-card headline and `COPY.md` updated.

Outstanding: visual/mobile review and the real-buyer 20-second study. Operational claims still need founder evidence; implementation does not independently verify provider behaviour, supported languages, support delivery or legal arrangements. Source findings below describe the audited pre-change site and are retained as the rationale for the changes.

## Scope

Live content reviewed on **25 December 2026** at `https://www.protomation.ai`: `/`, `/solutions`, `/clinics`, `/education`, `/pricing`, `/audit`, `/work`, `/about`, `/security`, and `/contact`. All ten returned HTTP 200. Findings below are grounded in the public HTML text, with repository files used to locate implementation work.

Method: buyer-question review, headline-only scan, offer/deliverable comparison, navigation clarity, and consistency across the enquiry journey. Applied the **cloud-environment:cloud-desktop** skill to attempt rendered inspection and follow its supported fallback guidance. No specialist UI/UX or conversion-copywriting skill is installed in this session. The available Creative Production skill was read and ruled out because its workflow generates visual assets; it does not supply a text audit methodology.

**Limits:** Browser permissions and native input failed, so this is a live-content and information-architecture audit, not a verified visual/mobile audit. HTML can include collapsed FAQs and hidden navigation; their presence does not prove first-screen visibility. The 20-second assessment is an expert prediction, not a timed study with real buyers. Form submission, demo behavior, contrast, responsive layout, animation timing and keyboard access remain untested.

The goal is to make a prospective clinic owner understand, within about 20 seconds:

1. What Protomation sells.
2. Which business it is for.
3. What changes for that business after buying.
4. What the next step costs and produces.
5. What evidence and limits support the claims.

This plan covers message and page order. It does not authorize new product promises, outcome guarantees, or changes to the design system.

## Overall diagnosis

The site already names its audience and lists concrete work: enquiries, appointment booking, reminders, follow-ups, reports, and clinic admin. The audit page and clinic pricing are unusually explicit about price and deliverables. The main problem is not a lack of words; it is that the most useful explanation is spread across the homepage, `/solutions`, `/clinics`, `/audit`, and `/pricing`.

The homepage hero content identifies clinic specialties, then leads with “Every Patient Booked And Followed Up. Automatically.” The benefit is visible, but the category and practical scope appear in a long list underneath. The visitor has to assemble the offer: a done-for-you clinic automation setup that can handle patient enquiry and administrative workflows, starting with one automation or a larger system. Make that offer explicit in the hero.

The site should keep its honest stance on client results. A fictional sample report is useful to demonstrate the deliverable, but it is not proof of results. Label it as an example at the point of use and call the page a demo/sample, not “Proof”.

## Checklist: does the site answer buyer questions?

| Buyer question | Current assessment | Evidence and action |
| --- | --- | --- |
| What are you selling? | **Partial** | “AI automation for clinics” and seven workflows are named, but the homepage hero's main promise does not explain the product. State that Protomation sets up clinic workflows for enquiries, bookings, reminders, follow-ups and admin. |
| Is it for a business like mine? | **Yes for clinics; partial for education** | IVF, dermatology/hair, dental and diagnostic labs are named above the fold and on `/clinics`. Education is presented as a secondary vertical but has a thinner offer and no dedicated pricing. |
| What benefit will I get? | **Partial** | The site connects response, bookings and follow-ups to fewer missed enquiries and less repeat admin. It does not consistently separate likely operational benefits from outcomes that depend on clinic capacity, lead quality and implementation. |
| Can I understand the business in 20 seconds? | **Partial** | Audience and broad outcome appear quickly. The hero subhead is a capability list, while the actual buying model (audit, build, optional management) appears later. Explain the category, job and first step in plain language before the first scroll. |
| Does a service page tell me what I get? | **Partial** | `/solutions` lists seven automations and three points for each. It rarely says the setup inputs, exact handoff, what is included in implementation, dependencies, or limits. `/audit` is much clearer: price, scope, written plan, turnaround and credit are all present. |
| Are headlines direct? | **Mixed** | “Appointment booking” and “AI voice receptionist” are direct. “Small gaps, every day”, “Everything your clinic repeats every day, automated”, “Proof you can check yourself” and “The same five jobs, for admissions” require interpretation or overstate what follows. |
| Do benefits lead, rather than feature lists? | **Partial** | The homepage has relatable missed-enquiry situations, but several sections return to lists of tools and functions. Pair each feature with a concrete operational result and its condition. |
| Is there credible proof? | **Weak** | There are no client results, which is appropriately honest. The report uses plausible-looking invented numbers, and the “Already built” claim has no supporting walkthrough. Reframe this page as a demo and sample output; add real evidence only with permission. |
| Is the price and commitment clear? | **Mostly yes for clinics** | Clinic audit, build starting prices and optional monthly plan are visible. Clarify variable scope and provider usage costs near the price cards. Education visitors currently see clinic pricing language in their FAQ. |
| Is the next step obvious? | **Yes** | “Book a free 20-min call” is consistent and visible. Keep it as the primary CTA. Give the secondary CTA a specific destination and purpose, such as trying the demo. |
| Can I tell what happens after I enquire? | **Mostly yes** | The contact page states the call length and response time; the homepage gives a process. Keep response-time and delivery-time claims consistent and confirmed. |
| Are trust and risk questions answered? | **Partial** | The security page names specific practices and the pricing page covers ownership/no lock-in. Clarify retention, data handling, integration feasibility and human handoff without making unverified guarantees. |
| Is the wording consistent across pages? | **No** | `/education` includes a shared cost FAQ about the clinic audit and clinic automation prices. The source `COPY.md` describes old routes and positioning that differ from the current code. Align the page copy and copy reference after the rewrite. |

## Additional findings confirmed on the live site

- **Education has three clinic leaks:** its cost FAQ quotes a “full clinic system”; its calculator CTA says “Get your real numbers with a Clinic Automation Audit”; its secondary CTA goes to clinic solutions. An admissions buyer cannot follow a fully relevant journey.
- **Reporting entitlement differs:** `/about` says “Every month you see how many consults it booked.” `/work` correctly says reporting is “On the managed plan, every month.” Make the plan condition explicit wherever monthly reporting is promised.
- **Ownership wording differs:** the homepage says data stays in accounts the client owns; pricing and security say accounts are in the client's name “wherever possible.” Explain exceptions in the proposed scope rather than presenting universal ownership.
- **Calculator wording overstates certainty:** the default clinic example displays ₹7,20,000 “Revenue at risk” and 4.5 “Patients lost”; education displays ₹10.1 L and 13.5 “Enrollments lost”. The illustrative disclaimer is useful, but these labels still sound like measured losses. Use “Potential revenue associated with missed enquiries” and “Estimated missed treatment opportunities”; explain assumptions alongside the result. Revenue per patient is not profit, so it should not be presented as a complete break-even calculation for the Managed Plan.
- **The live demo is chat-only in this review:** homepage and `/work` say “Chat with our demo clinic”. An “Already built” voice-caller statement does not give the visitor a voice demonstration. Link the hero to the existing chat demo; add a voice CTA only when a usable voice demo exists.
- **The service page's secondary CTA repeats its current destination:** `/solutions` ends with “See what we automate”, sending visitors back to the same page. Use an actual next step such as pricing or a relevant demo.

## High-priority issues

### P0 — remove distractions and contradictions

1. **Move the ML engineer hiring block out of the clinic sales path.** `HiringNotice` appears immediately after the homepage hero, and `HiringSection` appears before the homepage FAQ. If this is an active role, give it a separate route and link it discreetly from the footer or company navigation. If it is not active, remove it from the marketing journey.
2. **Fix education's clinic pricing FAQ.** `educationFaqs` includes the shared `cost` item, whose answer quotes the clinic audit, single automation, full clinic system and Managed Plan. Give education its own accurate answer, or remove the cost question until the education offer and prices are defined.
3. **Rename `/work` in the navigation and page.** “Proof you can check yourself” is not supported by a fictional sample report. Use a direct label such as “Demo & sample report”; keep the fiction label visible beside the numbers and avoid presenting them as achieved client results.
4. **Create one current copy source of truth.** `COPY.md` is marked built but documents outdated navigation/routes and older positioning. Update it after the wording decisions below, or clearly mark it as historical so future edits do not reintroduce retired language.

### P1 — make the first screen do more work

Rewrite the homepage hero around this order:

- **Who:** IVF, dermatology/hair, dental and diagnostic clinics.
- **What:** Protomation sets up AI-supported workflows for patient enquiries and repeat front-desk admin.
- **Outcome:** more enquiries answered and consultations booked, with staff able to take over.
- **How to start:** book a free 20-minute call; secondary action opens the demo.

Use a short category-led headline and one plain-language subhead. Avoid an absolute promise such as “every patient” unless the product can guarantee that result across channels and operating conditions. Keep the current workflow examples below the hero, where they can explain the value in detail.

### P1 — make each offer page answer the same questions

Use a consistent page pattern for `/solutions`, `/clinics` and `/education`:

1. Who this page is for.
2. The business problem in the buyer's words.
3. What Protomation sets up.
4. What the customer and their staff receive or do.
5. What the workflow needs (calendar/software access, approved answers, staff handoff).
6. What it does not do or what depends on a third party.
7. Demo or example.
8. Price/starting point and next step.

For each solution on `/solutions`, show the trigger/input, the action, the handoff, and the practical benefit. Add a CTA to the relevant next step. Say “we check compatibility in the audit” where a calendar, hospital system, WhatsApp provider or phone setup must be confirmed.

### P2 — tighten supporting pages and claims

- **`/clinics`:** Keep specialty-specific examples. Replace broad “wins the visit” statements with the concrete workflow and qualify outcomes that depend on the clinic.
- **`/audit`:** Preserve this page's clear price, written deliverable, seven-working-day timing and 30-day credit window. Make “credited against your build” and the upfront payment/conditions easy to scan together.
- **`/pricing`:** Keep the four options and explicit “optional” managed plan. Explain what “from” means, what changes a quote, whether provider charges are extra, and what the 30 days of fixes cover.
- **`/education`:** Decide whether this remains a true second offer. If yes, state its workflows, buyer, deliverables, price/quote process and limits independently of clinic content. If not ready, label it as a limited service or remove it from primary navigation until it is.
- **`/work`:** Put the demo first, then a clearly fictional sample report. Replace “Already built” with a demo walkthrough of what exists; do not imply client deployment or measured results.
- **`/about`:** Lead with what the founder personally does for clients and why a buyer should trust the delivery process. Keep team roles factual and current.
- **`/security`:** Keep concrete practices, but verify retention and provider claims. Explain where clinic responsibility begins and when a human takes over. Avoid suggesting that a general statement alone ensures DPDP compliance.
- **`/contact`:** Keep the free-call offer and response window. State what the visitor should bring and what they will leave with, without implying a guaranteed savings result.

## Proposed page order and navigation

Keep the current routes, redirects and design system. Improve the content hierarchy rather than adding new pages by default.

### Homepage

1. Clear offer and audience in the hero, with demo and call actions.
2. Three concrete moments where enquiry handling or follow-up breaks.
3. What Protomation sets up (plain-language workflows).
4. Demo.
5. How delivery works and what the clinic needs to provide.
6. Clinic specialties.
7. Calculator, explicitly marked as an estimate with assumptions.
8. Price starting points.
9. Security/data and ownership.
10. FAQ, founder note and final call CTA.

Move hiring out of this sequence. Consider moving the calculator after the offer/process explanation so visitors understand what the numbers represent first.

### Navigation

Keep **Clinics**, **Solutions**, **Pricing**, **Demo & sample**, **About**, and **Book a call** as the main route labels. Keep Education only if the team is ready to explain and sell it as a distinct offer. Preserve legal and security links in the footer.

## Rewrite sequence

1. **Confirm offer facts before polishing copy.** Verify supported channels and languages, reply/callback speed, booking integrations, medical-question handling, human handoff, delivery times, provider costs, support, data retention and the scope of the Managed Plan. Remove or qualify any claim that cannot be backed today.
2. **Lock the one-sentence positioning.** Draft: “Protomation sets up clinic workflows that answer patient enquiries, book consultations and handle repeat follow-up/admin, using your approved information and connected tools.” Confirm that this accurately describes the sale and service boundaries.
3. **Rewrite the homepage hero and first three sections.** Make the offer and outcome legible at a glance, then show examples instead of repeating a broad promise.
4. **Rewrite `/solutions` and `/clinics` from the same offer facts.** Use the shared page pattern and align every speed, handoff and integration claim.
5. **Resolve the education offer.** Remove clinic-only FAQ answers from it and make a conscious navigation decision.
6. **Rewrite `/work`, `/pricing`, `/audit`, `/about`, `/security` and `/contact`.** Keep their current useful detail; remove ambiguity and unsupported implication.
7. **Update SEO titles/descriptions and `COPY.md`.** Keep metadata consistent with visible page language and current routes.
8. **Review at a 20-second skim.** Show the homepage to someone unfamiliar with Protomation for 20 seconds, then ask them to explain what is sold, for whom, the expected benefit and the next step. Revise if they cannot answer without prompting.

## Content rules for the rewrite

- Use direct nouns and verbs: “book consultations”, “reply to WhatsApp enquiries”, “send reminders”.
- Put the buyer and result before internal language like “system”, “automation” or “five jobs”.
- Distinguish what is included from what depends on clinic software, providers or the clinic's own process.
- Use “can”, “helps” or a clear condition when an outcome is not guaranteed. Do not use “every”, “within minutes”, “in seconds” or “fewer no-shows” without confirmed capability and evidence.
- Label estimates as estimates and fictional examples as fictional beside the claim, not only in a distant note.
- Keep one primary CTA: **Book a free 20-minute call**. Make secondary actions descriptive.
- Use short paragraphs, specific subheads, and one idea per section. Remove headings that sound polished but do not tell a buyer what the section contains.

## Definition of done

- A first-time visitor can identify the product category, target buyer, core workflow and next step from the homepage first screen.
- The buyer can tell what they receive, what it costs (or how a quote is formed), what they must provide and what depends on integrations on the relevant service page.
- Every specific performance, language, privacy and delivery claim has an owner and evidence in the launch checklist.
- Education has no clinic-only pricing or workflow copy.
- Demo/report copy cannot be confused with client proof.
- `COPY.md`, SEO metadata and navigation describe the same current offer and routes.

## The first 20 seconds: required message and proposed copy

A buyer should be able to say: “They build automation for clinics. It handles patient enquiries, booking and follow-up so staff spend less time on repeat work. I can start with one workflow. The first conversation is free.” Price and full scope can follow below; do not force every detail into the hero.

**Recommended hero draft**

- Eyebrow: **AI automation for IVF, skin, dental clinics and diagnostic labs**
- H1: **Automate patient enquiries, bookings and follow-ups.**
- Subhead: **Protomation sets up WhatsApp, website and phone workflows for your clinic, so your team spends less time answering routine questions and chasing appointments. Start with one workflow, connected to the tools you already use.**
- Primary action: **Book a free 20-minute call** → `/contact`
- Secondary action: **Try the clinic chat demo** → homepage demo section (add a stable anchor during implementation).
- Supporting line: **We check your workflow and software before quoting a build. Ongoing management is optional.**

The headline states the work; the subhead supplies the provider, channels and benefit. It avoids guaranteeing that every enquiry becomes a booked patient. The integration sentence must retain the compatibility check; do not imply every clinic system is supported.

For a later buyer study, show the actual first viewport for 20 seconds without explaining the business, then hide it. Ask five unfamiliar clinic decision-makers: “What do they sell?”, “Who is it for?”, “What would change for your staff?”, “Is this software you install yourself or a service?”, and “What would you click next?” Suggested acceptance threshold: at least four of five answer the category, audience and next step accurately. Record wrong interpretations verbatim and revise. This study has not been run.

## Headline rewrite inventory

These are proposed drafts for implementation, not changes already published.

| Location | Live wording | Problem | Proposed wording |
| --- | --- | --- | --- |
| Home hero | Every Patient Booked And Followed Up. Automatically. | Universal booking outcome; no clear category in H1 | Automate patient enquiries, bookings and follow-ups. |
| Home problem section | Small gaps, every day. | Meaning depends on the next sentence | Missed enquiries and forgotten follow-ups cost your clinic opportunities. |
| Home service list | What we automate. | Direct but generic | Clinic tasks we can automate for your team. |
| Home/demo | Try it yourself. | Does not name what is available | Try a patient enquiry in our clinic chat demo. |
| Home audience | Built for clinics where every patient counts. | Could describe any clinic business | Workflows for IVF, skin, dental clinics and diagnostic labs. |
| Solutions hero | Everything your clinic repeats every day, automated. | Unlimited scope | Automate your clinic's booking, follow-up and admin workflows. |
| Clinics hero | AI automation for clinics where every patient counts. | Audience is named, but result is vague | Handle patient enquiries and follow-ups across your clinic. |
| Education hero | Every lead called within minutes. Every counselling session booked. | Implies universal contact and booking | Automate admissions enquiries, callbacks and counselling bookings. |
| Education jobs | The same five jobs, for admissions. | Requires context from another page | From a new enquiry to a booked counselling session. |
| Work hero | Proof you can check yourself. | Sample data is not evidence of client outcomes | Try the clinic demo and view a sample report. |
| Audit hero | Find out what's worth automating first. | Useful benefit; could be more tangible | Get a clinic automation plan and a fixed build quote. |
| Pricing hero | Clear prices. A fixed quote before you commit. | Generic, but cards provide specifics | Clinic automation setup and ongoing support prices. |
| About principle | Measured in bookings | Too narrow for reports/admin; monthly entitlement unclear | Measure the workflow you choose to automate. |
| Final CTA | Find out how many patients you're missing. | A short call cannot establish exact losses | Find the first clinic task worth automating. |
| Contact hero | Book a free 20-minute call. | Already clear | Keep; explain the call outcome beneath it. |
| Security hero | How we handle your patients' data. | Already direct and relevant | Keep. |

## Page-by-page questions and target sequence

**Homepage:** “Is this for me?”, “What do you set up?”, “Why would I buy?”, “Can I see an example?”, “Where do I start?” Audience and call action are answered; the done-for-you model and operational benefit need a more explicit first-screen explanation. Use the proposed homepage sequence above. Keep the concrete 9:40pm enquiry example but replace “They booked elsewhere” with a possible consequence, not an assumed fact about every patient.

**Solutions:** “What exactly will you deliver?”, “What does my team still do?”, “Does it work with my software?”, “How will success be checked?” Capabilities are answered; implementation and acceptance criteria are mostly missing. Target sequence: offer → jump links → seven workflow sections → compatibility and handoff → delivery process → starting prices → call CTA. Avoid a self-link as the secondary final CTA.

**Clinics:** “Have you considered my specialty?”, “Which task should I start with?”, “Can you work across branches?” Specialties and branch capability are named, but cards mostly describe patient behaviour. For each specialty, show one example trigger → workflow → staff handoff → intended benefit. Link to that solution before inviting the visitor to use a calculator. Avoid unsupported generalisations such as “Most enquiries start on Instagram”.

**Education:** “Do you understand admissions?”, “What will my counsellors receive?”, “What does this cost?”, “Why am I being sent to a clinic audit?” The workflow is understandable but the commercial journey is inconsistent. Keep a separate audience page, rewrite all clinic-specific CTAs/FAQ answers, state that scope and costs are confirmed on the call until education terms are settled, and add its own delivery outline. Do not silently reuse clinic price commitments. Proposed subhead: “We set up enquiry replies, callbacks, qualification and calendar booking for study-abroad, upskilling and coaching businesses, so counsellors spend less time chasing leads.”

**Audit:** “What am I paying for?”, “What will I receive?”, “When?”, “Do I have to buy a build?” Most answers are already present. Sequence: deliverable + ₹15,000 → what we review → written plan and walkthrough → seven-working-day timing and prerequisites → payment/credit terms → free introductory call. Add an explicit answer that the plan is yours to keep and whether there is any obligation to purchase a build. Confirm the latter before publishing it.

**Pricing:** “Which option fits?”, “What changes the quote?”, “What is extra?”, “What happens without the monthly plan?” Price options and provider charges are answered; scope boundaries and self-management are partial. Add a comparison with best fit, included workflow scope, usage costs, support period and optional management. Define how pilot targets and acceptance are agreed. Keep fees unchanged unless the founder changes the commercial offer.

**Demo & sample:** “What can I actually try?”, “Is this live client work?”, “Does this show real bookings?” The fictional labels are good. Put an explanation of the demo's limits beside it: sample answers and simulated bookings, with no real appointment created if that matches its actual behaviour. Use “Sample monthly report — included with the Managed Plan”. Replace the unsupported voice-caller paragraph with a reviewable walkthrough when available. Never manufacture testimonials or client metrics.

**About:** “Who builds this?”, “Who supports me?”, “Why can I trust the work?” The founder and designer are named. Explain responsibility during setup, the 30 days of fixes, and the optional managed period consistently with pricing. Replace “grow their reach” with the concrete clinic work. Proposed bio opening: “Pratik Naragude designs and builds the enquiry, booking and follow-up workflows your clinic chooses to automate. He is your contact through setup.” Confirm support arrangements before expanding that promise.

**Security:** “What information is processed?”, “Who can access it?”, “What happens to medical questions?”, “Can I delete recordings?” Handoff and general practices are addressed; access, provider limits and deletion process need specificity. Keep this page factual and understandable. State only verified storage, access, retention and provider arrangements; explain deployment-specific details in the agreed scope and DPA.

**Contact:** “Am I booking immediately or requesting a time?”, “What happens next?”, “Is the call free?”, “Why do you need these details?” The body clarifies a reply is needed, but the hero says “Book”. If the current form remains a request, use **Request a free 20-minute call**, followed by “Tell us which task takes up your team's time. We reply within 6 working hours to arrange a call.” Explain that the discussion identifies a possible first workflow and whether an audit is appropriate. Review required fields: name, business, one contact channel and business type may be enough initially; make city/second contact channel optional if delivery does not require them.

## Service copy model: features connected to benefits

Each section should include a short example and a concrete deliverable. These are draft scope descriptions to confirm against the actual implementation offer.

| Workflow | Proposed benefit explanation | What the buyer should see in scope |
| --- | --- | --- |
| Appointment booking | Patients can request an available appointment without your receptionist repeating the same scheduling conversation. | Agreed booking channels, supported calendar, slot rules, confirmation, reschedule path and staff exception handling. |
| Reminders and follow-ups | Send the agreed reminders without staff maintaining a separate daily calling list. | Trigger and schedule, approved message templates, stop/reschedule rules and handling of failed deliveries. |
| WhatsApp and website chat | Answer routine questions from clinic-approved information and send unresolved enquiries to staff. | Knowledge sources, supported channels, escalation path, ownership and update process. |
| AI voice receptionist | Handle agreed routine call types and pass medical or unusual requests to the clinic team. | Number/forwarding setup, supported languages, call types, availability, disclosure and handoff rules. |
| Ad lead handling | Collect the details your team needs and help interested leads reach the next booking step. | Lead sources, qualification questions, contact rules, destination CRM/calendar and reporting definition. |
| Reports on WhatsApp | Deliver approved documents through the agreed workflow, reducing manual sending and collection enquiries. | Supported report source, recipient checks, consent rules, delivery status and failed-send handoff. |
| Clinic software workflows | Move agreed information between supported tools so staff repeat fewer data-entry tasks. | Named systems, data fields, direction of updates, permissions, error alerts and manual fallback. |

Do not make all seven capabilities sound included in every purchase. Clarify the selected scope in the quote. A booking example can illustrate behaviour without promising increased revenue or a reduced no-show percentage.

## UI/UX follow-up before implementation is signed off

Visual checks are pending, not findings of current defects. Inspect the actual homepage at desktop and mobile sizes to confirm that the category, headline, subhead and main CTA are visible together without excessive hero height. Check that motion does not delay the message, the mobile menu has readable labels, service anchors leave headings visible beneath the header, and the calculator does not dominate the offer explanation. Verify text contrast, focus visibility, touch targets, accordion use and form labels/errors. Run the 20-second buyer study separately; a technical check cannot establish comprehension.

## Implementation order and evidence

1. **First pass:** hero copy, hiring relocation, education clinic-language leaks, reporting conditions and demo/sample labels. Success means the live contradictions listed above are removed and the hero answers category/audience/benefit/next step.
2. **Second pass:** solution scopes, specialty examples, offer comparison, contact expectations and revised section order. Success means a buyer can describe what they receive and what is extra without calling the founder.
3. **Third pass:** confirm operational claims, align SEO and `COPY.md`, review the actual mobile/desktop experience, then perform the timed buyer study. Track call requests and qualified enquiries as business outcomes; do not invent a conversion uplift target without a baseline.

Live source text from this review is saved outside the checkout at `/workspace/protomation-audit/` (one text file per reviewed route). Only `plan.md` was changed in the repository during this revision.

## Implementation validation

- ESLint and copy rules passed after the final source edits.
- Typecheck and production build passed; `/careers` is generated and included in the sitemap.
- Existing unit suite: 6 files, 42 tests passed.
- Production server checks: 53/53 routes, redirects and sitemap checks passed.
- Production HTML assertions confirmed the revised hero, careers relocation, education calculator/FAQ separation, demo disclaimer and removal of the gross-revenue fee comparison.
- Visual and mobile usability, provider operations and the real-buyer comprehension study remain unverified. No deployment was performed.

## Responsive visual check

Reviewed the homepage in native Chrome at approximately 1180px and 500px content widths. The longer navigation crowded the logo at desktop width; changed the full navigation and header call action to the 1280px breakpoint, retaining the menu below it. Rebuilt and confirmed the overlap is gone. The narrow layout wraps the hero and stacks both CTAs; its menu opens successfully. Screenshots are in `/workspace/shared/previews/`. This is a narrow desktop-window check, not phone device emulation or a complete all-page mobile audit; DevTools is blocked in this browser. An interactive hosted preview still needs port 3000 configured in HTTP Previews.
