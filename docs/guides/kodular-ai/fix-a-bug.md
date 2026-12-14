# Fix a bug with the Companion

When the Companion is connected, Kodular AI can look at your running app. It can read live component values and variables, recent logs, and a capture of the app screen. That makes debugging faster than pasting screenshots and guesses into a chat.

![](../../assets/images/guides/kodular-ai/panel-blocks.png)

The panel works the same in the Designer and in the Blocks editor.
{: .img-caption }

## Before you start

- Connect the Companion first, from the **Test** menu. See [Live Development](../live-development/index.md).
- Reproduce the bug once on the device, so the logs and live values show the failure state.
- Stay in **Manual approve** if you are in Edit Mode, so you can read the fix before it applies.

## Step 1: attach the live state

Open the panel with the robot button. When the Companion is connected, you can attach debug context to your message:

- **Read app logs**: recent log output from the running app, including errors.
- **Read live app state**: current component properties and variable values on the device.
- **Captured app screen**: a picture of what the app currently shows.

Attach the ones that match your bug. A wrong label usually needs live state. A crash usually needs logs. A layout problem usually needs the screen capture, plus live state.

## Step 2: describe the symptom and the steps

Write what happens, what you expected, and how to reproduce it. Include the exact screen and the exact component when you know it. Better still, right-click that component in the Designer and choose **Ask AI** so the chip attaches it to your message.

Example:

> On Screen1, the Save button does nothing when I tap it. Steps: type a name, tap Save, nothing happens and no message shows. I expected the Notifier message "Settings saved". Please check the live state and recent logs, explain the cause, and only then propose a fix.

## Step 3: read the diagnosis first

AI should explain the likely cause before it edits anything. Read that explanation against what you saw on the device. If it names a different button or a different screen than the one you attached, stop and correct it. Do not apply a fix for a bug you do not have.

## Step 4: review, apply, retest

1. If AI proposes changes, read the Proposed Changes card and open **Show blocks**. See [Getting started](getting-started.md#read-the-proposed-changes-card).
2. Click **Apply** only when the change matches the diagnosis you accepted.
3. Repeat your steps to reproduce on the Companion. The bug should be gone.
4. If it is not gone, reply in the same conversation with the new symptom. The logs and live values now show the post-fix state, which is often the clue for the second cause.

!!! warning
    AI explains the cause before editing. If it jumps straight to an edit with no explanation, ask it to explain first and wait for the diagnosis before you apply anything.

!!! tip
    A bug that only happens after several taps is often a value problem, not a layout problem. Attach live state in that case, and say which value looks wrong to you.
