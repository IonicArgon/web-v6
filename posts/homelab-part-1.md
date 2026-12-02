---
title: The Start of my Homelab Build
description: Documenting my first day of setting up my homelab.
date: 2026-12-01
published: true
math: false
---

Hello again.

I've recently found myself with some newfound wealth (I think they call this thing
a *"job"* or something?). Naturally, with this newly acquired source of income,
I should be doing the sensible thing of putting whatever savings I can into an
S&P 500 Index ETF or similar, right?

![DELTARUNE Queen's reaction to your very sensible financial advice.](/media/posts/homelab/2026-12-01/queen.png "Ah You Sweet Idiot Child")

I mean, *yes I probably should* but that's not a *cool* thing to do. Thus, I'm
building a homelab instead.

"But why would you do that?" an astute individual may ask. Besides it being the cool
new thing people are doing, I do have some legitimate reason for starting this personal
project:

1. I want to learn how to homelab, first and foremost. I don't really have any
   other ulterior motives besides wanting to learn how clusters are set up, how
   networking works in something like this, how VMs are managed, the tools used
   to do all of it, among many other things. I primarily want to learn all of this
   for fun, but the secondary benefits (like improving my professional skill tool belt)
   are nice, too.
2. I do want to run some services at home for people to use. Ever since we've
   cancelled our home cable TV, my parents have been wanting some way to watch
   TV shows and etc. You absolutely **do not need** a homelab setup for a home
   media server, but might as well kill two birds with one stone. Other services
   I may end up hosting are:
   - Game emulation, because my brother requested it and wants to play PS2 games
     on the TV. Fair enough.
   - AdGuard, for network-wide ad and tracker blocking.
   - Maybe dabble around with the security cameras?
   - Some private services that my friends might use, like a temporary file-sharing
     service, pastebin, etc.

Now that said, just because I have access to *some* wealth, doesn't mean I have
enough wealth to run a Dell PowerEdge server blade 24/7, so I have to be a little
smart about it.

## The setup

After scouring eBay and various other sites, I've come to the following set of
hardware:

- This "gaming PC" made of a recycled Acer Aspire TC-885, with 16GB DDR4-2400 MHz,
  3TB of storage across various drives, an i7-9700, and GTX 1660. Copped this for
  about CAD$400, which I think is pretty good given the current state of the
  consumer technology market (~~#BoilSamAltmanInAPotOfSludge~~).
- 2 HP EliteDesk 705 G4 SFFs, each with a Ryzen 5 2400G, 16GB of DDR4, and 256GB
  SSD for the boot drive. Both together was also about CAD$400.
- TPLink TL-SG108E gigabit Ethernet switch, to link everything together. Maybe
  CAD$35 on a Black Friday sale.
- I will probably use the existing Hetzner VPS (that this blog runs on) to host
  the Headscale server.
- I optionally also have a Raspberry Pi 4B that I can use for... something?

All units will be running Proxmox VE and I'll assemble everything into a cluster,
with remote access via Tailscale. I'll update the network topology as I continue
figuring it out.

The rest of today's article is about the work I started today.

## Initial setup of `pve3` and testing old hardware

With the gaming PC being uncased, I used it to first test all of the
old hardware I have to see what can be recycled.

![Picture of the "gaming PC".](/media/posts/homelab/2026-12-01/01.png "Very sketchy looking, for sure, but it works like a charm.")

The memory on the board passed the MemTest86+ tests, which is good. Unfortunately,
I had a pair of Corsair Vengeance Pro sticks (2x8GB DDR4-3000 MHz) that I tried
swapping in, but the machine refused to boot, making a continuous beeping sound.
Either the sticks really are dead, or it doesn't work in this specific machine, so
I'm waiting for the EliteDesks to get here to try those stick in them before I fully
rule this out.

![Picture of MemTest86+ running on the gaming PC.](/media/posts/homelab/2026-12-01/02.png "I would die inside if the RAM on the board was faulty.")

There were a couple of old hard drives I was able to test as well, and they seem to
be working (they at least pass the short S.M.A.R.T. tests, but I will probably have
to run the longer tests on them later to check for bad sectors).

|Drive|What|Notes|
|-----|----|-----|
|ST1000LM034-1RK1|Some kind of Seagate 1TB 2.5" HDD|Appears to contain some old Microsoft basic data partitions, so I think this came from `ia-nomad` before I upgraded the storage, and before I moved to Linux.|
|ST500LT012-9WS14|A Seagate Momentus Thin 500GB 2.5" from 2013|I think this came from an old Lenovo laptop from back then. It passed the S.M.A.R.T. short test but I did see that this drive may have hit past the temperature warning threshold once in the past, so I definitely should check this for bad sectors.|
|WD Black WD1003FZEX|WD 1TB 3.5" HDD|Looks like there's an existing Linux filesystem on it, so maybe from an old computer? Passes the tests just fine and I think I could use it for extra storage.|
|Hitachi HDS72101|1TB 3.5" HDD|I actually didn't even know Hitachi made drives. This thing is dated from around 2012 and I had to fiddle with the SATA cables before the drive showed up, but it does appear to be working, surprisingly. I wouldn't fully trust it, though.|

After I tested all of the above, I installed Proxmox VE on the box. This unit does
appear to support virtualization properly. I set up a reserved IP for it on my home
network, but I've yet to hook it up to the switch yet, since I'm still waiting on
patch cables.

![Proxmox VE being installed on the machine.](/media/posts/homelab/2026-12-01/03.png "Why is it called \"Proxmox\" anyway?")

After it was installed, I did the basic initial setup: created a non-root account,
set up 2FA, switched to the no-subscription repositories, and ran an initial update. I
think I should be good to set up SSH once I have the machines hooked into the home network
properly.

That's pretty much everything I did for today. Next time, I'll probably be configuring
the first set of VMs on this machine, as well as the initial cluster, though I probably
won't be able to link the EliteDesks to it anytime soon (since I don't have them 🙁).

I'll see you around for another update.
