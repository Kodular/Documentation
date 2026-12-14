# Getting started with Kodular AI

This page covers the panel itself: how to open it, how to pick a mode, and how to review changes before they touch your project.

![](../../assets/images/guides/kodular-ai/panel-open.png)

The panel sits over the Designer. You can drag it by its title bar and resize it from the corner.
{: .img-caption }

## Open the panel

1. In the Designer, click the robot button at the top right of the toolbar. It is labelled **Ask AI**.
2. The panel opens over your project. You stay on the same screen you were editing.
3. Type in the box at the bottom and press Enter, or click **Send**.

You can keep the panel open while you work in the Designer. Click **Minimize** if it gets in the way, and **Close** when you are done.

## Pick a mode

The selector at the bottom of the panel shows the current mode, for example **Advise Mode**. Click it to change modes.

![](../../assets/images/guides/kodular-ai/modes-menu.png)

The mode menu: Advise, Edit, and Plan.
{: .img-caption }

- **Advise**: questions and explanations only. Nothing in your project changes.
- **Edit**: it can add and change components and blocks. The next section covers how you approve those changes.
- **Plan**: it asks questions, proposes a plan, then builds step by step after you approve. Plan Mode needs the Max plan.

## Point AI at one exact thing

Right-click a component in the Designer, or a block in the Blocks editor, and choose **Ask AI**. This attaches that exact component or block to your next message.

The message goes out with an `(about ...)` suffix, so AI knows which button or block you mean. This is far better than writing "fix the button" when your screen has three buttons.

!!! tip
    You can stage a context chip before you open the panel. It waits, then attaches when you send your first message.

## Review changes in Edit Mode

The first time you use Edit Mode, a dialog titled **Enable Edit Mode?** asks you to confirm. It recommends taking a backup of your project first. Do that: use **Manage Backups** in the Designer toolbar, or save a copy from the **Project** menu.

In Edit Mode you have two review options:

- **Manual approve**: AI shows a Proposed Changes card first. Open it, read what will change, then click **Apply** or **Reject**.
- **Allow all edits**: changes apply as AI makes them. Faster, but you lose the chance to stop a wrong change before it lands.

Start with Manual approve. Switch to Allow all edits only when you are comfortable undoing changes with backups.

### Read the Proposed Changes card

The card lists what AI wants to do. Before you click **Apply**:

1. Read each item. If something names a screen or component you did not ask for, reject it.
2. Open the block preview with **Show blocks** to see the blocks it will add. You can also choose **Show formatted YAIL** or **Show raw YAIL** if you want the underlying form, and **Download blocks as PNG** to save a picture of them.
3. Click **Apply** only when the list matches your request.

After you apply, an Applied card summarises what changed, grouped as Added, Changed, Removed, and Navigation. You can undo a bad result from **Manage Backups**. See [Backups and Trash](../backups-and-trash.md).

## Conversations

Click the back arrow at the top of the panel to see your conversation list, grouped by TODAY and YESTERDAY.

- **New conversation** starts a clean chat. Use a new conversation when you move to a different screen or a different job.
- Rename a conversation so you can find it later.
- Delete a conversation you no longer need.

Renaming costs nothing. Doing that now saves you scrolling later.

!!! warning
    Allow all edits applies changes right away. If you are not sure what AI will do, stay in Manual approve and read the card first.
