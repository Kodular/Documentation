# Responsive sizing

An app that looks right in the Designer can still look wrong on a real phone. Sizing is the usual cause.

## Project Sizing

Open Project settings, General tab, and find **Sizing**:

* **Responsive** builds layouts at the real resolution of the device. This is the setting you want for almost every app.
* **Fixed** builds the layout for one fixed size screen and scales it to fit. Pick this only if you are building for one known device size.

## Width and Height in the Designer

Every visible component and arrangement has Width and Height properties. They take three kinds of values:

* **Fill Parent** takes all the space the parent gives it. Use this for the root arrangement on a screen.
* **Percentages** take a share of the parent. Use these for children that should grow and shrink with the screen.
* **Pixels** are a fixed size. Use pixels only for things that must stay one size, such as icons.

If you want percentages by default, turn on **Use percentage values by default** in Preferences. Click the account icon at the top right, click **Preferences**, General tab, Editor section.

## When it looks wrong on a phone

* The layout is too big or too small on the device but fine in the Designer. Check Sizing in Project settings. It is probably Fixed.
* One element overflows or leaves a gap. Check that element and its parent. A pixel sized child inside a stretched parent is the usual cause.
* Text wraps differently than in the Designer. The Viewer device is a guess. Test on a real phone with the Companion.

Percentages and Fill Parent adapt. Pixels do not. That is the whole rule.
