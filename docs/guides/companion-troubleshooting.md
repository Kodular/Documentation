# Companion troubleshooting

This page covers problems after you connect. For the first connection, see [Via WiFi](live-development/wifi.md) and [Via USB](live-development/usb.md).

The **Test** menu in the top bar holds the connection entries:

* **Connect to companion** pairs over WiFi.
* **Connect via USB** pairs over USB.
* **Reset connection** clears the current pairing.
* **Refresh Companion Screen** reloads the current screen on the phone.

## The screen on the phone does not update

Click **Refresh Companion Screen** in the Test menu. If the screen still does not change, make sure the project open in Creator is the same project you think you are editing. Changes only show for the open project.

## The pairing code is rejected

Click **Reset connection**, then pair again with **Connect to companion** or **Connect via USB**.

## Changes do not show at all

1. Check that the Companion is connected. A disconnected phone keeps showing the last screen it loaded.
2. Reconnect from the Test menu.
3. Make a small change in the Designer and watch the phone. If nothing moves, reset the connection and pair again.
