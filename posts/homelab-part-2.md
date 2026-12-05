---                                                 
title: Homelab Build pt. 2 - The Clustering         
description: Part 2 of my homelab build where I set up the main cluster.
date: 2026-12-04                                  
published: true                                    
math: false                                         
---                                                 

Hello again.

This is part 2 of the homelab build uhh... "series"? I don't know what word to use
here. You can find part 1 [here](/posts/homelab-part-1.md).

So, a lot has happened since the last part, but to summarize:

- Two other computers arrived.
- I set up the initial cluster.
- I set up remote access via Headscale on a VPS.
- Added some external drives to those two computers.
- And expanded RAM on one.

The rest of this post will be outlining some more details of what I did.

## Testing the received PCs

I received two HP EliteDesk 705 G4 SFFs from REFURB.io. There were some pretty solid
deals for refurbished hardware during Black Friday/Cyber Monday, and I managed to
snag these two units for about CAD$430, including shipping and taxes. Pretty sweet,
no?

First thing I did with the two units was to disassemble them to figure out how they
piece together (important for maintenance), and to inspect the rest of the parts to
make sure I had everything and that everything was working as expected.

![The two computers, taken apart, spread across the floor.](/media/posts/homelab/2026-12-04/01.png "Oh no! Our computers! They're exploded!")

I am pretty happy with the units because not only did *most* things work on arrival,
but I also got a slight upgrade for free, because the CPUs in there are actually
Ryzen 5 PRO 3400Gs, unlike the 2400Gs they were advertised as. Minimal improvement
but it's still a nice-to-have.

I say *most* things because I did end up finding a bad stick of RAM in one of the
units through testing with Memtest86+. Genuinely a very useful piece of software for
projects like this.

![Results of Memtest86+ on the isolated stick of RAM.](/media/posts/homelab/2026-12-04/02.png "So much red... so scary...")

I'm also quite happy with the customer service on REFURB.io's part. Very cordial and
quick with the response, so the stick is being RMA'd now.

While I had the computers open, I took the liberty to:

- Install a drive into one of the units, the WD Black from earlier.
- Installed extra RAM into the other unit (the one with the failing stick). They
  were some Corsair Vengeance sticks that I thought were fried due to static
  electricity, so imagine my elation when I learned that they work. The only
  unfortunate thing is that they're way too tall, so I can't install the hard drive
  bay back in, but everything seems okay, even if the front panel is a little loose.

## Setting up the cluster and remote access

But yeah, after the rest of the basic configuration (BIOS settings, account creation,
repos + user accounts, etc.), I was able to hook everything up to the switch and
set up the cluster on Proxmox.

![The Proxmox VE dashboard, showing the cluster](/media/posts/homelab/2026-12-04/03.jpg)

![The "it's alive" scene from Frankenstein, 1931.](/media/posts/homelab/2026-12-04/04.gif)

Once the cluster was set up, the next thing I set myself to was setting up remote
access via Headscale. Tailscale is genuinely so useful as a tool, but I did want to
experiment with hosting everything myself, especially now that I have this cluster
to look after, too.

It was pretty simple, all things considered. I installed Headscale on the VPS I
use to also host this blog; there is more than enough headroom for it with this
specific Hetzner instance (I believe it's a CX23?), and since Caddy is already
installed, I can configure it as the reverse proxy.

To get everything to behave correctly though, and to be somewhat "safe" with using
this for SSH, I set up an access policy to dictate how the different machines on
the network are able to talk to each other. This part was slightly annoying since
I never had to do this with the previous tailnet I created, but it wasn't so bad
after you get ahold of the syntax.

## Adding extra drives

Because the one HP unit no longer has a hard drive bay, I figured I should probably
grab a few hard drive enclosures so it has something. So that's what I did, and I
installed some of the old hard drives I had into them, then ran the extended
S.M.A.R.T. I should've ran a while ago (but didn't because they took too much
time and I was lazy). Pleasantly, all of the drives seem pretty healthy, but I would
probably want to add a network NAS and figure out an off-site backup solution later.

![The cluster. HP units on top with hard drive enclosures, gaming PC on the bottom.](/media/posts/homelab/2026-12-04/05.png "It's beautiful, isn't it?")

That's the current setup, in all of its glory. Next step? Get Linux Mint running on
the Acer because the TV just shows a plain login screen currently.

That's all for now. See ya for the next update.
