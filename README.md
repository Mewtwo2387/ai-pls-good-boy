# AI Please... Good boy...
### An agent documentation template

Recent AI agents (especially Codex) seem to be very heavily tailored towards pure vibe-coding, where after you prompt it to do something it just picks all of the design choices for you, to the point where the code is basically a black box to you and you have no better idea than anyone else about how your own thing actually works. You just end up with an AI ass website with footers and icons you did not ask for, and text that just smells AI. Or you end up with a game where it designed all of the underlying mechanics for you without you being aware of how it works. 

This might work for some people that just wants a quick app with no background in software design, but for me I'd rather be interrogated on how every single tiny thing works, than for it to silently implement a single unauthorized decision with me blinded.

Codex, as of Dec 2026, still also often generates a whole bunch of unmaintainable slop code that's really difficult for even the AI themselves to even keep track of after long periods of time. It's smart enough to eventually figure it out, but 1. that's a massive waste of tokens, and 2. it'll start to eventually deviate from what I asked for.

Which is why on every of my heavily vibe-coded shit I'll like introduce documentation following [Karpathy's LLM Wiki approach](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) and also force agents to interview me on every design choice similar to [the /grill-me skill](https://github.com/mattpocock/skills/tree/main/grill-me). This is a skeleton to use for my projects.

