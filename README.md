# Mosaic close popover example

Minimal Angular 15 + Mosaic v15 reproduction showing how to keep a popover form open on outside clicks by using `mcTrigger="manual"` together with `[(mcPopoverVisible)]`.

## Run locally

```bash
npm install
npm start
```

## Why this example exists

In Mosaic v15, a popover opened with `mcTrigger="click"` closes on outside click. There is no public `closeOnOutsideClick` flag for that trigger mode.

This example demonstrates the practical workaround:

- open the popover with `mcTrigger="manual"`
- control visibility through `[(mcPopoverVisible)]`
- close it only from explicit form actions such as `Cancel` or `Save`

## Version note

The original investigation was about `@ptsecurity/mosaic` `15.10.2`.

For a runnable public StackBlitz, this repository uses `@ptsecurity/mosaic` `15.9.9`, because `15.10.x` is not currently installable from the public npm registry even though it exists in the internal source tree. The popover behavior demonstrated here is the same v15 workaround: `mcTrigger="manual"` + `[(mcPopoverVisible)]`.

## Open in StackBlitz

After the repository is pushed, use this URL:

`https://stackblitz.com/fork/github/mikeozornin/mosaic-close-popover?startScript=start`
