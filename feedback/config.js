/* =========================================================================
   feedback/config.js — settings for the client feedback survey.

   The survey itself is a Google Form in Inner Journey's Workspace, created by
   feedback/survey/CreateSurvey.gs. Its link and the ID of its "who you've
   been working with" field go here. See feedback/README.md.
   ========================================================================= */
window.FEEDBACK = {
  // The survey's link (the form's "Send > link" address, ending in /viewform).
  // Blank until the form exists; the pages say the survey isn't ready yet.
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdzyiD-GbxdfB1k_Dz8QbXD46eFOzY_I9MtJW0QbvB_D0jgFw/viewform",

  // The form's field for the staff member's name, as "entry.NNNN". The setup
  // script prints it. Each staff member's QR code fills it in.
  staffEntry: "entry.1367758847",

  // Who gets a QR code: anyone on the website's team list with one of these
  // roles (the role names from js/staff.js). Interns and program support
  // staff don't get one.
  rolesWithCodes: ["Psychotherapist", "Psychiatric Nurse Practitioner", "Youth/Peer Support", "Family Engagement/Psycho-Education"],

  // Extra codes that aren't staff, listed after everyone else. The test code
  // fills in "TEST" so test answers are easy to spot and delete in the sheet.
  extraCodes: [
    { name: "TEST (not a real response)", role: "For testing the survey", code: "test" }
  ],

  // The site's address, used in the QR codes.
  siteUrl: "https://www.innerjourneymke.com"
};

/* A staff member's code in links, made from their name:
   "Jordan Sample-Núñez" -> "jordan-sample-nunez". */
window.FEEDBACK.slug = function (name) {
  return String(name || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
};

/* The code in a person's link: their own code if set, otherwise their name's slug. */
window.FEEDBACK.codeFor = function (p) {
  return p.code || window.FEEDBACK.slug(p.name);
};

/* Everyone who gets a QR code: staff from content/staff.json, then extraCodes. */
window.FEEDBACK.loadStaff = async function () {
  const res = await fetch("/content/staff.json", { cache: "no-store" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const data = await res.json();
  const roles = window.FEEDBACK.rolesWithCodes;
  const staff = (Array.isArray(data.staff) ? data.staff : [])
    .filter(p => p.name && (p.roles || []).some(r => roles.includes(r)))
    .sort((a, b) => a.name.localeCompare(b.name));
  const extras = (window.FEEDBACK.extraCodes || []).map(p => Object.assign({ extra: true }, p));
  return staff.concat(extras);
};

/* The survey link, with the staff member's name filled in if given. */
window.FEEDBACK.surveyLink = function (staffName) {
  const F = window.FEEDBACK;
  if (!F.formUrl) return "";
  if (!staffName || !/^entry\.\d+$/.test(F.staffEntry)) return F.formUrl;
  const params = new URLSearchParams({ usp: "pp_url" });
  params.set(F.staffEntry, staffName);
  return F.formUrl + (F.formUrl.includes("?") ? "&" : "?") + params.toString();
};
