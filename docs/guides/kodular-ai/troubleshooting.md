# Kodular AI troubleshooting

Short answers for the common failures. For how the panel and modes work, see [Getting started](getting-started.md).

## It says you are out of credits

Check the balance shown in the panel. If it does not cover your request, wait for your allowance to refresh or top up. Your options depend on your plan. See the [pricing page](https://www.kodular.io/pricing).

A long, multi-screen job in Plan Mode uses more than a one-line Advise question. If you only need an explanation, switch to Advise Mode.

## It could not reach the AI service

This means the request never reached the service, or the reply did not come back. Nothing was charged against your project, and nothing changed in the Designer.

1. Click **Send** again, or resend the message.
2. Check your connection if it fails twice in a row.
3. If it keeps failing, start a new conversation and send a shorter prompt. Very long prompts are the first thing to simplify.

## A change came out wrong

You have two ways back:

- **Correct it in chat.** Reply in the same conversation with the exact correction. AI shows a new Proposed Changes card. This works well for text, colours, order, and small logic mistakes.
- **Undo it.** Restore the screen backup you took before the change, from **Manage Backups** in the Designer toolbar. See [Backups and Trash](../backups-and-trash.md) for how restore points work.

If a change broke several screens, restore the backup. Do not try to patch it forward prompt by prompt.

!!! tip
    The backup step is the whole safety net. Take it before your first Edit Mode change on any project you care about.

## It is running, and you want to steer it

Messages you send while AI is working queue up. Send a short course correction, for example "Stop, change the button text to Save changes instead". Keep steering messages short and concrete. A long steering message may be cut off.

If the queued message no longer applies, you can remove it from the queue before it is picked up.

## Plan Mode says it needs Max

Plan Mode is a Max plan feature. The panel will tell you when you select it on a lower plan. Advise and Edit Mode work on other plans. See the [pricing page](https://www.kodular.io/pricing) if you want Plan Mode.

## It asks questions instead of building

That is normal in Plan Mode, and it is also normal in Advise Mode. Answer the questions, or switch to Edit Mode if you already know exactly what you want built. See [Writing good prompts](writing-prompts.md) for prompts that need fewer follow-up questions.

## It built the wrong component

Open the blocks preview on the Proposed Changes card and compare against your prompt. If AI picked the wrong component type, reject the card and resend with the component named, for example "use a Card View, not a Vertical Arrangement". Attaching the exact spot with right-click **Ask AI** helps here too.
