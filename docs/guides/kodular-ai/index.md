# Kodular AI

Kodular AI is a chat panel inside the Designer. You describe what you want in plain words, and it helps you build the screen, explain your blocks, plan a feature, or fix a bug.

Open it with the robot button at the top right of the Designer, next to the gear icon. The button is labelled **Ask AI**.

![](../../assets/images/guides/kodular-ai/panel-open.png)

The Kodular AI panel open in the Designer.
{: .img-caption }

## The three modes

You pick the mode with the selector at the bottom of the panel.

**Advise Mode**
Ask questions and get explanations. It reads your project and answers, but it does not change anything. Use this when you want to understand a component, a block, or an error.

**Edit Mode**
Describe a change and it builds the screen, adds components, sets properties, and wires up blocks for you. In Manual approve you review each change before it is applied.

**Plan Mode**
For work that spans several screens. It asks you questions first, then shows you a plan to approve before anything is built. Plan Mode needs the Max plan.

## What Kodular AI can do

- Build layouts and add components to a screen
- Set component properties, such as text, colours, and sizes
- Wire up blocks so buttons, lists, and other components respond to the user
- Explain components, blocks, and errors in your project
- Plan a multi-screen feature step by step, then build it
- Help debug a running app when the Companion is connected

## What Kodular AI cannot do

- It cannot build, sign, or publish your app. You still export from the **Export** menu yourself.
- It cannot create accounts, API keys, or backend services for you. If you need a Firebase project or a Maps API key, you create it in that service first, then paste the key where Creator asks for it.
- It cannot upload image or media files to your project. Add files in the Designer first, then ask AI to use them.

If it cannot do part of your request, it should say so before it changes anything. Check the plan or the Proposed Changes card before you apply.

## Credits

Kodular AI shows your balance in the panel as a credits count, for example `120 credits`. Each request uses some credits, and the amount depends on the mode and the size of the job. Your allowance and top-up options depend on your plan.

See the [pricing page](https://www.kodular.io/pricing) for current details.

## Where to start

- [Getting started](getting-started.md): open the panel, pick a mode, and review changes safely.
- [Writing good prompts](writing-prompts.md): how to describe a screen so you get what you asked for.
- [Build a screen with Kodular AI](build-a-screen.md): a worked example, from prompt to Companion test.
- [Fix a bug with the Companion](fix-a-bug.md): debug a live app with logs and live values.
- [Troubleshooting](troubleshooting.md): out of credits, failed requests, and undoing a bad change.

!!! tip ""
    Back up your project before your first Edit Mode change. The first-use dialog reminds you, and [Backups and Trash](../backups-and-trash.md) explains how restore points work.
