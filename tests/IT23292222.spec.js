const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// Test Data - Completely New Test Cases
const TEST_DATA = {
  positive: [
    // Simple Sentences
    {
      tcId: 'Pos_Fun_0001',
      name: 'Simple sentence',
      input: 'mama sellam karanavaa.',
      expected: 'මම සෙල්ලම් කරනවා.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    
    
    // Compound Sentences
    {
      tcId: 'Pos_Fun_0002',
      name: 'Compound sentence',
      input: 'mama aethulata yanavaa, vahinna vagee nisaa.',
      expected: 'මම ඇතුලට යනවා, වහින්න වගේ නිසා.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },
    
    
    // Complex Sentences
    {
      tcId: 'Pos_Fun_0003',
      name: 'Complex sentence',
      input: 'oyaa ena nisaa, api giyee naee.',
      expected: 'ඔයා එන නිසා, අපි ගියේ නෑ.',
      category: 'Daily language usage',
      grammar: 'Negation (negative form)',
      length: 'M'
    },
    
    // Interrogative form
    {
      tcId: 'Pos_Fun_0004',
      name: 'Interrogative form',
      input: 'oyaa kavadhdha gedhara enna hithan inne?',
      expected: 'ඔයා කවද්ද ගෙදර එන්න හිතන් ඉන්නේ?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    
    
    
    // Imperative forms
    {
      tcId: 'Pos_Fun_0005',
      name: 'Imperative forms',
      input: 'vahaama mata kiyanna.',
      expected: 'වහාම මට කියන්න.',
      category: 'Greeting / request / response',
      grammar: 'Imperative (command)',
      length: 'S'
    },
    
    
    // Positive form
    {
      tcId: 'Pos_Fun_0006',
      name: 'Positive form',
      input: 'mama heta ehema karanavaa.',
      expected: 'මම හෙට එහෙම කරනවා.',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'S'
    },
    
    
    // Greetings
    {
      tcId: 'Pos_Fun_0007',
      name: 'Greetings',
      input: 'suba dhavasak!',
      expected: 'සුබ දවසක්!',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    
    // Requests
    {
      tcId: 'Pos_Fun_0008',
      name: 'Requests',
      input: 'karuNaakaralaa eyaata kathaa karanna puluvandha?',
      expected: 'කරුණාකරලා එයාට කතා කරන්න පුලුවන්ද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    
    
    // Responses
    {
      tcId: 'Pos_Fun_0009',
      name: 'Responses',
      input: 'mata puluvan.',
      expected: 'මට පුලුවන්.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Polite phrasing
    {
      tcId: 'Pos_Fun_0010',
      name: 'Polite phrasing',
      input: 'karuNaakaralaa eyaata kathaa karanna puluvandha?',
      expected: 'කරුණාකරලා එයාට කතා කරන්න පුලුවන්ද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    
    // Informal phrasing
    {
      tcId: 'Pos_Fun_0011',
      name: 'Informal phrasing',
      input: 'ikmanata varen.',
      expected: 'ඉක්මනට වරෙන්.',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'S'
    },
    
    
    // Frequently used day-to-day expression
    {
      tcId: 'Pos_Fun_0012',
      name: 'Frequently used day-to-day expression',
      input: 'mata heta yanna hithenavaa.',
      expected: 'මට හෙට යන්න හිතෙනවා.',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Multi-word expressions and frequent collocations
    {
      tcId: 'Pos_Fun_0013',
      name: 'Multi-word expressions and frequent collocations',
      input: 'mata nidhimathayi.',
      expected: 'මට නිදිමතයි.',
      category: 'Daily language usage',
      grammar: ' Simple sentence',
      length: 'S'
    },
    
    // Proper spacing
    {
      tcId: 'Pos_Fun_0014',
      name: 'Proper spacing',
      input: 'mama sellam karanavaa.',
      expected: 'මම සෙල්ලම් කරනවා.',
      category: 'Daily language usage',
      grammar: 'Present tense',
      length: 'S'
    },

    // Repeated word expressions used for emphasis
    {
      tcId: 'Pos_Fun_0015',
      name: 'Repeated word expressions used for emphasis',
      input: 'podda podda.',
      expected: 'පොඩ්ඩ පොඩ්ඩ.',
      category: 'Slang / informal language',
      grammar: 'Word combination / phrase pattern',
      length: 'S'
    },

    // Past tense variation
    {
      tcId: 'Pos_Fun_0016',
      name: 'Past tense variation',
      input: 'api naanna giyaa.',
      expected: 'අපි නාන්න ගියා.',
      category: 'Daily language usage',
      grammar: 'Past tense',
      length: 'S'
    },

    // Present tense variation
    {
      tcId: 'Pos_Fun_0017',
      name: 'Present tense variation',
      input: 'mama sellam karanavaa.',
      expected: 'මම සෙල්ලම් කරනවා.',
      category: 'Daily language usage',
      grammar: 'Present tense',
      length: 'S'
    },

    // Future tense variation
    {
      tcId: 'Pos_Fun_0018',
      name: 'Future tense variation',
      input: 'api heta sellam karamu.',
      expected: 'අපි හෙට සෙල්ලම් කරමු.',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'S'
    },

    // Negation patterns
    {
      tcId: 'Pos_Fun_0019',
      name: 'Negation patterns',
      input: 'mata heta yanna baee.',
      expected: 'මට හෙට යන්න බෑ.',
      category: 'Daily language usage',
      grammar: 'Negation (negative form)',
      length: 'S'
    },

    // Singular usage and pronoun variation
    {
      tcId: 'Pos_Fun_0020',
      name: 'Singular usage and pronoun variation',
      input: 'mama sellam karanna yanna hadhannee.',
      expected: 'මම සෙල්ලම් කරන්න යන්න හදන්නේ.',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    },

    // Plural usage and pronoun variation
    {
      tcId: 'Pos_Fun_0021',
      name: 'Plural usage and pronoun variation',
      input: 'api sellam karanna yanna hadhannee.',
      expected: 'අපි සෙල්ලම් කරන්න යන්න හදන්නේ.',
      category: 'Daily language usage',
      grammar: 'Plural form',
      length: 'M'
    },

    // Request forms with varying degrees of politeness
    {
      tcId: 'Pos_Fun_0022',
      name: 'Request forms with varying degrees of politeness',
      input: 'karuNaakaralaa eyaata kathaa karanna puluvandha?',
      expected: 'කරුණාකරලා එයාට කතා කරන්න පුලුවන්ද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'M'
    },

    // Compound sentence
    {
      tcId: 'Pos_Fun_0023',
      name: 'Compound sentence',
      input: 'api kaeema kaalaa, sellam karanna yanavaa.',
      expected: 'අපි කෑම කාලා, සෙල්ලම් කරන්න යනවා.',
      category: 'Daily language usage',
      grammar: ' Compound sentence',
      length: 'M'
    },

    // Complex sentences
    {
      tcId: 'Pos_Fun_0024',
      name: 'Complex sentences',
      input: 'vaessa nisaa, sellam karanna giyee naee.',
      expected: 'වැස්ස නිසා, සෙල්ලම් කරන්න ගියේ නෑ.',
      category: 'Daily language usage',
      grammar: 'Present tense',
      length: 'M'
    }
  ],
  
  negative: [
    {
      tcId: 'Neg_Fun_0001',
      name: 'Proper noun translation failure',
      input: 'mama iiye Kaduwela yanna bus ekata naegala tika dhurak yadhdhi oyava dhaekka SLIIT eka LaGa hitagena innavaa, oyata iiye lectures thibbadha? naethnam nikan yaluvoth ekka aevilla kathaa baha karala iilaga project ekea vaeda patnganndha aavee?',
      expected: 'මම ඊයේ කඩුවෙල යන්න bus එකට නැගල ටික දුරක් යද්දි ඔයව දැක්ක SLIIT එක ළඟ හිටගෙන ඉන්නවා, ඔයට ඊයෙ lectures තිබ්බද? නැත්නම් නිකන් යාලුවොත් එක්ක ඇවිල්ල කතා බහ කරල ඊලග project එකේ වැඩ පට්න්ගන්න්ද ආවේ?',
      category: 'Mixed Singlish + English',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0002',
      name: 'Joined words with phonetic conflict',
      input: 'oyaakohedhainne?',
      expected: 'ඔයා කොහෙද ඉන්නේ?',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0003',
      name: 'Incomplete phonetic mapping for character w ',
      input: 'mata wathura tikak dhenawadha?',
      expected: 'මට වතුර ටිකක් දෙනවද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0004',
      name: 'Vowel length inconsistency in final characters ',
      input: 'fmaslfmaesmfclasdmcmdslvcmddc lmjlkmlmmlm jnkjnknn',
      expected: 'The system should reject and show "invalid input."',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0005',
      name: 'Brand name transliteration failure',
      input: 'mama aluth nissan car ekak ganna inne.',
      expected: 'මම අලුත් nissan car එකක් ගන්න ඉන්නේ.',
      category: 'Names / places / common English words',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0006',
      name: 'Brand name transliteration failure',
      input: 'mama aluth toyota car ekak ganna inne',
      expected: 'මම අලුත් ටොයොටා car එකක් ගන්න ඉන්නේ',
      category: 'Names / places / common English words',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0007',
      name: 'URL and Domain Name Translation Error.',
      input: 'oyata movie ratings dhaenaganna oonnam imdb.com website ekata gihin balanna.',
      expected: 'ඔයට movie ratings දැනගන්න ඕන්නම් imdb.com website එකට ගිහින් බලන්න.',
      category: 'Punctuation / numbers',
      grammar: 'Imperative (command)',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0008',
      name: 'Mixed Language Date Parsing Failure',
      input: 'ape exam 1st of March nedha?',
      expected: 'ape exam 1st of March නේද?',
      category: 'Punctuation / numbers',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0009',
      name: 'Improper Handling of English possessives and mixed phrases',
      input: 'heta thamaa sahan s birthday celebration eka thiyannee.',
      expected: 'හෙට තමා සහන්ගේ birthday celebration එක තියන්නේ.',
      category: 'Mixed Singlish + English ',
      grammar: 'Future tense',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0010',
      name: 'Improper Handling of English capital word',
      input: 'OKA MAGEE PAENA',
      expected: 'ඔක මගේ පෑන',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    }
  ],
  
  ui: {
    tcId: 'Pos_UI_0001',
    name: 'Sinhala output updates automatically in real-time',
    input: 'oyaa kohomadha inne?',
    partialInput: 'oyaa kohomadha inne?',
    expectedFull: 'ඔයා කොහොමද ඉන්නේ?',
    category: 'Greeting / request / response',
    grammar: ' Interrogative (question)',
    length: 'S'
  }
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output !== undefined;
      },
      { timeout: 10000 }
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      
      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      
      // Wait for partial output
      await page.waitForTimeout(1500);
      
      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);
      
      // Complete typing
      await input.pressSequentially(TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length), { delay: 150 });
      
      // Wait for full translation
      await translator.waitForOutput();
      
      // Verify full translation
      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});