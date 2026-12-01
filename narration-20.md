# Narration

Text-to-speech narration for the 20-minute talk, a shorter version of the 40- and
60-minute talks in `script.md`. Each `###` block is the audio for one build step,
keyed `slide.step` exactly as in the deck's URL hash (`#4.3` = slide 4, end of
build step 3), so the player can play block 4.3 while it animates build step 3 of
slide 4. Everything below a `###` header up to the next header is read aloud; the
label after the key is only for orientation. The keys follow
`dist/tenshocks-deck_20min.html` (`?v=20` when previewing `src/index.html`).

Written to be spoken: symbols and numbers are spelled out the way they should
be said, and references to the room are dropped. Names keep their normal
spelling here (so the captions read correctly); the lexicon at the end tells
the voice how to say them.

---

## 1. Title

### 1.1 · Title

Household Consumption Does Not Respond Directly to Interest Rates: Evidence
from Ten Macroeconomic Shocks. By Edmund Crawley and Will Gamber, of the
Federal Reserve Board.

The views expressed in this presentation are solely the responsibility of the
authors, and should not be interpreted as reflecting the views of the Board of
Governors of the Federal Reserve System, or of anyone else associated with the
Federal Reserve System.

---

## 2. Do households spend less when interest rates rise?

### 2.1 · The conventional view

Let me start with a very old question. Do households spend less when interest
rates rise? The conventional view, what Keynes called the classical theory of
the rate of interest, said yes: a higher return on saving encourages households
to save more and consume less.

### 2.2 · Keynes

Keynes was skeptical. In the General Theory he wrote that there are not many
people who will alter their way of living because the rate of interest has
fallen from five to four per cent, if their aggregate income is the same as
before. Notice the condition: holding income fixed.

### 2.3 · The chain

That doesn't mean interest rates don't matter. They matter through income: a
higher rate reduces investment, firms hire less, incomes fall, and consumption
falls with them.

---

## 3. Modern models side with the conventional view

### 3.1 · RANK

Modern models side with the conventional view. In the representative-agent New
Keynesian model, almost all of monetary transmission runs through the Euler
equation: when rates rise, households postpone consumption. That's the arrow
across the top, the direct channel.

### 3.2 · HANK

Heterogeneous-agent models dampen this. Many households are borrowing
constrained and don't adjust their spending much when rates change, so more of
the action runs through the indirect channel along the bottom, from investment
to hiring, wages and income. But even in HANK, households spend less when rates
rise and their income is held fixed.

### 3.3 · The question

Those are statements about models. We want to know what the data say.

### 3.4 · The answer

Here's the answer. In the data, the direct effect of interest rates on
consumption is zero. Transmission to households is all indirect, as Keynes
described, not as modern models assume.

---

## 4. Our approach: estimate the household block

### 4.1 · Zoom into the household block

Here's our approach. Think of any full macro model, with firms, banks, a
government, and price and wage setting. In a standard one-asset HANK model, the
household block sits inside it and takes in just two things: the expected path
of interest rates, and the expected path of after-tax income. Given those two
paths, aggregate consumption is pinned down.

### 4.2 · Three shocks flow through

That's our one key assumption: the shocks we use reach consumption only through
income and interest rates. Interest rates are equilibrium outcomes, so we can
never move them while holding everything else fixed. But we don't need to.
Monetary, fiscal and technology shocks each move income and rates in different
combinations, and to households, each is just another experiment on the same
block. A shock like the pandemic, which changed spending directly, fails the
assumption, and we don't use shocks like it.

### 4.3 · Estimate just this block

So we estimate only the household block. Unlike work that estimates a full HANK
model, such as Auclert, Rognlie and Straub, we never write down the rest of the
economy. That makes us robust to misspecification elsewhere, and it lets us
bring ten shocks of different types to the same question. Households don't
know, or care, why their income and interest rates moved.

---

## 5. Households see two paths

### 5.1 · Setup

To first order, the consumption response is two Jacobian matrices times those
two paths. The entry in row t and column s says how much consumption at date t
moves when households learn that income, or the interest rate, will change at
date s. Let me show you how this works with one shock, the Romer and Romer
monetary tightening.

### 5.2 · Income flows in

First, feed in the path of income. After the tightening, income falls
gradually, and the household block turns that into lower spending: the orange
area.

### 5.3 · Theta for income

Both Jacobians depend on parameters, which I'll call theta. For income, turning
theta mostly changes the timing of the response.

### 5.4 · Rates flow in

Now feed in the path of interest rates, which rise after the tightening.

### 5.5 · Theta for rates

Here the same dial matters a lot. Depending on theta, the response to interest
rates ranges from a large, immediate fall in spending to almost nothing.

### 5.6 · Measured response

Now bring in what consumption actually did, with its ninety percent band.
Spending doesn't drop on impact; it falls gradually.

### 5.7 · Search over theta

We turn the dial to find the theta that best matches the measured response.

### 5.8 · The verdict

At the best fit, the income part does essentially all the work. The
interest-rate part is close to zero.

---

## 6. Two approaches

### 6.1 · Structural

We estimate the household block in two ways. The first is structural: a
standard HANK consumer block with two free parameters. Theta-Y measures how
slowly households update their expectations about income, and theta-R how
slowly they update their expectations about interest rates.

### 6.2 · Non-parametric

The second is non-parametric. We let the data draw both the income and the
interest-rate Jacobians almost freely. The only restriction is that each is
smooth on either side of the diagonal. The structural model now only centers
the prior.

---

## 7. Structural approach: microdata discipline the income Jacobian

### 7.1 · The lottery evidence

The structural approach starts from the income Jacobian, and its first column
we can almost read off the data. Fagereng, Holm and Natvik show how Norwegian
lottery winners spend their winnings, year by year: about half of a win in the
first year, and then a long tail. That profile is the response to a surprise
income gain today. U.S. evidence on one-time payments points to similar
spending early on.

### 7.2 · The bridge

But we have little data on how households spend income they anticipate. So we
use a structural model as a bridge. Calibrated to the lottery profile, the green
line, it extends the first column across the rest of the Jacobian.

---

## 8. Structural model: HANK consumers with sticky expectations

### 8.1 · The household problem

The model is a standard one-asset consumption-savings problem. Households
choose consumption and savings, earn after-tax income that depends on their
productivity and on aggregate income, earn the real rate on their savings, and
can't borrow below a limit. The only aggregate inputs are the two paths.

### 8.2 · Sticky expectations

On top of this we add sticky expectations, following Carroll, Crawley, Slacalek
and White. Each quarter, a fraction one minus theta of households update their
beliefs about the path of income, and separately about the path of interest
rates. Theta equal to zero is full information; theta equal to one means
households never update. We don't take this literally. A theta-R near one is
observationally equivalent to other frictions that make households unresponsive
to news about rates.

### 8.3 · Calibration

The calibration is standard: the Kaplan, Moll and Violante earnings process,
progressive taxes and log utility, with two levels of patience chosen to match
the lottery profile and a wealth-to-income ratio of six point six.

---

## 9. How theta-R shapes the response to a rise in rates

### 9.1 · Full information

Here's what theta-R does. The real rate rises one percentage point and decays
with a half-life of three quarters, and on impact households also take a
capital loss on their assets. With full information, consumption falls by about
half a percent on impact, and then recovers: large and front-loaded.

### 9.2 · Theta-R of zero point seven

When households update slowly, at theta-R of zero point seven, the response is
smaller and hump-shaped.

### 9.3 · Theta-R of one

And at one, no household updates its beliefs about rates, and consumption
doesn't respond at all.

---

## 10. Data and shocks

### 10.1 · Consumption and income

The macro data are quarterly, from 1970 to 2024. Consumption is real personal
consumption expenditures. Income is the part of disposable income that doesn't
come from investments, net of the taxes that fall on it.

### 10.2 · The interest rate

The interest rate has two pieces. In the quarter a shock hits, household wealth
revalues, so there we use the realized real return on the household portfolio
of stocks and bonds. After that, with no arbitrage, every asset earns the same
expected return, so we use the real federal funds rate.

### 10.3 · Ten shocks

We didn't pick and choose shocks. We took every shock with local projections in
Valerie Ramey's Handbook chapter: two monetary, five fiscal and three technology
shocks, identified with narrative, high-frequency and VAR methods.

---

## 11. Estimation: local projections, then a quasi-likelihood

### 11.1 · Local projections

Estimation has two steps. First, for each shock and each horizon out to four
years, local projections measure how consumption, income and the real rate
respond.

### 11.2 · Quasi-likelihood

Second, for any theta, we take measured consumption, subtract the part the
model attributes to income and the part it attributes to rates, and ask whether
what's left looks like sampling noise. The covariance accounts for sampling
error in the income and rate responses, as well as in consumption. We can do
this one shock at a time, or jointly across all ten.

---

## 12. Example: Romer and Romer (2004) monetary shock

### 12.1 · Inputs and measured consumption

Here's Romer and Romer with the actual estimates. After a tightening, the real
rate rises, and income and consumption fall gradually.

### 12.2 · Full information

With full information, the model predicts that spending falls sharply on
impact, far below what we measure: households react straight away to the higher
path of rates and to the expected fall in income. In the data there's no drop
on impact, just a gradual decline that tracks income.

### 12.3 · Sticky income expectations

Making income expectations sticky barely helps.

### 12.4 · Sticky rate expectations

Making rate expectations sticky closes most of the gap.

### 12.5 · Both

With both, theta-Y around zero point nine and theta-R equal to one, the model
tracks the measured response. Rate stickiness does almost all the work.

### 12.6 · All ten shocks

Here are all ten shocks, each estimated on its own. The dotted line is full
information, and the green line is the fit. Full information is clearly
rejected for some shocks, like Gertler and Karadi; for others the responses are
too noisy to reject it. But the fit stays inside the band for every shock.

---

## 13. Results: theta-R is about one for every shock, and jointly

### 13.1 · Rate stickiness

Now the estimates. For rate stickiness, the mode is at or very close to one for
every shock, and one lies inside the ninety percent interval for all ten.
Monetary, fiscal and technology shocks, identified in completely different
ways, give the same answer. Pooling all ten, theta-R is one, with an interval
from zero point nine eight to one. Nor does this depend on any small group of
shocks: if we drop any one, two or three of them, the mode never falls below
zero point nine eight.

### 13.2 · Income stickiness

Income stickiness is less precisely estimated shock by shock. Jointly it is
about zero point seven, so roughly thirty percent of households update their
income expectations each quarter. The stickiness is specific to interest rates.

---

## 14. Non-parametric approach: let the data draw both Jacobians

### 14.1 · The setup

Now the second approach, which drops the sticky-expectations structure from
both Jacobians. We estimate the income and interest-rate Jacobians together,
and ask which pair explains the consumption responses to all ten shocks.

### 14.2 · The rate Jacobian

The only restriction is smoothness within two regions, the response to rate
changes that have already happened, and the response to rate changes still to
come, with a break allowed on the diagonal between them. That leaves sixty-six
coefficients for the rate Jacobian. The prior is centered on full information,
which predicts a large direct response.

### 14.3 · The income Jacobian

The income Jacobian gets the same, plus its own diagonal, where spending jumps
when income arrives: seventy-eight coefficients. So instead of two parameters,
we estimate more than a hundred and forty. With so many free coefficients, we
need many shocks to estimate the rate Jacobian precisely, and our ten shocks
move income and rates along different paths.

---

## 15. The B-spline basis fits every model we have tried

### 15.1 · Five models

What does that restriction cost us? Here's column eight of the rate Jacobian,
the response to a rate rise in quarter eight, in five models: full information,
sticky expectations, finite planning horizons, myopia, and a representative
agent. They respond to interest rates very differently, but all are smooth
before the rate change and smooth after it.

### 15.2 · The basis

The B-spline basis, the dots, fits every one of them closely. Across each
model's whole Jacobian, it captures more than ninety-nine point nine percent of
the variation. That shape is all we impose.

---

## 16. Non-parametric result: the data pull the rate Jacobian to zero

### 16.1 · The rate shock

To see what the estimated Jacobian implies, we feed it a one percentage point
rise in the real rate that decays with a four-quarter half-life.

### 16.2 · The prior

Under full information, consumption falls by about zero point seven percent on
impact. The prior band is deliberately wide.

### 16.3 · The posterior

Even with so little imposed on its shape, the data pull the rate Jacobian to
zero. After impact, the posterior mean is about zero at every horizon, and the
band includes zero throughout. Over the first year, the response averages minus
zero point zero two percent, against minus zero point four seven under full
information.

### 16.4 · The remaining bullets

The band excludes the full-information path in each of the first three
quarters. The small dip on impact comes from the prior: with a prior centered on
zero, it disappears. And this result doesn't need the microdata. Centering the
prior on the income Jacobian of a representative agent, which uses no
microdata, leaves it essentially unchanged.

---

## 17. Conclusions and implications

### 17.1 · No direct response

To sum up. Across ten shocks and two methods, consumption does not respond
directly to interest rates, and the data rule out the response of a
full-information HANK model.

### 17.2 · HANK

For HANK models, heterogeneity and borrowing constraints aren't enough. Even a
model calibrated to the best micro evidence overstates the direct channel, so it
needs an extra friction: extreme stickiness, myopia, or something equivalent.

### 17.3 · Forward guidance

If households don't react to future interest rates, the forward guidance puzzle
largely goes away.

### 17.4 · Transmission

And interest rates reach household spending through investment, jobs and
income, so the firm side of our models carries the weight.

### 17.5 · Keynes, again

Which brings us back to Keynes: the short-period influence of the rate of
interest on individual spending out of a given income is secondary and
relatively unimportant. Ten shocks later, the data agree. Thank you.

---

## Lexicon

How the voice should say names and terms it is likely to get wrong. The
respellings are a first guess: check them, especially the ones marked (?).
The TTS step will turn these into the service's pronunciation format.

| Written | Say it like |
|---|---|
| Euler | OY-ler |
| HANK | hank |
| RANK | rank |
| Keynes | KAYNZ |
| Keynesian | KAYN-zee-un |
| Crawley | CRAW-lee |
| Gamber | GAM-ber |
| Auclert | oh-KLAIR |
| Rognlie | ROG-lee (?) |
| Straub | STROWB (?) |
| Slacalek | SLAH-ka-lek (?) |
| Fagereng | FAH-geh-reng |
| Natvik | NAHT-veek |
| Violante | vee-oh-LAHN-tay |
| Ramey | RAY-mee |
| Gertler | GERT-ler |
| Karadi | kah-RAH-dee |
| VAR | V-A-R (spelled out) |
| B-spline | bee-spline |
| theta-R, theta-Y | THAY-tuh R, THAY-tuh Y |
