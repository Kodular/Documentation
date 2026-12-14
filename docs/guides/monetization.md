# Kodular Monetize

Kodular Monetize is the system behind the advertising components in Kodular. It tracks billable ad events in your apps and charges for them by usage.

Ad components require the Max plan.

## How billing works

When an ad runs in your app, the event is recorded. An event can be an ad impression, a click, or another billable action.

Events from one month are invoiced at the start of the next month. The invoice is due within 30 days, so you can pay it from the earnings the ad network has already sent you.

There is a free allowance for testing and small apps. If your usage stays inside the allowance, the invoice comes out empty. Rates vary by country and event type, and the per-event price drops as volume grows. See the [rates](https://kodul.ar/monetize-rates).

You can check your account status and invoices at [my.kodular.io/monetize](https://my.kodular.io/monetize).

## When the build stops

If something is wrong with your Monetize status, the build stops with a dialog instead of exporting. The dialog tells you which problem it is:

- **Monetization components require the Max plan**: your account does not have an active Max plan. Open [my.kodular.io/monetize](https://my.kodular.io/monetize) and sort out the status there.
- **Verify your identity**: the verification step on [my.kodular.io/monetize](https://my.kodular.io/monetize) is not finished. Complete it and build again.
- **Settle your overdue invoice**: an invoice is unpaid past its due date. Ad serving stops in your apps until it is paid.
- **We could not verify your Kodular Monetize status**: the status check failed, usually because the service was unreachable. Wait a moment and try building again.

## Free components

Pollfish and In App Billing are free. They need neither Monetize nor the Max plan.

## Setting up ads

Billing is only half the job. Each network also needs its IDs in the right place:

* [Ad network settings in Project settings](monetization/project-settings.md): which App ID goes where, and what breaks when a field is empty.
* [Google AdMob and Ad Manager](monetization/google-ads.md)
* [Start.io](monetization/startio.md)
* [Unity Ads](monetization/unity.md)
* [AppLovin MAX](monetization/applovin-max.md)
* [Facebook (Meta)](monetization/meta.md)
* [Offerwalls: Tapjoy, Torox, Yandex and Pangle](monetization/offerwalls.md)
* [Native ads](monetization/native-ads.md): how to wire your own labels and button into a native ad layout.
* [Choosing an ad format](monetization/choosing-formats.md)
* [Test Mode and troubleshooting](monetization/test-mode.md)
