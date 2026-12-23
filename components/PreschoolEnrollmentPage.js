// pages/PreschoolEnrollmentPage.js

import { expect } from '@playwright/test';

export class PreschoolEnrollmentPage {
  constructor(page) {
    this.page = page;

    // Page heading
    this.pageHeading = page.getByTestId('title-application');

    // Stepper. Step testids start from 0: stepper-step-0 is step 1.
    this.stepper = page.getByTestId('stepper');
    this.currentStep = this.stepper.locator('[aria-current="step"]');

    // Step 1 - Alku
    this.startHeading = page.getByTestId('step-alku-title');

    // Navigation buttons
    this.previousButton = page.getByTestId('btn-previous');
    this.nextButton = page.getByTestId('btn-next');

    // Step 2 - Esiopetuksen kieli

    this.preschoolLanguageHeading = page.getByTestId('step-kieli-title');

    this.finnishLanguageRadio = page.getByTestId('rb-eo-kieli-fi');
    this.swedishLanguageRadio = page.getByTestId('rb-eo-kieli-sv');

    // Step 3 - Täydentävä varhaiskasvatus

    this.extendedCareHeading = page.getByTestId('step-taydentava-title');

    this.needsExtendedCareRadio = page.getByTestId('rb-extended-care');
    this.noExtendedCareRadio = page.getByTestId('rb-no-extended-care');

    this.varhaiskasvatusmaksutLink = page.getByTestId('text-taydentava-link');

    // Step 4 - Aloituspäivä ja hoidon tarve
    this.startAndCareNeedHeading = page.getByTestId('step-hoidon-tarve-title');

    this.extendedCareStartDate = page.getByTestId(
      'date-extended-care-start'
    );

    this.openDatePickerButton = page
      .getByTestId('fieldset-aloitus-pvm')
      .getByRole('button');

    // Care type decides which extents step 5 shows
    this.daytimeCareRadio = page.getByTestId(
      'rb-paivaaikainen_varhaiskasvatus'
    );

    this.shiftCareRadio = page.getByTestId(
      'rb-vuorohoito_varhaiskasvatus'
    );

    // Step 5 - Varhaiskasvatuksen laajuus

    this.careExtentHeading = page.getByTestId('step-varhaiskasvatuksen-laajuus-title');

    //
    // Step 5 variants: extents depend on the care type selected on step 4
    //

    const absenceDays = page.getByTestId('fieldset-arkipoissaolot');

    this.step5 = {
      // Päiväaikainen varhaiskasvatus
      daytimeCare: {
        careExtentMax1Hour: page.getByTestId(
          'rb-esiopetus_4h_1h_vaka'
        ),

        careExtent1to3Hours: page.getByTestId(
          'rb-esiopetus_4h_1_3h_vaka'
        ),

        careExtent3to4Hours: page.getByTestId(
          'rb-esiopetus_4h_3_4h_vaka'
        ),

        careExtent4to6Hours: page.getByTestId(
          'rb-esiopetus_4h_4_6h_vaka'
        ),
      },

      // Vuorohoito: hours per month
      shiftCare: {
        careExtent61to100Hours: page.getByTestId(
          'rb-esiopetus_4h_61_100h_vuoroh'
        ),

        careExtent101to160Hours: page.getByTestId(
          'rb-esiopetus_4h_101_160h_vuoroh'
        ),

        careExtentOver160Hours: page.getByTestId(
          'rb-esiopetus_4h_160h_vuoroh'
        ),
      },

      // Only for daytime care: not shown when shift care is selected on step 4
      weekdayAbsenceDaysInput: page.getByTestId(
        'input-arki-poissaolot'
      ),

      decreaseAbsenceDaysButton: absenceDays.getByRole(
        'button',
        { name: 'Decrease by one' }
      ),

      increaseAbsenceDaysButton: absenceDays.getByRole(
        'button',
        { name: 'Increase by one' }
      ),
    };

    // Step 6 - Tuki ja lääkehoidon tarve

    this.supportNeedsHeading = page.getByTestId('step-tuki-ja-laakehoito-title');

    this.specialSupportCheckbox = page.getByTestId('cb-erityinen-tuki');
    this.medicationNeedCheckbox = page.getByTestId('cb-laakehoidon-tarve');

    // Step 7 - Yhteystiedot

    this.contactInfoHeading = page.getByTestId('step-yhteystiedot-title');

    this.guardianContactInfo = page.getByTestId('fieldset-h1-yhteystiedot');
    // Shown only when the child has another guardian
    this.otherGuardianContactInfo = page.getByTestId('fieldset-h2-yhteystiedot');

    this.guardianEmailInput = page.getByTestId('input-h1-sahkoposti');
    this.guardianEmailConfirmInput = page.getByTestId('input-h1-sahkoposti-confirm');
    this.otherGuardianEmailInput = page.getByTestId('input-h2-sahkoposti');
    this.otherGuardianEmailConfirmInput = page.getByTestId('input-h2-sahkoposti-confirm');
    // Guardian's phone number is required, other guardian's is optional
    this.guardianPhoneInput = page.getByTestId('input-h1-puhelinnumero');
    this.otherGuardianPhoneInput = page.getByTestId('input-h2-puhelinnumero');
    // Guardian's email and phone number found in Helsinki-profiili are shown as text instead of inputs
    this.guardianProfileEmail = page.getByTestId('h1-sahkoposti-value');
    this.guardianProfilePhone = page.getByTestId('h1-puhelinnumero-value');

    // Step 8 - Esikatselu ja lähetys

    this.previewHeading = page.getByTestId('step-esikatselu-title');

    this.sendApplicationButton = page.getByTestId('btn-submit');
    // Sending opens a dialog: first it asks to confirm, then it tells the application was sent
    this.sendDialog = page.locator('#submit-confirm-dialog');
    this.sendDialogText = page.locator('#submit-confirm-dialog-description');
    this.sendConfirmButton = page.getByTestId('btn-submit-confirm');
    this.sendCancelButton = page.getByTestId('btn-submit-cancel');
    this.sentCloseButton = page.getByTestId('btn-submit-sent-close');

    // Shown on the preview when the application has already been sent
    this.alreadySubmittedNotice = page.getByTestId('notification-already-submitted');
    // Shown on the preview when the application has already been sent
    this.downloadPdfButton = page.getByTestId('button-lataa-pdf');

    this.summary = {
      childSection: page.getByTestId('section-lapsen-tiedot'),
      languageSection: page.getByTestId('section-kieli'),
      supportSection: page.getByTestId('section-tuki-ja-laakehoito'),
      extendedCareSection: page.getByTestId('section-varhaiskasvatus'),
      guardianSection: page.getByTestId('section-huoltajan-tiedot'),
      // Text from translations, not from the application
      preschoolStartSection: page.getByTestId('section-esiopetus-alkaa'),
      // Shown when the child has another guardian
      otherGuardiansSection: page.getByTestId('section-muut-huoltajat'),

      // Shown only when selected on step 6
      specialSupport: page.getByTestId('summary-erityinen-tuki'),
      medicationNeed: page.getByTestId('summary-laakehoito'),

      // Muokkaa links
      editLanguageLink: page.getByTestId('go-to-kieli'),
      editSupportLink: page.getByTestId('go-to-tuki-ja-laakehoito'),
      editExtendedCareLink: page.getByTestId('go-to-taydentava'),
    };

    // Summary values: summary-<name>-value
    this.summaryValueNames = {
      childName: 'lapsi-nimi',
      childSsn: 'lapsi-henkilotunnus',
      childBirthYear: 'lapsi-syntymavuosi',
      childAddress: 'lapsi-karttaosoite',
      preschoolStart: 'esiopetus-alkaa',
      extendedCareStart: 'taydentava-alkaa',
      // Two values: care type (step 4) and care extent (step 5)
      extendedCareExtent: 'taydentava-laajuus',
      guardianName: 'h1-nimi',
      // Only the logged-in guardian's own henkilötunnus is shown
      guardianSsn: 'h1-henkilotunnus',
      guardianAddress: 'h1-osoite',
      guardianPhone: 'h1-puhelinnumero',
      // Not shown for shift care
      absenceDays: 'arkipoissaolot',
      guardianEmail: 'h1-sahkoposti',
      otherGuardianName: 'h2-nimi',
      otherGuardianSsn: 'h2-henkilotunnus',
      otherGuardianAddress: 'h2-osoite',
      otherGuardianPhone: 'h2-puhelinnumero',
      otherGuardianEmail: 'h2-sahkoposti',
    };
  }

  // Generic methods //////////////////////////////////////////
  // Application id from the url /application/<id>
  applicationId() {
    return new URL(this.page.url()).pathname.split('/').pop();
  }

  async verifyPageLoaded() {
    await expect(this.pageHeading).toBeVisible();
  }

  // Leaving an input can change the layout (validation messages appear or
  // disappear) and move the buttons. Leave it before clicking, like a user
  // does, so the click is not lost.
  async leaveFocusedInput() {
    await this.page.evaluate(() => document.activeElement?.blur());
  }

  // Each step is saved to backend before the next one opens, so wait for the
  // step to change before continuing
  async clickNext() {
    const step = await this.currentStep.getAttribute('aria-label');
    await this.leaveFocusedInput();
    await this.nextButton.click();
    await expect(this.currentStep, 'Next step should open').not.toHaveAttribute('aria-label', step);
  }

  // For validation tests: click next when the step should not change
  async clickNextExpectingError() {
    await this.leaveFocusedInput();
    await this.nextButton.click();
  }

  async clickPrevious() {
    const step = await this.currentStep.getAttribute('aria-label');
    await this.previousButton.click();
    await expect(this.currentStep, 'Previous step should open').not.toHaveAttribute('aria-label', step);
  }

//  async selectRadioByTestId(testId) {
//    await this.page.getByTestId(testId).check();
//  }

  // stepNumber 1-8
  stepperStep(stepNumber) {
    return this.page.getByTestId(`stepper-step-${stepNumber - 1}`);
  }

  async goToStep(stepNumber) {
    await this.stepperStep(stepNumber).click();
  }

  async verifyCurrentStep(stepNumber) {
    await expect(this.stepperStep(stepNumber)).toHaveAttribute('aria-current', 'step');
  }

  async verifyStepEnabled(stepNumber) {
    await expect(this.stepperStep(stepNumber)).toBeEnabled();
  }

  // Labels overlap the radio inputs in these UI components, so click the label instead
  async selectRadio(radio) {
    const id = await radio.getAttribute('id');

    await this.leaveFocusedInput();
    await this.page.locator(`label[for="${id}"]`).click();
    await expect(radio, 'Radio button should be selected').toBeChecked();
  }

  async selectRadioByTestId(testId) {
    await this.selectRadio(this.page.getByTestId(testId));
  }

  async checkCheckboxByTestId(testId) {
    const checkbox = this.page.getByTestId(testId);

    if (!(await checkbox.isChecked())) {
      const id = await checkbox.getAttribute('id');
      await this.page.locator(`label[for="${id}"]`).click();
    }
  }

  async uncheckCheckboxByTestId(testId) {
    const checkbox = this.page.getByTestId(testId);

    if (await checkbox.isChecked()) {
      const id = await checkbox.getAttribute('id');
      await this.page.locator(`label[for="${id}"]`).click();
    }
  }
 
  // Step 2 /////////////////////////////////////////////////////
  async verifyPreschoolLanguageStepVisible() {
    await expect(this.preschoolLanguageHeading).toBeVisible();
  }

  async selectFinnishPreschoolLanguage() {
    await this.selectRadioByTestId('rb-eo-kieli-fi');
  }

  async selectSwedishPreschoolLanguage() {
    await this.selectRadioByTestId('rb-eo-kieli-sv');
  }

  async verifyFinnishLanguageSelected() {
    await expect(this.finnishLanguageRadio).toBeChecked();
  }

  async verifySwedishLanguageSelected() {
    await expect(this.swedishLanguageRadio).toBeChecked();
  }  

  // Step 3 /////////////////////////////////////////////////////
  async verifyExtendedCareStepVisible() {
    await expect(this.extendedCareHeading).toBeVisible();
  }

  async selectNeedsExtendedCare() {
    await this.selectRadioByTestId('rb-extended-care');
  }

  async selectNoExtendedCare() {
    await this.selectRadioByTestId('rb-no-extended-care');
  }

  async verifyNeedsExtendedCareSelected() {
    await expect(this.needsExtendedCareRadio).toBeChecked();
  }

  async verifyNoExtendedCareSelected() {
    await expect(this.noExtendedCareRadio).toBeChecked();
  }

  async verifyVarhaiskasvatusmaksutLinkVisible() {
    await expect(this.varhaiskasvatusmaksutLink).toBeVisible();
  }

  // Step 4 /////////////////////////////////////////////////////
  async verifyStartAndCareNeedStepVisible() {
    await expect(this.startAndCareNeedHeading).toBeVisible();
  }

  // The first allowed date is filled in as the default when it has been loaded
  // from the backend. If that happens while fill() is typing, the dates get mixed
  // up ('1.8.202701.08.2027') and the field is cleared. So check the date after
  // leaving the field and fill it again if needed.
  async fillExtendedCareStartDate(date) {
    // Date may be shown without leading zeros
    const [day, month, year] = date.split('.').map(Number);
    const shownDate = new RegExp(`^0?${day}\\.0?${month}\\.${year}$`);

    await expect(async () => {
      await this.extendedCareStartDate.fill(date);
      await this.leaveFocusedInput();
      await expect(this.extendedCareStartDate).toHaveValue(shownDate, { timeout: 1000 });
    }, 'Start date should be filled').toPass({ timeout: 10000 });
  }

  // Date is shown without leading zeros, e.g. '1.8.2027'
  async verifyExtendedCareStartDate(date) {
    await expect(this.extendedCareStartDate).toHaveValue(date);
  }

  async openDatePicker() {
    await this.openDatePickerButton.click();
  }

  async selectDaytimeCare() {
    await this.selectRadioByTestId('rb-paivaaikainen_varhaiskasvatus');
  }

  async selectShiftCare() {
    await this.selectRadioByTestId('rb-vuorohoito_varhaiskasvatus');
  }

  async verifyDaytimeCareSelected() {
    await expect(this.daytimeCareRadio).toBeChecked();
  }

  async verifyShiftCareSelected() {
    await expect(this.shiftCareRadio).toBeChecked();
  }

  // Step 5 /////////////////////////////////////////////////////
  async verifyCareExtentStepVisible() {
    await expect(this.careExtentHeading).toBeVisible();
  }

  async setWeekdayAbsenceDays(days) {
    await this.step5.weekdayAbsenceDaysInput.fill(String(days));
  }

  async verifyWeekdayAbsenceDays(days) {
    await expect(this.step5.weekdayAbsenceDaysInput).toHaveValue(String(days));
  }

  async verifyWeekdayAbsenceDaysHidden() {
    await expect(this.step5.weekdayAbsenceDaysInput).toBeHidden();
  }

  async increaseWeekdayAbsenceDays() {
    await this.step5.increaseAbsenceDaysButton.click();
  }

  async decreaseWeekdayAbsenceDays() {
    await this.step5.decreaseAbsenceDaysButton.click();
  }

  //
  // Step 5 - Daytime care variant
  //

  // Usage: await page.selectDaytimeCareExtent('careExtent4to6Hours');
  async selectDaytimeCareExtent(extent) {
    await this.selectRadio(this.step5.daytimeCare[extent]);
  }

  async verifyDaytimeCareExtentSelected(extent) {
    await expect(
      this.step5.daytimeCare[extent]
    ).toBeChecked();
  }

  // Only the daytime care extents are shown
  async verifyDaytimeCareExtentsVisible() {
    for (const radio of Object.values(this.step5.daytimeCare)) {
      await expect(radio).toBeVisible();
    }
    for (const radio of Object.values(this.step5.shiftCare)) {
      await expect(radio).toBeHidden();
    }
  }

  //
  // Step 5 - Shift care variant
  //

  // Usage: await page.selectShiftCareExtent('careExtent101to160Hours');
  async selectShiftCareExtent(extent) {
    await this.selectRadio(this.step5.shiftCare[extent]);
  }

  async verifyShiftCareExtentSelected(extent) {
    await expect(this.step5.shiftCare[extent]).toBeChecked();
  }

  // Only the shift care extents are shown
  async verifyShiftCareExtentsVisible() {
    for (const radio of Object.values(this.step5.shiftCare)) {
      await expect(radio).toBeVisible();
    }
    for (const radio of Object.values(this.step5.daytimeCare)) {
      await expect(radio).toBeHidden();
    }
  }

  // Step 6 /////////////////////////////////////////////////////
  async verifySupportNeedsStepVisible() {
    await expect(this.supportNeedsHeading).toBeVisible();
  }

  async selectSpecialSupport() {
    await this.checkCheckboxByTestId('cb-erityinen-tuki');
  }

  async unselectSpecialSupport() {
    await this.uncheckCheckboxByTestId('cb-erityinen-tuki');
  }

  async selectMedicationNeed() {
    await this.checkCheckboxByTestId('cb-laakehoidon-tarve');
  }

  async unselectMedicationNeed() {
    await this.uncheckCheckboxByTestId('cb-laakehoidon-tarve');
  }

  async verifySpecialSupportSelected() {
    await expect(this.specialSupportCheckbox).toBeChecked();
  }

  async verifyMedicationNeedSelected() {
    await expect(this.medicationNeedCheckbox).toBeChecked();
  }

  async verifySpecialSupportNotSelected() {
    await expect(this.specialSupportCheckbox).not.toBeChecked();
  }

  async verifyMedicationNeedNotSelected() {
    await expect(this.medicationNeedCheckbox).not.toBeChecked();
  }

  // Step 7 /////////////////////////////////////////////////////
  async verifyContactInfoStepVisible() {
    await expect(this.contactInfoHeading).toBeVisible();
  }

  // Returns the guardian's email from Helsinki-profiili, or null if the guardian enters it
  async guardianEmailFromProfile() {
    return this.profileValue(this.guardianEmailInput, this.guardianProfileEmail);
  }

  // Returns the guardian's phone number from Helsinki-profiili, or null if the guardian enters it
  async guardianPhoneFromProfile() {
    return this.profileValue(this.guardianPhoneInput, this.guardianProfilePhone);
  }

  async profileValue(input, profileValue) {
    await input.or(profileValue).first().waitFor();
    return (await profileValue.isVisible()) ? profileValue.innerText() : null;
  }

  // Skipped if the email comes from Helsinki-profiili. Returns the email in use.
  async fillGuardianEmail(email) {
    const profileEmail = await this.guardianEmailFromProfile();
    if (profileEmail) return profileEmail;

    await this.guardianEmailInput.fill(email);
    await this.guardianEmailConfirmInput.fill(email);
    return email;
  }

  async fillOtherGuardianEmail(email) {
    await this.otherGuardianEmailInput.fill(email);
    await this.otherGuardianEmailConfirmInput.fill(email);
  }

  // Skipped if the phone number comes from Helsinki-profiili. Returns the phone number in use.
  async fillGuardianPhone(phone) {
    const profilePhone = await this.guardianPhoneFromProfile();
    if (profilePhone) return profilePhone;

    await this.guardianPhoneInput.fill(phone);
    return phone;
  }

  async fillOtherGuardianPhone(phone) {
    await this.otherGuardianPhoneInput.fill(phone);
  }

  // Fills the required contact info of the guardian, except what comes from Helsinki-profiili.
  // Returns the email and phone number in use.
  async fillGuardianContactInfo(email = 'test@example.com', phone = '0401234567') {
    return {
      email: await this.fillGuardianEmail(email),
      phone: await this.fillGuardianPhone(phone),
    };
  }

  async verifyGuardianEmail(email) {
    if (await this.guardianEmailFromProfile()) {
      await expect(this.guardianProfileEmail).toHaveText(email);
      return;
    }
    await expect(this.guardianEmailInput).toHaveValue(email);
    await expect(this.guardianEmailConfirmInput).toHaveValue(email);
  }

  async verifyGuardianPhone(phone) {
    if (await this.guardianPhoneFromProfile()) {
      await expect(this.guardianProfilePhone).toHaveText(phone);
      return;
    }
    await expect(this.guardianPhoneInput).toHaveValue(phone);
  }

  async verifyOtherGuardianEmail(email) {
    await expect(this.otherGuardianEmailInput).toHaveValue(email);
    await expect(this.otherGuardianEmailConfirmInput).toHaveValue(email);
  }

  // Error messages are linked to the input with aria-describedby. Error texts
  // are not final yet, so only check that there is one.
  async verifyGuardianEmailHasError() {
    await expect(this.guardianEmailInput).toHaveAccessibleDescription(/\S/);
  }

  async verifyGuardianEmailConfirmHasError() {
    await expect(this.guardianEmailConfirmInput).toHaveAccessibleDescription(/\S/);
  }

  async verifyOtherGuardianEmailHasError() {
    await expect(this.otherGuardianEmailInput).toHaveAccessibleDescription(/\S/);
  }

  async verifyGuardianPhoneHasError() {
    await expect(this.guardianPhoneInput).toHaveAccessibleDescription(/\S/);
  }

  async verifyOtherGuardianPhoneHasError() {
    await expect(this.otherGuardianPhoneInput).toHaveAccessibleDescription(/\S/);
  }

  // Step 8 /////////////////////////////////////////////////////
  async verifyPreviewStepVisible() {
    await expect(this.previewHeading).toBeVisible();
  }

  // name: key of this.summaryValueNames, e.g. 'childName'
  summaryValue(name) {
    return this.page.getByTestId(`summary-${this.summaryValueNames[name]}-value`);
  }

  // Texts of all values on the summary, whitespace collapsed, empty ones left out
  async allSummaryValues() {
    const texts = await this.page.locator('[data-testid^="summary-"][data-testid$="-value"]').allInnerTexts();

    return texts.map((text) => text.replace(/\s+/g, ' ').trim()).filter(Boolean);
  }

  // link: one of this.summary.edit*Link. Opens the step where the answer is edited.
  async editFromSummary(link) {
    await link.click();
    await expect(this.previewHeading, 'Step should open for editing').toBeHidden();
  }

  // From any step after the summary has been reached once
  async returnToSummary() {
    for (let i = 0; i < 7 && !(await this.previewHeading.isVisible()); i++) {
      await this.clickNext();
    }
    await this.verifyPreviewStepVisible();
  }

  // Sending opens a confirmation dialog. After confirming, the same dialog
  // tells that the application was sent.
  async sendApplication() {
    await this.sendApplicationButton.click();
    await this.sendConfirmButton.click();
    await expect(this.sentCloseButton, 'Dialog should tell the application was sent').toBeVisible();
  }

  // Downloads the sent application as a PDF from the preview. Returns the path of the downloaded file.
  async downloadPdf() {
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadPdfButton.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.pdf$/);

    return download.path();
  }

  // Closes the dialog shown after sending. Opens the landing page.
  async closeSentDialog() {
    await this.sentCloseButton.click();
    await expect(this.sendDialog).toBeHidden();
  }

  // Step helpers ///////////////////////////////////////////////
  async completeStep1() {
    await this.clickNext();
  }

  async completeStep2() {
    await this.completeStep1();

    await this.selectFinnishPreschoolLanguage();
    await this.clickNext();
  }

  async completeStep3() {
    await this.completeStep2();

    await this.selectNeedsExtendedCare();
    await this.clickNext();
  }

  async completeStep4() {
    await this.completeStep3();

    await this.fillExtendedCareStartDate('01.08.2027');
    await this.selectDaytimeCare();

    await this.clickNext();
  }

  async completeStep5() {
    await this.completeStep4();

    await this.selectDaytimeCareExtent(
      'careExtent4to6Hours'
    );

    await this.setWeekdayAbsenceDays(2);

    await this.clickNext();
  }

  async completeStep6() {
    await this.completeStep5();

    await this.clickNext();
  }

  async completeStep7(guardianEmail = 'test@example.com', guardianPhone = '0401234567') {
    await this.completeStep6();

    const contactInfo = await this.fillGuardianContactInfo(guardianEmail, guardianPhone);
    await this.clickNext();
    return contactInfo;
  }

  async openStep(stepNumber) {
    await this.goToStep(stepNumber);
  }
}