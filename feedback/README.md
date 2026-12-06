# Client feedback survey — Inner Journey Consulting

A short, annual satisfaction survey for **adult clients**: 8 statements rated
1–5 (Strongly disagree to Strongly agree), the client's county, and two
optional comment questions. It complements the longer MHSIP survey the
counties already run.

The survey is a **Google Form** in Inner Journey's Workspace. This folder holds
the script that creates it and the two website pages that hand it out:

| Address | What it is |
|---|---|
| innerjourneymke.com/feedback/ | Sends clients straight to the survey. |
| innerjourneymke.com/feedback/?s=jordan-sample | The same, with that staff member's name filled in. This is what each QR code opens. |
| innerjourneymke.com/feedback/codes/ | **Staff only** (not linked from the site): everyone's QR code, ready to print. |

    config.js               Settings: the survey link, its staff field, which roles get a code.
    index.html              The /feedback/ page.
    codes/index.html        The QR code page.
    survey/CreateSurvey.gs  Apps Script that creates the Google Form and its responses sheet.

## Safeguards

Tying a response to a staff member and a county makes it much less anonymous,
so the survey works like this, as agreed with Carl:

1. **Only the Clinical Director sees the responses.** Keep the responses sheet
   shared with Carl alone. Staff get summaries, ideally once they have a
   handful of responses, not individual answers.
2. **Clients answer privately**, on their own phone and in their own time, not
   while their worker watches. The QR code page tells staff this.
3. **The survey says so** at the top: answers go to the Clinical Director, not
   directly to the worker.

The survey doesn't ask for names or email addresses.

## Setting it up (once)

1. Sign in to Google as **Carl**, or whoever should own the survey and its
   responses. Whoever runs the script owns both.
2. Go to **script.google.com > New project**. Replace everything in `Code.gs`
   with [`CreateSurvey.gs`](https://raw.githubusercontent.com/Inner-Journey-Consulting/website/main/feedback/survey/CreateSurvey.gs)
   and press **Save**.
3. Choose **createSurvey** in the function menu and press **Run**. Allow the
   permissions (it creates a form and a spreadsheet in your Drive). Google may
   warn that the app isn't verified: choose **Advanced**, then **Go to...**.
4. The **Execution log** lists the survey link, the staff field (`entry.NNNN`),
   an edit link and the responses spreadsheet. Put the first two in
   `config.js` as `formUrl` and `staffEntry`.
5. Open the survey link in a private browser window, **signed out**, to check
   that someone without an Inner Journey account can answer it. If it asks
   them to sign in, two settings can cause it:
   - In the form, **Settings > Responses**: turn off "Restrict to users in
     Inner Journey Consulting".
   - In the Google Admin console, **Apps > Google Workspace > Drive and Docs >
     Sharing settings**: allow sharing forms outside the organization.

   If Google asks you to **Publish** the form, do that too.

## Each December

- Staff hand out their QR codes (from `/feedback/codes/`) to adult clients.
- To keep each year's answers apart, add a column or filter by the timestamp
  in the responses sheet, or make a copy of the form for the new year and
  update `formUrl` and `staffEntry` in `config.js` (a copied form has new IDs;
  get them with **More (⋮) > Get pre-filled link**).
- Outside the survey period, set the form to **not accepting responses**, or
  blank out `formUrl`; the page then says the survey isn't open.

## Who gets a QR code

Everyone on the team page whose roles include one of `rolesWithCodes` in
`config.js`: Psychotherapist, Youth/Peer Support, and Family
Engagement/Psycho-Education. Interns and program support staff don't. New staff
get a code automatically once they're added to the team page.

There's also a **test code** at the end of the page (`?s=test`). It fills in
"TEST (not a real response)", so test answers are easy to find and delete in
the responses sheet. More extra codes can be added under `extraCodes` in
`config.js`.

A code is made from the person's name as it appears on the team page. If a
name changes, so does their code, and old printouts stop filling in the name
(the survey still opens, without it).

## Changing the questions

Edit them in the Google Form like any form. Changing the wording, or adding
questions, doesn't affect the website. Don't delete and re-create the "Who
you've been working with" question: its ID is what the QR codes fill in. If
you do, get the new ID with **More (⋮) > Get pre-filled link** and update
`staffEntry`.

A Spanish version can be added later as a second form with translated
questions, with its own link.
