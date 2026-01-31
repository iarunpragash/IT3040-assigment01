# Singlish to Sinhala Translator - Test Suite

This project contains automated end-to-end tests for the Singlish to Sinhala translation feature on [Swift Translator](https://www.swifttranslator.com/). The test suite validates the translator's ability to convert Singlish (English-based phonetic representation of Sinhala) into proper Sinhala script.

## Project Overview

**Singlish** is a phonetic Latin-script representation commonly used to write Sinhala in informal digital communication. This test suite ensures that the Swift Translator application correctly converts Singlish text to proper Sinhala Unicode characters.

### Example Translations
- `kohomadha?` → `කොහොමද?` (How are you?)
- `sthuthi.` → `ස්තුති.` (Thank you)
- `suba udhaesanak!` → `සුබ උදැසනක්!` (Good morning!)

## Test Coverage

The test suite includes:

- **Positive Functional Tests (Pos_Fun)**: Validates correct Singlish to Sinhala translations for various inputs including:
  - Simple words and phrases
  - Sentences with punctuation
  - Complex sentences with multiple words
  - Mixed English-Sinhala content

- **Positive UI Tests (Pos_UI)**: Tests user interface interactions:
  - Clearing input clears the output immediately

- **Negative Tests (Neg_UI)**: Tests system behavior under edge cases:
  - UI responsiveness with long gibberish input

## Project Structure

```
.
├── package.json                    # Project dependencies and metadata
├── playwright.config.js            # Playwright test configuration
├── playwright-report/              # Test execution report
├── test-results/                   # Individual test result artifacts
└── tests/
    └── singlish-to-sinhala-assin.spec.js  # Main test specification file
```

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation
1. Clone the repository
2. Install dependencies:

```bash
npm install
```

This will install:
- `@playwright/test` - Testing framework
- `@types/node` - TypeScript type definitions

## Running Tests

Run all tests across all browsers (Chromium, Firefox, WebKit):

```bash
npx playwright test
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Technologies Used

- **Playwright** - Cross-browser testing framework
- **Node.js** - JavaScript runtime
- **JavaScript** - Test scripting language

## Author
Arun Pragash.D

## Notes
- Tests use polling with timeouts to handle dynamic content loading
- Output comparison normalizes line endings (CRLF → LF) for consistency
- Tests validate both translation accuracy and UI responsiveness
