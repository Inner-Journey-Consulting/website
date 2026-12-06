/**
 * CreateSurvey.gs — creates Inner Journey's client feedback survey as a Google
 * Form, with a responses spreadsheet. Run it ONCE.
 *
 * 1. Sign in to Google as the person who should own the survey and its
 *    responses (Carl). Whoever runs this owns both.
 * 2. Go to script.google.com > New project, replace everything in Code.gs with
 *    this file, and press Save.
 * 3. Choose createSurvey in the function menu and press Run. Allow the
 *    permissions it asks for (create forms and spreadsheets in your Drive).
 * 4. Open View > Logs (or the Execution log below the code). It lists the
 *    survey link, the "staff field" ID and the responses spreadsheet. Send the
 *    first two to whoever maintains the website, for feedback/config.js.
 *
 * Questions can be changed afterwards in the form editor like any Google Form.
 * See feedback/README.md.
 */

var SURVEY = {
  title: "How are we doing? Inner Journey Consulting Client Survey",
  description:
    "Thank you for taking a couple of minutes to tell us about your experience with " +
    "Inner Journey Consulting. We don't ask for your name or contact information. " +
    "Your answers go to Inner Journey's Clinical Director, not directly to your worker. " +
    "Every question is optional except your county.",
  staffQuestion: "Who you've been working with",
  staffHelp: "Filled in for you if you scanned your worker's code. You can leave it blank.",
  countyQuestion: "Which county are your services through?",
  counties: ["Waukesha", "Ozaukee", "Dodge", "Jefferson", "Brown", "Walworth", "Prefer not to say"],
  scaleSection: "How much do you agree?",
  scaleHelp: "1 = Strongly disagree, 5 = Strongly agree. Skip any that don't fit.",
  statements: [
    "Overall, I'm satisfied with the services I get from Inner Journey.",
    "My worker listens to me and understands what I'm going through.",
    "I'm treated with respect, including my culture, identity and background.",
    "I have a say in the goals we work on.",
    "I can reach my worker when I need to, and they get back to me in a reasonable time.",
    "We meet at times and places that work for me.",
    "The services are helping me make progress toward my goals.",
    "I would recommend Inner Journey to a friend or family member who needed help."
  ],
  openQuestions: [
    "What's one thing we're doing well?",
    "What's one thing we could do better?"
  ],
  thanks: "Thank you. Your answers help us do better."
};

function createSurvey() {
  var form = FormApp.create(SURVEY.title);
  form.setDescription(SURVEY.description)
      .setConfirmationMessage(SURVEY.thanks)
      .setCollectEmail(false)          // anonymous: no email addresses
      .setAllowResponseEdits(false)
      .setShowLinkToRespondAgain(false)
      .setPublishingSummary(false)     // respondents never see others' answers
      .setProgressBar(false);
  // Clients don't have Inner Journey accounts, so anyone with the link can answer.
  // (Your Workspace admin settings may still need to allow sharing forms outside
  // the organization; see feedback/README.md.)
  try { form.setRequireLogin(false); } catch (e) { Logger.log("Note: couldn't turn off sign-in: " + e); }
  if (typeof form.setPublished === "function") form.setPublished(true);
  form.setAcceptingResponses(true);

  var staff = form.addTextItem()
      .setTitle(SURVEY.staffQuestion)
      .setHelpText(SURVEY.staffHelp)
      .setRequired(false);

  form.addListItem()                   // a drop-down
      .setTitle(SURVEY.countyQuestion)
      .setChoiceValues(SURVEY.counties)
      .setRequired(true);

  form.addSectionHeaderItem()
      .setTitle(SURVEY.scaleSection)
      .setHelpText(SURVEY.scaleHelp);
  SURVEY.statements.forEach(function (s) {
    form.addScaleItem()
        .setTitle(s)
        .setBounds(1, 5)
        .setLabels("Strongly disagree", "Strongly agree")
        .setRequired(false);
  });

  SURVEY.openQuestions.forEach(function (q) {
    form.addParagraphTextItem().setTitle(q).setRequired(false);
  });

  var sheet = SpreadsheetApp.create(SURVEY.title + " (Responses)");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  // The staff field's ID, for the QR codes: read it from a pre-filled link.
  var marker = "STAFF_NAME_HERE";
  var prefilled = form.createResponse()
      .withItemResponse(staff.createResponse(marker))
      .toPrefilledUrl();
  var m = prefilled.match(/entry\.(\d+)=STAFF_NAME_HERE/);

  Logger.log("Survey link (for the website):  " + form.getPublishedUrl());
  Logger.log("Staff field (for the website):  " + (m ? "entry." + m[1] : "not found; use Get pre-filled link in the form editor"));
  Logger.log("Edit the form:                   " + form.getEditUrl());
  Logger.log("Responses spreadsheet:           " + sheet.getUrl());
}
