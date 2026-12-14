# Writing good prompts for Kodular AI

AI builds what you describe. If your prompt omits the screen, the components, or the data source, it has to guess. These rules stop most bad results before they happen.

## Say these five things

1. **Name the screen.** "On Screen1", "on the Settings screen", "on the Details screen after the user taps an item".
2. **Name the components.** Say Button, Label, Text Box, List View, or Card View, not "some controls" or "a nice UI".
3. **Give exact text and colours.** Write the label text in quotes. Say "red button" or "white background, dark text" when the colour matters.
4. **Say what happens when the user acts.** "When the user taps Save, check that both boxes are not empty, then show a Notifier message saying Saved."
5. **Say where the data comes from.** "A list of product names fetched from this web API", "values stored in TinyDB", "the signed-in user's name from Firebase Authentication". AI cannot invent a backend you have not set up.

## Keep one request to one screen

In Edit Mode, ask for one screen at a time. Finish that screen, test it in the Companion, then move on. Big multi-screen requests in Edit Mode lead to half-built screens and confused reviews.

For work across several screens, use [Plan Mode](index.md#the-three-modes). It asks you questions first, then builds screen by screen after you approve the plan.

## Attach the exact thing

Do not write "fix the button" when you have three buttons. Right-click the right component or block and choose **Ask AI**, as described in [Getting started](getting-started.md#point-ai-at-one-exact-thing). The attached chip tells AI exactly which thing you mean.

## Review before you apply

In Manual approve, open **Show blocks** on the Proposed Changes card before you click **Apply**. If the blocks do something you did not ask for, reject the card and send a shorter, clearer prompt. Do not apply first and hope to fix it after.

## Iterate in the same conversation

Your first prompt rarely gets everything right. Reply in the same conversation with the correction: "The Save button text should be Save changes, not Save." Short corrections work because AI can see the earlier messages. Start a new conversation only when the topic changes.

## Vague versus good

### Example 1: a button

Vague:

> Add a button that does something useful.

Result: AI picks its own text, colour, and behaviour. You then spend extra prompts correcting guesses.

Good:

> On Screen1, add a red Button with the text "Start quiz" below the title Label. When the user taps it, open the Quiz screen.

Result: one screen, one named component, exact text and colour, and a clear tap behaviour. AI has nothing to guess.

### Example 2: a list from the web

Vague:

> Show products on the home screen.

Result: AI does not know which web API, which fields, or what to do with a tap. It either asks questions or builds a static list you cannot use.

Good:

> On Screen1, fetch a list of product names from the Web API at https://example.com/api/products, and show each name in a List View. When the user taps an item, store the tapped name in TinyDB under the tag "selectedProduct".

Result: named screen, named components, a stated data source, and a stated tap behaviour with a storage target.

### Example 3: a form check

Vague:

> Make the login work properly.

Result: "properly" means nothing concrete. AI may add checks you did not want, or miss the one check you cared about.

Good:

> On the Login screen, when the user taps the Log in Button, check that the email Text Box contains an "@" and the password Text Box is not empty. If either check fails, show a Notifier message saying "Please complete both fields". If both pass, open the Home screen.

Result: the exact button, exact conditions, exact message text, and the exact next screen. The Proposed Changes card is easy to review against this prompt.

!!! tip
    Read your prompt back before you send it. If a friend could not build it from your words alone, AI cannot either.
