---
title: "Tuning Boot Camp Graphics Drivers on My 2019 MacBook Pro"
description: "Using ChatGPT to tune my Boot Camp drivers"
pubDate: 2026-11-30
---

Boot Camp lets supported Intel Macs run Windows natively. My 2019 16-inch MacBook Pro has an AMD Radeon Pro 5500M, and AMD provides a graphics driver package specifically for Boot Camp. The official driver ran my favorite games, like Forza Horizon and Minecraft, but after receiving a warning from one of my games that my driver was outdated, I decided it was time to investigate other options.

For years, Mat HD adapted newer AMD driver packages for Macs and shared them on BootCampDrivers.com. Unfortunately, no new drivers have been released since early 2025. The site lists 24.10.1 as its latest release for GPUs like my 5500M.

I next tried Project Falcon, a community project that uses its own installer to adapt newer AMD driver packages for Macs. It offered AMD's 26.9.2 package for my 5500M. After I installed it, performance dropped and Windows started to stutter.

It was at this point that I decided to take matters into my own hands. I downloaded the official AMD installer package for Bootcamp MacBooks. I also downloaded the stock AMD installer package that Project Falcon used, as well as Mat's drivers. I then set up a project in ChatGPT to analyze the differences between the drivers.

Using ChatGPT, I was able to determine the optimizations that Mat had applied to the Bootcamp drivers. Most of the changes involved changing the configurations in the INF files. I implemented those same optimizations in Project Falcon's drivers, reinstalled them on my MacBook, and was impressed by my MacBook's performance immediately returning to normal. Even better, Forza Horizon 6 gained 10 FPS in benchmark mode compared to Mat's original package.

## Conclusion

Obviously, vibe coding still has its cons. I still don't have an in-depth understanding of INF files, or even really how Mat optimized his drivers in the first place. But sometimes, I don't need to know, and instead of spending a week breaking down the problem, I could get performance improvement from my MacBook in a single day.

All things considered, I was really excited to learn a little more about driver development and experience a faster computer in the process.

Happy coding!

TechPro

## Sources

- [Apple’s Boot Camp installation guide](https://support.apple.com/en-us/102622)
- [Apple’s Boot Camp graphics driver guide](https://support.apple.com/en-us/102201)
- [Apple’s 2019 16-inch MacBook Pro specifications](https://support.apple.com/en-ie/111932)
- [Mat HD’s BootCampDrivers releases](https://www.bootcampdrivers.com/)
- [Project Falcon on GitHub](https://github.com/icywire/project-falcon)
- [AMD’s Adrenalin 26.9.2 release notes](https://www.amd.com/en/resources/support-articles/release-notes/RN-RAD-WIN-26-9-2.html)
