# Working with multiple screens

Most apps need more than one screen. The Designer toolbar row above the Viewer holds the screen buttons.

![Designer toolbar with the screen buttons](../assets/images/guides/designer/designer-empty.png)

**Add Screen**, **Copy Screen**, and **Manage Backups** sit next to the screen switcher. **Remove Screen** is at the right end of the same row.

* The screen switcher next to the project name shows the screen you are editing. Click it to switch screens.
* **Add Screen** creates a new blank screen.
* **Copy Screen** duplicates the current screen, components and blocks included.
* **Remove Screen** deletes the current screen. Screen1 itself cannot be removed.

## Opening a screen from blocks

In the Blocks editor, the **Control** category holds the screen blocks:

* **open another screen** opens a screen by name.
* **open another screen with start value** opens a screen and passes one value to it.
* **get start value** returns the value the current screen was opened with.
* **close screen** closes the current screen.
* **close screen with value** closes the current screen and returns one value to the screen that opened it.
* **close application** closes the whole app.

See the [Control blocks](../blocks/control.md) reference for each block.

## Passing data to the next screen

1. On the first screen, use **open another screen with start value**. Put the value you want to pass in the block socket. The value can be text, a number, a list, or a dictionary.
2. On the second screen, use **get start value** where you need that value. Read it in the Screen **Initialize** event if you need it right away, or store it in a variable.

## Getting a value back

1. On the second screen, use **close screen with value** and put the result in the block socket.
2. Control returns to the first screen. The Screen event **Other Screen Closed** runs there. Its parameters are `other Screen Name` and `result`. Read `result` to get the value back.

!!! tip
    A screen can only receive one start value and return one result value. If you need to pass several pieces of data, pack them into one list or one dictionary before you open the next screen.
