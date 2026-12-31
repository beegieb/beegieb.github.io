---
title: "The Unfinished Universe"
description: "Why your choices matter, why tradition isn’t stupid, and what pop physics gets wrong about the shape of reality."
pubDate: 2026-05-09
tags: ["Physics", "Complexity", "Epistemology", "Essays"]
featured: true
draft: false
---

If you read enough popular physics writing, you will, sooner or later, run into a sentence that says something like this:

> Time, as we experience it, is an illusion. Past, present, and future all exist equally. The universe is a four-dimensional block. Your sense that this moment is special, that the future is open, that your choices matter — that is the way your brain processes a frozen structure.

Einstein said something like it. Brian Greene says it. Sean Carroll says it on most days. The pop-physics consensus has converged on it as the obvious consequence of relativity.

The corollary — sometimes stated, more often left to settle into the reader unchallenged — is this:

*Nothing you do creates anything, because everything is already created.*

This is bad physics popularisation. It is also corrosive moral psychology. And the picture I want to argue for in this essay is a different one — one that is more honest about the physics, more useful for thinking about your life, and gives a more interesting answer to the questions you might have been hoping physics could answer.

The short version: the universe is not a finished thing being observed. It is an unfinished computation being run. The future is not a place. It is a thing being made — right now — and your choices are part of how it is being made.

That is not metaphysical magic. It is the operational consequence of taking the physics seriously instead of taking the *popularisation* seriously.

It will take some time to make that case. The argument runs through some interesting territory — relativity, machine learning, the way perception works, why some old religious practices survived for millennia, what is actually happening when you make a decision — and the connections between these things are part of the point. So this will be long. That’s fine. The thesis is that everything is connected. It would be strange to argue that in three paragraphs.

Settle in. We are going somewhere.

## 1. The frozen block is not what the equations say

Here is the move that does the work in the standard popularisation, and here is why it does not work.

Special relativity says, very roughly, that observers moving relative to one another will disagree about which events happen “at the same time.” There is no globally privileged notion of “now” that all observers share. From this, philosophers and popularisers have inferred that, since no observer’s “now” is special, *all moments must exist equally* — past, present, future — and therefore the universe is a frozen four-dimensional structure, and the flow of time is an illusion.

The first step is fine. The second step does not follow.

What relativity actually says is that there is no globally agreed-upon way to slice spacetime into “moments.” It does not say there is no flow, no becoming, no genuine present. It says that *if* you wanted to slice spacetime into time-slices, different observers would slice it differently. That is a statement about coordinate choices. It is a statement about how we describe a process. It is not a statement about whether the process is happening.

The slide from “no privileged now” to “all moments equally real” is a metaphysical leap, not a physical conclusion. It is a leap that some philosophers have defended and others have attacked, and the attack is alive and well in the foundations literature. Lee Smolin, Tim Maudlin, and a number of others have spent careers on this; if you want a serious technical version of the alternative, *Time Reborn* (Smolin) and *The Metaphysics Within Physics* (Maudlin) are the right places to start.

The point I want to make here, before going any further, is that the leap is *optional*. The physics is consistent with both the frozen-block picture and a picture in which time is real and the future is being made. Anyone who tells you otherwise is either confusing physics with metaphysics, or selling you a particular metaphysics under the cover of physics.

Once that’s clear, the question becomes: which picture is more useful, more honest, and more consistent with the rest of what we know? My claim is: the second one. The rest of this essay is the argument.

## 2. The universe has no preview button

Here is a stronger reason to think the future is not a finished thing.

Consider what it would take to actually know the future in advance. Some process, somewhere, would have to compute the answer. It would have to take the current state of the world (or some part of it), apply the rules, run the dynamics forward, and figure out what happens next.

But any process that does this is itself part of the universe. It is subject to the same physics, running at the same speed, using the same kind of substrate. And there is a deep result, accumulated over the last fifty years, that says: for most interesting systems, you cannot compute the answer faster than the system itself takes to evolve.

Stephen Wolfram has been pushing this idea since *A New Kind of Science*. He calls it *computational irreducibility*. The basic claim is that for a wide class of dynamical systems, the only way to find out what they do is to run them. There is no shortcut. No formula gives you the answer in closed form. The system *is* its own fastest simulator.

This is not a statement about our ignorance. It is a statement about the physics of computation. Seth Lloyd, working out the limits of physical computation in detail, has shown that the universe imposes hard limits on how fast any system can transition between states, how much information it can store per unit volume, and how much energy it costs to erase a bit. These limits are not engineering constraints we will overcome with better technology. They are built into physics. They apply to quantum computers. They apply to any oracle anyone could ever build.

There is no oracle hiding in the back office of reality. No precomputed answer. No view from outside. The universe is the unique evaluator of its own future, and the evaluation is happening now.

This already strains the frozen-block picture. The frozen-block picture asks you to believe the entire four-dimensional structure — past, present, future — exists as a coherent whole. But if no process anywhere can ever compute or access that whole, the existence of the whole is doing no work. Nothing observes it. Nothing depends on it. The four-dimensional block becomes an object whose existence has no operational meaning — a metaphysical decoration on top of physics that adds nothing to the predictions.

At that point, the question of whether the block “exists” is a question about the meaning of the word *exists*. If you mean “could in principle be observed, computed, or accessed by any physical process” — no, it cannot. If you mean “something I am free to assert about regardless of whether anything could ever check it” — sure, but then you are not doing physics anymore.

The alternative I want to defend: the future does not exist *yet*. Not in the sense of being hidden behind a curtain, but in the sense of not yet having been computed. The only process that could compute it is the universe itself, running forward, and the running is what time is.

## 3. The same trick, in different costumes

Once you accept the universe as a computation being run, the next question is: what kind of computation? What is the machinery actually doing the work?

Here is a striking pattern that becomes visible once you stand back and look at apparently unrelated fields.

In classical physics, every system that obeys the laws of motion does so by following a particular kind of rule. The system “picks” the trajectory through the space of possible motions that minimises a quantity called the action. This is the principle of least action. Joseph-Louis Lagrange wrote it down in the 1700s; almost all of modern physics is built on it.

In statistics, the way you update beliefs in light of evidence — Bayes’ theorem, the foundation of modern probabilistic reasoning — turns out to have the same mathematical shape. You can write down a quantity (a “free energy”) whose minimum is the correct posterior belief, and the act of updating is, mathematically, descending the gradient of this quantity.

In machine learning, the way a neural network is trained — the algorithm that finds the right weights — is, again, the same machinery. The network “rolls down” a loss landscape. Friction in the rolling is what makes it settle on an answer instead of oscillating forever. Add noise (which is what stochastic gradient descent does, by working with random subsets of data) and you get, in continuous-time math, *precisely* the equation Einstein wrote down in 1905 to describe the random motion of pollen grains in water.

In evolutionary biology, the way a population changes over generations — selection acting on variation — has the same shape. The population “descends” a fitness landscape. The math, once you set it up properly, is the same.

This is not a coincidence. Or rather, if it is a coincidence, it is a coincidence that keeps being discovered, decade after decade, in field after field, until eventually you have to admit it is not a coincidence at all.

*Nature has remarkably few moves.* Every system in this list — a planet orbiting the sun, a bacterium adapting to antibiotics, a Bayesian statistician updating beliefs, a neural network being trained — is doing some version of the same thing: descending a gradient on some landscape, subject to noise, subject to constraints. The landscape changes. The geometry changes. The system being described changes. The move does not.

This is why the same equations keep showing up in fields that look unrelated. They are not unrelated. They are the same trick, applied in different costumes.

I want to be careful here. This is not a claim that physics is doing machine learning, or that the universe is a brain, or any of the usual mystical leaps. It is a more sober claim: there is, in the mathematics of *finding the right configuration of a complex system*, essentially one trick. The trick has many implementations. The implementations look different. Underneath, they are all working out the same kind of problem, and so they all share structure.

Why does this matter for the rest of the argument? Because it tells you something about what kind of object the universe is. The universe is not the kind of thing that executes a precomputed program. The universe is the kind of thing that *settles into states by optimisation*. Those are very different metaphysical claims, even though they sound adjacent.

## 4. Local and global are the same story

There is a fact you may have learned in calculus class and not thought about much since, and it is one of the most quietly profound things in mathematics.

Imagine a river running through a valley. You can measure the flow of the river in two completely different ways. You can stand on one bank and watch every point along the river — measuring the local current at each spot, summing it all up. Or you can ignore the interior and just count what enters and leaves at the ends.

The fundamental theorem of calculus says these two measurements have to give the same answer. Not approximately. Exactly.

This is not a fact about rivers. It is a fact about what it means for something to be a continuous quantity. You cannot have a coherent description of a process happening *locally everywhere* without that description matching the *globally accumulated* version of the same process. Local and global are not separate descriptions; they are two ways of telling the same story.

This is a duality that I think is hiding underneath much of what this essay is about. The full mathematical version (the generalised Stokes theorem, on differential forms) is famously elegant. The compact form says: *the integral of a thing over a region equals the integral of that thing’s “boundary version” over the region’s boundary*. Bulk equals boundary, in the right sense. Calculus, when you really look at it, is the working-out of this single duality at greater and greater levels of generality. It is one extraordinarily well-developed language for an idea — local information and global information are dual — that turns out to apply far beyond mathematics.

Why does this matter? Because reality keeps doing this trick.

When physicists figured out in the 1970s and 1990s that the maximum amount of information you can pack into a region of space is set by the *area of the boundary*, not the volume of the interior, they were discovering a version of the same fact. (This is the *holographic principle*. It remains one of the strangest features of modern physics. Gerard ’t Hooft and Leonard Susskind proposed it; Juan Maldacena gave it a concrete formulation in 1998 that is still being worked out.) When neuroscientists figured out that the brain doesn’t see “the world” but rather reconstructs an internal model from the boundary data hitting your sensory surfaces — same fact, different scale. When machine learning practitioners discovered that the right way to train a neural network is to propagate error from the *boundary* (the output layer) back through the *bulk* (the hidden layers) — same fact, different scale again.

This is the structure that keeps showing up. Not because reality is “really calculus” in some mystical sense, but because *any system where local and global have to remain consistent has to obey this kind of duality*. And almost every system worth studying is such a system.

I’m flagging this here because the rest of the essay is going to keep tripping over it. When I talk about how perception works, I will be talking about a version of it. When I talk about agency, I will be talking about a version of it. When I talk about what’s wrong with reductionism — the failure mode of trying to understand systems by breaking them into pieces — I will be talking about why this local-global duality is exactly the structure that reductionism does not preserve.

Hold this in mind. We will come back to it more than once.

## 5. Every system in the universe has a budget

This is the section that, if I had to pick one to take to the dinner table, I would take.

Here is the claim, in one sentence: *every system in the universe has a finite information budget, and it has to choose how to spend that budget between processing its own internal state and broadcasting to other systems*.

Let me say what this means concretely, because the consequences are striking.

Light — a photon traveling through space — sits at one extreme of this tradeoff. It moves at the maximum speed the universe allows. It has spent its entire budget on propagation. And, as a direct consequence of how relativity works, it experiences *no internal time at all*. From the photon’s own (mathematical) frame, it is emitted and absorbed in the same instant. It has no inner life. It is pure broadcast.

A black hole sits at the other extreme. From outside, a black hole emits almost nothing — its event horizon hides everything that crosses it. Internally, an enormous amount of state is being processed, but none of it is reaching you. It is pure inner life, near-total broadcast silence.

You are somewhere in between. So is a star. So is your dog. So is every system anywhere. Every entity in the universe lives on this spectrum, and where it lives is a real physical constraint, not a metaphor.

The reason this matters is that it makes the central confusing feature of special relativity — time dilation — *intuitive*. The reason a fast-moving clock ticks slowly is not magic. It is that the clock is spending more of its budget on propagating through space, so it has less budget left for ticking. The reason a clock at rest ticks at maximum speed is that it is spending its entire budget on internal processing. The reason no clock can tick faster than its rest rate is that there is no more budget to spend; the rest state already has the dial cranked all the way inward.

This is not new physics. It is a reframing of physics you already know, in a vocabulary that makes the physics feel like something you could have *guessed* rather than something you have to be told. It is, in my view, what relativity should have always been taught as, and the reason it is famously hard to learn is that the standard presentation skips the budget metaphor entirely.

The reason I’m spending so much time on this is that the same tradeoff appears, with the same structure, *everywhere*.

In a cell: ribosomes can’t both build proteins and signal across the membrane at the same maximum rate; the cell has to allocate. In a brain: neurons can’t both compute locally and propagate signals at maximum bandwidth; there is a tradeoff. In a company: engineers can’t both ship features and document them at the same rate; tradeoff. In a startup: you cannot both build the product and tell the world about it at the same rate; tradeoff. In a large language model — the kind of system I happen to be writing this essay with — you cannot both do deep internal reasoning and produce streaming output at maximum speed; tradeoff.

In every case, the structure is the same: any system with finite resources has to choose between *being* and *signalling*, between processing what it has and telling others about it. The shape of the choice depends on the system. The existence of the choice does not.

There is a deep mathematical reason this is universal. (Mathematicians and physicists know it through a result called the Lieb-Robinson bound; it says that any system of locally interacting parts has an emergent “speed of light” — a maximum rate at which information can propagate from one part to another — even if the system has nothing to do with relativity. The tradeoff falls out of any sensible model of how local parts interact.)

But the practical version is simpler. If you remember one thing from this essay, remember this: *every system in the universe is constantly trading off internal processing against external broadcast, and where the system sits on this tradeoff determines almost everything interesting about it*.

This will come up again when we talk about agency, because *you* are a system on this tradeoff, and your sense of yourself as a coherent thing is partly a story about how you allocate the budget.

## 6. You are a window in the fog

If the universe is an unfinished computation, what does it mean to be a finite piece of that computation? What does the world look like from inside a system that has limited budget, limited memory, limited speed?

Here is the picture.

Look forward in time from wherever you are. The future is not just larger in the obvious sense — more stuff out there, more events, more possibilities. It is *combinatorially* larger. Every second, the dynamics of the world branch into a wider and wider set of distinguishable outcomes. By next week, the number of meaningfully different futures has multiplied many times over. By next year, the number is astronomical. By next decade, past comprehension.

This is not a quirk of human cognition. It is a feature of chaotic dynamics, which is to say, most dynamics. Mathematicians measure it with something called the Kolmogorov-Sinai entropy, but the practical content is just this: the future is exponentially big, in a way that is far more aggressive than the growth of physical space.

The same is true looking backwards. The number of pasts consistent with the present is also exponentially huge, and the further back you look, the worse the situation gets. The deep past is *causally underdetermined* by present evidence in a very strong sense — there are exponentially many possible histories that would have led here, and no finite amount of present data can pin down which one is right.

For any finite system trying to think about its situation, this poses a problem. You cannot evaluate all the futures; there are too many. You cannot reconstruct the full past; there is too much. What do you do?

The mathematics has a unique answer: you weight things exponentially. You give the near future more attention than the far future, and the near past more weight than the far past, and the decay rate of your attention is matched to the branching rate of the dynamics. This is, mathematically, the only way to compute coherently against an exponentially-structured horizon. Any other shape diverges.

In machine learning, this is called *discounting*, and the discount rate is usually treated as an engineering hyperparameter. It is not. It is a physical necessity. The discount rate has to match the dynamics of the environment, and any agent operating with the wrong rate is either drowning in too much future or starving for too little.

What does this look like from the inside? It looks like this: your present is not a knife-edge instant. It is a *window*. The window has an interior — what feels close, what feels currently relevant — and it fades off in both directions. The width depends on what you are paying attention to. When you are catching a ball, your effective present is about a hundred milliseconds wide. When you are planning your year, your effective present is several months wide.

You are not one window. You are a committee of windows, all running at once. Your reflexes operate on milliseconds. Your moods on hours. Your habits on weeks. Your sense of self on years. This is not a bug. It is the only architecture that can correctly handle the fact that different parts of your life have different dynamical rates.

Behavioural economists have spent decades documenting that humans discount the future “irrationally” — that we make choices that don’t fit a single clean exponential. The geometric reading says they are wrong about the irrationality. The marginal-over-a-committee-of-rates *looks like* irrational behaviour to someone expecting a single rate; it is actually the rational aggregate of a system that does not know in advance which dynamical regime any given decision belongs to. The committee is the correct architecture. The “irrationality” was the model being wrong.

The reason this matters for the larger argument: an agent in an unfinished universe cannot have an infinite view. The view is window-shaped, exponentially weighted, and that is not a deficiency. *That is the only shape that lets the agent compute coherently at all.* We will come back to this when we talk about ethics.

## 7. You don’t see the world; you build it

Look up at a star tonight.

The physical event happening at *you* — at your body — is *photons* in your local electromagnetic field exciting receptors in your retina. The star is not in the loop. The star is light-years away. It may have died long before the photons left it. The star is not the cause of your seeing it. The photons are.

What you experience as “seeing the star” is something your brain constructs. The retinal data flows in. Your visual cortex assembles, from this thin stream of boundary data, an inference: *there is a hot luminous object very far away, in such-and-such direction*. The star, as you experience it, is a hypothesis your brain is running about the simplest explanation for the pattern of photons hitting your eye.

This is not a special feature of vision. Hearing thunder is the detection of pressure waves at your eardrum; the lightning was elsewhere and is already over. Feeling heat from a fire is infrared photons absorbed at your skin; the fire is a model your brain maintains to account for the absorption pattern. Even reading these words is a sequence of local interactions at your retina, which your brain unfolds into “someone wrote this.”

The far thing is never in your causal neighbourhood. Only its boundary data is.

What you have direct access to, in every modality, is the *boundary field at your sensory surfaces*. Everything else — the three-dimensional scene you appear to inhabit, the objects in it, the causal relationships between them, the agents you take to populate it — is reconstruction. Your brain is doing something formally similar to what a hologram does: taking a lower-dimensional pattern at a surface and unfolding it into a higher-dimensional scene the pattern is consistent with.

This sounds spooky when you first encounter it. The natural reaction is some kind of skepticism: *wait, if I don’t have direct access to the world, how do I know there is a world at all?* But the skepticism is misplaced. The boundary data your brain is decoding is *lawful*. It has correlations across modalities — what you see lines up with what you hear and what you touch — and it has predictive structure: if you act, the boundary changes in ways consistent with a coherent model of an external world. The reconstruction is doing real work. It is what makes you able to catch the ball, walk through the room, recognise the friend. Without the model, the data is just noise. With the model, it becomes a world.

This is the same bulk-from-boundary structure we talked about in Section 4, now running at the scale of *you*. The boundary data is what you have. The world is what you build from it. The two descriptions — “boundary data flowing in” and “world out there” — are dual; they are two ways of describing the same situation, and neither is more fundamental.

(This is the working picture in contemporary computational neuroscience, by the way. It goes back to Hermann von Helmholtz’s “unconscious inference” in the 19th century, gets formalised as predictive coding by Rajesh Rao and Dana Ballard in the late 1990s, and is the central framework in Karl Friston’s *active inference* program. It is not a fringe view. It is approaching consensus.)

Why does this matter? Because it changes what agency is. On the naive picture, the world exists first, you perceive it, you deliberate about it, you act on it. You are downstream of the world at every step. On the picture I am defending, you do not act on the world. You act on a *model* of the world that you are continually constructing. The model is where the future gets projected. The model is where alternatives are compared. The model is where choice happens. The world enforces the boundary — it is what gives you the data, and it is what your actions will eventually affect — but the deliberation is happening over the model.

This sounds like it diminishes you. It does not. A system that tried to act directly on the world, with no internal model, could only react. It could not deliberate, plan, imagine, or choose. The model is *exactly* what makes you the kind of thing that can act rather than just respond.

## 8. You are not watching; you are computing

We have enough pieces now to say what I think agency really is.

You are a finite computational subsystem embedded in an unfinished universe. Boundary data flows in through your senses. You maintain an internal model of the world to account for the boundary data. You run the model forward to project what will happen if you do various things. You select an action and execute it. The action changes what subsequent boundary data will look like — for you, and for every other system whose data you are now part of.

Your “choice” is the forward computation of your model under your priors, your integration windows, and your history. You did not choose your priors. You did not choose your history. You did not choose the boundary data hitting your senses right now. But the computation that takes all of those inputs and produces an output is the computation that *is you*. The output is yours not because you chose the inputs but because the computation is what you are.

This is a real form of agency. It does not require any metaphysical magic — no libertarian free will, no soul, no quantum indeterminacy stepping in to break the chain. It does not require the standard philosophical fudge of “you are free if your action flows from your own desires” either, which is true but oddly thin. The version I am defending is sharper:

*Your choices matter because the universe has not yet computed the consequences, and the computation passes through you.*

There is no precomputed answer that your deliberation is “really” copying. There is no view from outside the universe that has the answer already. There is the running of the universe, and your deliberation is part of the running. The reason your choices matter is not that they break the laws of physics. It is that the laws of physics, run forward without shortcut, *depend on what you do*.

This is a strong claim, and it is worth distinguishing it from two failure modes.

The first failure mode is the *apathetic block universe*. This is the view that, because the equations of physics don’t single out a privileged moment, all moments must exist equally, and therefore the future is fixed, and therefore your choices are illusory or theatrical. Everything in this essay so far has been an argument against this view. The equations do not entail it. The operational meaning of “existence” rules it out. And the picture it offers is corrosive to the very capacities — judgment, commitment, the willingness to be wrong and try again — that make you the kind of thing that can do good work in the world at all.

The second failure mode is *vitalist agency*. This is the view that agency requires some special metaphysical ingredient — a soul, a non-physical mind, a quantum-mechanical fluke — that places it outside the ordinary causal order. This view is empirically unsupported and conceptually obscure. It also doesn’t help: even if there *were* such an ingredient, it would not explain why your choices matter. The structural account I am giving does explain that, without needing anything beyond physics.

The position is between these poles: agency is real, it is woven into the ordinary causal fabric of the universe, and it survives — indeed, comes into focus — when you take the computational status of physical dynamics seriously.

You are not a spectator. You are not a marionette either. You are part of the universe’s process for figuring out what happens next, and your choices feed back into that process. Nothing outside the universe is watching the answer come in. There is no outside. The universe is making the answer, and you are part of how it is making it. Your deliberation is not theater. It is mechanism.

## 9. Tradition is not stupid; it is compressed wisdom

If the future is genuinely open, and your choices matter, the next question is the obvious one: what should you do?

Here we come to the part of the argument that is going to make some readers uncomfortable, because the natural conclusion turns out to point in a direction modern secular consensus has been pointing away from for two centuries.

Start with the question, before objecting to the answer: where would you go, in human knowledge, to find practical wisdom about *how to live*?

The default modern answer is: science. Use evidence. Run studies. Update your priors. Read the latest randomised controlled trials. Live by what is empirically supported.

This is great, as far as it goes. It does not go very far. The reason is that the most important questions about how to live — how to raise children, how to organise a community, how to handle death, how to choose a partner, how to balance work and rest, how to deal with grief, how to set up a society that does not collapse — are questions about *high-dimensional coordination problems with long time horizons and feedback loops longer than any individual lifetime*. They are exactly the kind of question randomised controlled trials cannot answer, because you cannot randomise the relevant variables, and you cannot wait long enough to see the consequences.

So where else do you go?

This is the place to take seriously something that the modern intellectual consensus has been steadily training you to dismiss: traditional religious and cultural practices.

Here is the standard secular critique of religion.

*Religion makes propositional claims (a god exists, souls survive death, prayer works). The claims are not supported by evidence. Therefore the whole enterprise is irrational and should be discarded.*

This critique is correct about the propositional claims. It is also catastrophically missing what religion is actually doing.

Joseph Henrich, an anthropologist at Harvard, has spent his career documenting what cultural traditions actually accomplish. His book *The Secret of Our Success* is the right place to start if you want the full picture, but here is a representative example.

In parts of South America, indigenous peoples processed cassava — a staple food crop — with an elaborate multi-step ritual that took days. Soaking. Scraping. Washing. Fermenting. Boiling. Waiting. Anthropologists studying these communities sometimes asked: why all the steps? What’s the point?

The point, it turned out, was that cassava contains cyanide. Without the elaborate processing, you would die. With the processing, you would not. The indigenous people did not know about cyanide. They did not know about the biochemistry. They could not have explained, in propositional terms, what the ritual was doing. What they *knew* was that people who skipped steps got sick or died, and that the full procedure worked.

This is what religious and traditional practices are doing across the board. They are *multi-generational filtering processes*. They are the things that worked, accumulated over thousands of years, in conditions where you could not have figured out *why* they worked. The propositional content — the theological scaffolding — is the cultural form in which the practice gets transmitted. It is not the practice itself.

This shows up everywhere once you look for it. Polynesian fishing taboos that prevent over-harvesting during spawning seasons. Kashrut and halal rules that addressed pre-refrigeration pathogen problems. Hindu cow protection that supported the agricultural economy of monsoon-dependent farming. Marriage and kinship structures whose functions are visible only at the population level over generations. These are not arbitrary. They are answers to high-dimensional coordination problems, refined over millennia, encoded in the form that could survive transmission across cultures with no scientific apparatus.

The position I want you to take seriously is not “any specific religion is true.” It is the much weaker, and much more defensible, claim that *practices and institutions which have survived long stress-tests against reality probably encode information that no individual could derive from first principles, and dismissing them on the basis of their propositional content alone is throwing away something valuable*.

This is not an argument for blanket conservatism. Many traditional practices encode cruelty, and historical error along with the wisdom. The work of evaluation — keeping what survives, discarding what doesn’t — remains to be done. What I am rejecting is the lazy modern stance that the evaluation can be *skipped* by checking the theology against natural science, finding the theology wanting, and dismissing the whole package.

There is a deeper convergence too. The most sophisticated versions of the major religious and philosophical traditions, in their most mature forms, have converged on a recognition that the most important truths cannot be fully captured in propositional form. The Tao that can be spoken is not the Tao. The God who can be defined is not God. The Buddhist via negativa. The Christian apophatic tradition. The Jewish prohibition on uttering the divine name. The Islamic insistence on the radical otherness of God. Wittgenstein’s “whereof one cannot speak, thereof one must be silent.” The pragmatists. All of them, in different vocabularies, are saying the same thing: the territory exceeds any possible map. Direct articulation is inherently lossy. Practice is the only place the full thing survives.

This is *exactly* the position you arrive at when you take computational irreducibility seriously. The universe cannot be fully described from inside the universe. The most important facts about how to live cannot be derived from first principles. The appropriate stance toward both is one of practice — try, observe, update, try again — rather than propositional certainty. Religion has been articulating this for thousands of years, in vocabularies that were imperfect because the only available vocabularies were imperfect. Throwing the whole thing out because the vocabularies are imperfect is an error.

The science and the religion, at their best, are saying something very similar in different dialects. Most arguments between them are arguments about the dialect.

## 10. How to live on the growing edge

If everything in the preceding sections is right, what follows for how you should actually live?

The strong implication is that *the future is genuinely open*, and *your choices are not just locally consequential but globally constitutive*. The universe is currently figuring out what it is, and you are part of the figuring.

The weaker but more practically pressing implication is that *there is no precomputed answer*. No oracle. No view from outside. No authority — religious, scientific, philosophical, political — that has already done the work. Ethics, like science, has to be done by running the experiment, observing the results, and updating.

This is *not* moral relativism. The fact that you have to run experiments to find out the answer does not mean all answers are equally good. Some moral systems collapse when stress-tested against reality. Some societies produce coherent flourishing; some produce dysfunction and self-destruction. The selection pressure is real, and it is operating all the time, on every individual and every community. What I am rejecting is the fantasy that one could precompute the right answer from first principles without running the experiment. That fantasy is the same fantasy as the block universe, applied to ethics: the belief that the answers are already there, fixed, waiting to be derived. They are not. They are being made — by you, by your communities, by the running of history — and the running cannot be shortcut.

There is also a quieter implication that follows from the finite-window picture of Section 6. The window over which you can coherently integrate is finite. The far future is not available for direct planning. The deep past is not available as a direct constraint on present choice. What is available is the window. This is not a counsel of short-sightedness — the window can be wide, can be extended by tools and institutions, can be sharpened by good priors. But it is a counsel against the demand for an infinite-horizon optimum that no finite agent could ever compute. Living well, on this picture, is *living well in your window*, with awareness that the action you take now is what reaches into the next slice of boundary data the universe will compute.

In practical terms, here is what falls out.

There is no answer key. Nothing has done your moral homework for you. This is not the same as saying everything is permitted; it is saying the only way to find out what works is to try things and watch what happens. Some ways of living survive contact with reality. Some don’t. The ones that survive are not random — they encode real information about how to coexist with other people, with other living things, with the constraints of physics — but the information is not derivable from first principles. It is accumulated, generation by generation, by people running the experiment of being alive. Your turn at the experiment is now.

The universe is keeping score, not by punishing or rewarding, but by the simple fact that some configurations persist and some do not. The selection is impersonal. It is also relentless. You are a configuration. So is your family. So is your community. So is whatever you are building. The configurations that survive are the ones that have figured out how to handle reality. The ones that don’t, don’t.

This is the *opposite* of the conclusion the apathetic block universe pushes you toward. The block universe says: nothing you do creates anything. The picture I am defending says: *almost everything that exists, exists because something like you made it, and almost everything that will exist depends on what you and others like you do next*.

The future is being made. You are part of how it is being made. That is not a heroic fantasy. It is the operational situation.

Your move.

## 11. The real science ahead

I want to say one more thing before stopping, because it is the part of this picture that I think is most actionable for anyone doing technical work — and it ties together every thread that has run through the rest of the essay.

The dominant strategy in modern science — the one that has produced almost all of the spectacular successes of the last four hundred years — is *reductionism*. You take a complex system, you break it into pieces, you understand the pieces, you reassemble. It works fantastically well for systems where the pieces are weakly coupled and the scales separate cleanly. It is the right tool for almost all of physics and chemistry, and it has been extended with great success to large parts of biology.

But.

There is a growing list of problems where reductionism does not work. Consciousness is on the list. The economy is on the list. Climate is on the list. Ecosystems are on the list. Biological development is on the list. Large neural networks are on the list. Cancer is on the list. The dynamics of political polarisation is on the list. The behaviour of pandemics is on the list. The brain — really any complex cognitive system — is on the list.

The reason these problems do not yield to reductionism is that the scales *do not decouple*. The macroscopic behaviour of these systems depends on coupling between scales that you destroy when you break the system into pieces.

Here is a small example. You are walking through a forest and you step on a bee. The bee stings you.

The bee is, in physical terms, a tiny event — a few milligrams of biology, a millisecond of activity, a stinger and a small amount of venom. But the response, both in you and in the bee, is global. The bee dies. Your immune system mobilises across your entire body. Your nervous system encodes the location and the circumstances and updates your future behavior. You may tell others about it, propagating the consequences out into your social network. If you happen to be allergic, you may go into anaphylactic shock and die — a microscopic local event terminating a macroscopic organism. And the consequence is mediated *through every scale of the system at once*: molecular, cellular, organismal, neural, behavioral, social. There is no way to predict what happens by analysing just the bee or just you in isolation.

The bee sting is a trivial example. Cancer is a less trivial one — a single rogue cell can take down an entire organism by hijacking the multi-scale machinery that made the organism possible. Political polarisation is another — a few people’s opinions, propagating through a network with the wrong structure, can flip the global state of a country. The dynamics of a large neural network during training is another — local weight updates produce emergent capabilities that no single weight contains. The formation of consciousness, whatever consciousness is, is almost certainly another. And the central thesis of this whole essay has been that the *universe* is a system of this kind: where scales couple, where local and global are dual rather than separate, where the bulk and the boundary are different views of the same thing.

The mathematics for systems like this is incomplete. We have hints. Renormalisation group methods came out of physics for handling scale-coupling in certain restricted cases. Information geometry, active inference, sheaf theory, category-theoretic approaches to complex systems — there are several active research programs trying to extend our mathematical reach into multi-scale-coupled systems. Modern machine learning has, somewhat accidentally, produced a complex high-dimensional system that we can study experimentally at every scale at once: we can probe a neural network at the level of individual weights, individual circuits, individual layers, and the network as a whole, all simultaneously, with full reproducibility. Nothing in nature offers this combination of complexity and accessibility. The math being developed to make sense of these systems is, I believe, going to be the math we needed for half a dozen other fields to make progress.

I think the next major scientific revolution — and I do not use that phrase lightly — will come from cracking the mathematics of multi-scale-coupled systems. The work has been quietly accumulating for decades. The tools are not yet mature. But the convergence of complex-systems theory, machine learning, theoretical neuroscience, and the foundations of physics is, in my view, where the new mathematics is going to come from.

This matters for the practical reader of this essay, because almost everything important in your life is one of these systems. Your family. Your career. Your body. Your community. The political system you live under. The economic system you participate in. The ecological system you depend on. All of them are systems where scales couple, where local events propagate globally and global structure constrains local events, where reductionism gives you a partial and often misleading picture.

The anti-reductionist stance is not anti-science. It is the *frontier* of science. Reductionism is what we already know how to do. The next thing is harder. And it is the same kind of harder as everything else this essay has been about: it requires you to take seriously the bulk-boundary structure of reality, the irreducibility of running the dynamics forward, the way local and global have to remain consistent across scales, and the way every system on the path is making tradeoffs between internal processing and external broadcast.

The science of the next century is the science of systems where the pieces don’t sit still while you study them. The science of the next century is the science of the unfinished computation. You are going to live through some of it.

## Where to go from here

If you want to dig into the technical defence of any of this, here are the places to start. (A more rigorous treatment of each of these threads is forthcoming as part of the technical companion to this essay.)

**On time, the block universe, and presentism:** Lee Smolin, *Time Reborn* (2013); Tim Maudlin, *The Metaphysics Within Physics* (2007); Roberto Mangabeira Unger and Lee Smolin, *The Singular Universe and the Reality of Time* (2014).

**On computational irreducibility and physical limits to computation:** Stephen Wolfram, *A New Kind of Science* (2002); Seth Lloyd, *Programming the Universe* (2006); Seth Lloyd, “Ultimate Physical Limits to Computation,” *Nature* (2000).

**On variational structure across physics, learning, and inference:** Shun-ichi Amari, *Information Geometry and Its Applications* (2016); Cédric Villani, *Optimal Transport: Old and New* (2009); Karl Friston, “The Free-Energy Principle: A Unified Brain Theory?” *Nature Reviews Neuroscience* (2010).

**On bulk-boundary structure, holography, and the role of calculus:** Michael Spivak, *Calculus on Manifolds* (1965), for the math; Theodore Frankel, *The Geometry of Physics* (2011), for the physics; Gerard ’t Hooft, “Dimensional Reduction in Quantum Gravity” (1993); Leonard Susskind, “The World as a Hologram” (1995).

**On perception as inference and the active inference framework:** Andy Clark, *Surfing Uncertainty* (2016); Thomas Parr, Giovanni Pezzulo, and Karl Friston, *Active Inference* (2022).

**On agency and the openness of the future:** George Ellis, *How Can Physics Underlie the Mind?* (2016); Christian List, *Why Free Will Is Real* (2019); Sean Carroll, *The Big Picture* (2016), as a serious example of the position I am arguing *against*.

**On religion, tradition, and cultural evolution:** Joseph Henrich, *The Secret of Our Success* (2015), and *The WEIRDest People in the World* (2020); Robert Boyd and Peter Richerson, *Culture and the Evolutionary Process* (1985); Ara Norenzayan, *Big Gods* (2013).

**On the limits of reductionism and the science of complex systems:** Philip Anderson, “More is Different,” *Science* (1972); Stuart Kauffman, *Reinventing the Sacred* (2008); George Ellis, *How Can Physics Underlie the Mind?* (2016) again, on top-down causation.
