---
title: ML Exploration - Beginnings, MLP
description: The start of my ML exploration journey, starting with multilayer perceptrons.
date: 2026-12-31
published: false
math: true
---

Hello again.

Something I realize I haven’t done before: I’ve never actually built a machine
learning model by hand. I’ve only ever used libraries like PyTorch and platforms
like Hugging Face to play around with models at a higher level of abstraction,
but I haven’t actually tried my hand at the maths behind it. Even easier when
you’ve got something like Claude to magically grant your wishes like some sycophantic
genie in a bottle, with the added *bonus* of polluting the groundwater in a desolate,
Texas town.

*(on the subject of generative models, I’ve been thinking of making the switch to
local inference, might document that here later)*

So, I’ve decided that, as a side thing, I’ll build and learn about how these
things work. I might sorta understand it from an applied level, but I should always
try to understand the tools I work with and how they work, not just how I can use them.

This, by all means, is not meant to be a tutorial. I am simply documenting my
journey as I come to understand these beasts in better detail.

To begin this exploration, I’m gonna build an MNIST multilayer perceptron classifier
from scratch. I begin with the fundamentals...

## What even is a neuron?

From what I understand, the artificial neuron is a higher-level abstraction of
the standalone perceptron model. The perceptron can be visualized like this:

![Visual model of a perceptron. Weights x sub 0 through x sub n are multiplied by corresponding weights, then summed. Sum is fed into an activation function, resulting in the output.](/media/posts/ml-explore-mlp/fig1.png "Beautiful artist's recreation of the architecture of a perceptron, don't you think?")

It’s a weighted sum of all of its inputs which is then fed into an activation
function to yield the final output.

We could think of this neuron like a biological neuron, though it’s more to inform
the shape of the model rather than to define all of the behaviour (since even a
singular neuron is surprisingly way more complicated than we take for granted):

- The inputs are like the signals a neuron is receiving via its dendrites,
- Weights and biases are like synaptic efficiency and the threshold potential of
  a neuron,
- And the summation is like the spatial summation of potentials at the soma.

Beyond that though, the comparison starts to break down and the math tells a
better story. The intermediate weighted sum of {% raw %} $n$ {% endraw %} inputs
can then be represented as:

{% raw %}
$$
z = \sum_{i=0}^{n} w_i \cdot x_i + b
$$
{% endraw %}

Where {% raw %}$z${% endraw %} is our sum, {% raw %}$x_i${% endraw %} is one of the
many inputs, {% raw %}$w_i${% endraw %} is the corresponding weight, and
{% raw %}$b${% endraw %} is the bias (which is just, from what I understand, a
variable y-intercept).

For a perceptron though, the output is strictly binary, dictated by a Heaviside
step function:

{% raw %}
$$
f(z) = \begin{cases}
    1 &\text{if } z \geq 0 \\
    0 &\text{if } z < 0
\end{cases}
$$
{% endraw %}

Of course, the perceptron is quite limited.

1. There’s only a single layer, hell a single neuron at that, so the expressiveness
   of the model is lacking.
2. Because of its strictly binary output, it can only solve problems that are linearly
   separable (i.e. solve problems that can be divided by a straight line/plane).

Not exactly that *useful* when we're trying to classify a set of hand-written
digits between 0 to 9 (though I *guess* we could just check if a digit is 1 or
not 1?), so we swap out the activation function for something non-linear. A common
one used is the *rectified linear unit* (ReLU), which is defined by the function:

{% raw %}
$$
f(x) = \begin{cases}
    x &\text{if } x > 0 \\
    0 &\text{if } x \leq 0
\end{cases}
$$
