import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Machine Learning Units 9–10: neural networks; responsible machine learning.
 * Every code block and numeric answer is executed by
 * docs/verification/machine_learning_check.py.
 */
export const mlE: NoteSpec[] = [
  /* ---------------- Unit 9: Neural Networks ---------------- */
  {
    id: 'ml-u9-9-1',
    title: 'The Perceptron',
    core: r`The **perceptron** (Rosenblatt, 1958) is the simplest neural network: one artificial neuron that outputs $\operatorname{sign}(w^\top x+b)$. Its learning rule is error-driven: go through the examples, and whenever one with label $y\in\{-1,+1\}$ is misclassified, nudge the weights towards it:

$$w\leftarrow w+\eta\,y\,x,\qquad b\leftarrow b+\eta\,y.$$

${py`
import numpy as np
def perceptron(X, y, epochs=100):
    w, b = np.zeros(X.shape[1]), 0.0
    for epoch in range(epochs):
        mistakes = 0
        for xi, yi in zip(X, y):
            if yi * (w @ xi + b) <= 0:
                w, b = w + yi * xi, b + yi
                mistakes += 1
        if mistakes == 0:
            return w, b, epoch + 1
    return w, b, None

X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
w, b, ep = perceptron(X, np.array([-1, -1, -1, 1]))          # AND
print(w.tolist(), b, ep)
w, b, ep = perceptron(X, np.array([-1, 1, 1, -1]))           # XOR
print(ep)
# Output:
# [3.0, 2.0] -4.0 9
# None
`}

**Convergence theorem.** If the data are linearly separable with margin γ and all inputs lie within radius R, the perceptron makes at most $(R/\gamma)^2$ mistakes, whatever the order of the examples (Novikoff, 1962). If the data are **not** separable, it never settles: XOR above never reaches an epoch without mistakes.

**XOR and the first winter.** Minsky and Papert (1969) showed that a single-layer perceptron cannot compute XOR or any other function that is not linearly separable. The fix, hidden layers trained together, needed a way to assign credit to hidden units: backpropagation (topic 9.3), popularised in 1986.

**Relation to other models.** The perceptron is a linear classifier, like logistic regression and the linear SVM. It minimises a loss $\max(0,-y\,s)$ with stochastic gradient steps; logistic regression smooths that loss, and the SVM adds a margin. Averaging the weight vectors over all steps (the averaged perceptron) gives a much more stable classifier.`,
    terms: [
      ['Perceptron', 'A single linear threshold unit trained by an error-driven update rule.'],
      ['Linearly separable', 'Two classes that some hyperplane separates exactly.'],
      ['Perceptron learning rule', 'On a mistake, add η·y·x to the weights.'],
      ['Margin γ', 'The smallest distance from a point to the separating hyperplane.'],
      ['XOR problem', 'The exclusive-or function, which no single linear threshold unit can compute.'],
      ['Averaged perceptron', 'A perceptron whose final weights are the average over all updates.'],
    ],
    math: [
      [r`w\leftarrow w+\eta\,y_ix_i\quad\text{if }y_i(w^\top x_i+b)\le0`, 'The perceptron update.'],
      [r`\#\text{mistakes}\le\Big(\frac R\gamma\Big)^2`, 'Novikoff’s bound for separable data.'],
    ],
    example: {
      title: 'One update by hand',
      q: 'w = (0, 0), b = 0. The example x = (2, 1) with y = +1 arrives. Is it misclassified, and what are the new weights (η = 1)?',
      a: r`The score is 0, and $y\cdot0\le0$ counts as a mistake. New weights: w = (2, 1), b = 1. Its score is now 2·2 + 1·1 + 1 = 6 > 0: correct.`,
    },
    pitfall: ['A perceptron that stops making mistakes has found the best boundary.', 'It stops at the first separating hyperplane it reaches, which can sit very close to some points. SVMs choose the maximum-margin separator, which generalises better.'],
    extension: ['From perceptrons to neurons', 'Rosenblatt built the Mark I Perceptron in hardware, with photocells as inputs and motor-driven potentiometers as weights. Real neurons are far more complex, but the analogy of weighted inputs and a threshold still shapes neural-network vocabulary.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
w, b = np.zeros(2), 0.0
for x, y in [((1.0, 1.0), 1), ((-1.0, 0.5), -1), ((1.0, 1.0), 1)]:
    x = np.array(x)
    if y * (w @ x + b) <= 0:
        w, b = w + y * x, b + y
print(w.sum() + b)
`}`, hint: 'Track each update.', num: 2.5, tol: 0, why: 'Update 1: w = (1, 1), b = 1. Second example: score −1 + 0.5 + 1 = 0.5, label −1: mistake, w = (2, 0.5), b = 0. Third: score 2.5 > 0, correct. Sum 2 + 0.5 + 0 = 2.5.' },
      { p: 'Separable data lie within radius R = 3 of the origin with margin γ = 0.5. What is the most mistakes the perceptron can make?', hint: '(R/γ)².', num: 36, tol: 0, why: '(3/0.5)² = 36.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.linear_model import Perceptron
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
print(Perceptron(max_iter=1000, tol=None, random_state=0).fit(X, [0, 1, 1, 1]).score(X, [0, 1, 1, 1]))
`}`, 1.0, 0, 'OR is linearly separable, so the perceptron classifies all four inputs correctly.', 'Separable functions'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.linear_model import Perceptron
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
print(int(Perceptron(max_iter=1000, tol=None, random_state=0).fit(X, [0, 1, 1, 0]).score(X, [0, 1, 1, 0]) < 1))
`}`, 1, 0, 'XOR is not linearly separable: no linear unit gets all four right, so the test prints 1.', 'XOR'),
      nq('application', 'Data lie within radius R = 10, and the separating margin is γ = 0.1. What is Novikoff’s bound on the number of mistakes?', 10000, 0, '(10/0.1)² = 10,000: small margins mean slow learning.', 'Mistake bound'),
      mc('concept', 'Why can a single perceptron not learn XOR?', [
        ['XOR’s classes cannot be separated by a single line', 'Correct.'],
        ['It needs more training epochs', 'No number of epochs helps.'],
        ['The learning rate is wrong', 'Not the issue.'],
        ['XOR has too few examples', 'Four examples suffice for the problem.'],
      ], 'Linear separability.', 'XOR'),
      mc('transfer', 'A perceptron trained on noisy, overlapping data keeps changing its weights every epoch. What would make it usable?', [
        ['Average the weights over all updates (or use a margin-based or logistic loss)', 'Correct.'],
        ['Train for more epochs until it stops', 'It never stops on non-separable data.'],
        ['Use a larger learning rate', 'It still cycles.'],
        ['Remove all mistakes from the data', 'Not possible in general.'],
      ], 'Averaging stabilises.', 'Non-separable data'),
      mc('interpretation', 'Minsky and Papert’s XOR result is often blamed for a decline in neural-network research. What did it actually show?', [
        ['That single-layer perceptrons are limited; it said little against multilayer networks, which lacked a training method', 'Correct.'],
        ['That neural networks can never compute XOR', 'Two-layer networks compute it easily.'],
        ['That perceptrons always converge', 'Only on separable data.'],
        ['That backpropagation fails', 'Backpropagation was popularised later.'],
      ], 'Limits of one layer.', 'History', 3),
    ],
  },
  {
    id: 'ml-u9-9-2',
    title: 'Multilayer Networks',
    core: r`A **multilayer perceptron** (MLP) stacks layers of units. Each layer computes an affine map followed by a nonlinear **activation**:

$$h^{(1)}=g(W^{(1)}x+b^{(1)}),\quad h^{(2)}=g(W^{(2)}h^{(1)}+b^{(2)}),\quad\dots,\quad \hat y=\text{output}(W^{(L)}h^{(L-1)}+b^{(L)}).$$

**Why nonlinearity?** Without it, a stack of linear layers is just one linear map: depth adds nothing. With it, hidden units become learned features, and the output layer is a linear model on top of them.

**XOR with two hidden units.** Hidden unit 1 computes OR, unit 2 computes AND; the output fires for “OR and not AND”.

${py`
import numpy as np
step = lambda z: (z > 0).astype(int)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
W1 = np.array([[1, 1], [1, 1]]); b1 = np.array([-0.5, -1.5])     # OR, AND
w2 = np.array([1, -2]); b2 = -0.5
h = step(X @ W1.T + b1)
print(h.tolist(), step(h @ w2 + b2).tolist())
# Output:
# [[0, 0], [1, 0], [1, 0], [1, 1]] [0, 1, 1, 0]
`}

**Activations.**
- **Sigmoid** $1/(1+e^{-z})$ and **tanh**: smooth, but their gradients vanish for large |z|.
- **ReLU** $\max(0,z)$: cheap, does not saturate for positive z, the default in hidden layers (Glorot, Bordes and Bengio, 2011).
- **Output layer:** identity for regression, sigmoid for binary, softmax for several classes.

**Universal approximation.** One hidden layer with enough units can approximate any continuous function on a bounded region as closely as desired (Cybenko, 1989; Hornik, Stinchcombe and White, 1989). The theorem says nothing about how many units are needed or whether training finds them. In practice, depth often represents functions with far fewer units than width.

${py`
import numpy as np
from sklearn.datasets import make_moons
from sklearn.model_selection import cross_val_score
from sklearn.neural_network import MLPClassifier
from sklearn.linear_model import LogisticRegression
X, y = make_moons(400, noise=0.2, random_state=0)
print(round(cross_val_score(LogisticRegression(), X, y, cv=5).mean(), 2))
mlp = MLPClassifier(hidden_layer_sizes=(16, 16), max_iter=3000, random_state=0)
print(round(cross_val_score(mlp, X, y, cv=5).mean(), 2))
# Output:
# 0.88
# 0.95
`}

**Counting parameters.** A layer from $m$ to $n$ units has $mn$ weights and $n$ biases. Networks have many parameters, so they need regularisation, data, or both (topic 9.4).`,
    terms: [
      ['Multilayer perceptron', 'A feed-forward network of fully connected layers with nonlinear activations.'],
      ['Hidden layer', 'A layer between input and output whose units compute learned features.'],
      ['Activation function', 'The nonlinearity applied to each unit’s weighted input.'],
      ['ReLU', 'The rectified linear unit, max(0, z).'],
      ['Universal approximation', 'One hidden layer can approximate any continuous function on a compact set, given enough units.'],
      ['Forward pass', 'Computing a network’s output from its input, layer by layer.'],
    ],
    math: [
      [r`h^{(\ell)}=g\big(W^{(\ell)}h^{(\ell-1)}+b^{(\ell)}\big)`, 'One layer of a feed-forward network.'],
      [r`\text{params}=\sum_\ell(n_{\ell-1}n_\ell+n_\ell)`, 'Number of weights and biases in fully connected layers.'],
    ],
    example: {
      title: 'Collapsing linear layers',
      q: 'A “deep” network has three layers with no activation: y = W₃W₂W₁x. Why is it no more powerful than a single layer?',
      a: r`The product $W=W_3W_2W_1$ is a single matrix, so y = Wx: a linear model. (Training it can still behave differently, but the set of functions it can represent is the same as one layer’s, or smaller if a middle layer is narrow.)`,
    },
    pitfall: ['The universal approximation theorem means a network will learn any function.', 'It guarantees that a suitable network exists, not that gradient descent finds it, nor that it generalises from finite data.'],
    extension: ['Depth versus width', 'Some functions computed by deep networks with polynomially many units need exponentially many units in a shallow network (Telgarsky, 2016). Depth lets networks reuse features hierarchically: edges, then textures, then parts, then objects.'],
    checks: [
      { p: 'A network has 10 inputs, one hidden layer of 32 units and 3 outputs. How many parameters (weights and biases) does it have?', hint: '10·32 + 32 + 32·3 + 3.', num: 451, tol: 0, why: '320 + 32 + 96 + 3 = 451.' },
      { p: `What does this print?

${py`
import numpy as np
relu = lambda z: np.maximum(0, z)
W1 = np.array([[1.0, -1.0], [2.0, 1.0]]); b1 = np.array([0.0, -1.0])
w2 = np.array([1.0, 0.5])
x = np.array([1.0, 2.0])
print(w2 @ relu(W1 @ x + b1))
`}`, hint: 'Hidden pre-activations are −1 and 3.', num: 1.5, tol: 0, why: 'ReLU gives (0, 3); output 0 + 1.5 = 1.5.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from sklearn.neural_network import MLPClassifier
import numpy as np
X = np.zeros((5, 20)); y = [0, 1, 2, 0, 1]
m = MLPClassifier(hidden_layer_sizes=(50, 50), max_iter=1).fit(X, y)
print(sum(w.size for w in m.coefs_) + sum(b.size for b in m.intercepts_))
`}`, 3753, 0, '20·50 + 50 + 50·50 + 50 + 50·3 + 3 = 3,753 parameters.', 'Counting parameters'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
W1, W2 = rng.normal(size=(5, 3)), rng.normal(size=(2, 5))
x = rng.normal(size=3)
print(int(np.allclose(W2 @ (W1 @ x), (W2 @ W1) @ x)))
`}`, 1, 0, 'Without activations two layers equal one matrix, W₂W₁ (1 means equal).', 'Linear collapse'),
      nq('application', `What does this print?

${py`
import numpy as np
z = np.array([-10.0, 0.0, 10.0])
s = 1 / (1 + np.exp(-z))
print(round((s * (1 - s)).max() / (s * (1 - s)).min()))
`}`, 5507, 0, 'The sigmoid’s slope is 0.25 at 0 but about 4.5 × 10⁻⁵ at ±10: over 5,000 times smaller. Saturated units barely learn.', 'Saturation'),
      mc('concept', 'Why do hidden layers need nonlinear activation functions?', [
        ['Without them the whole network collapses to a single linear map', 'Correct.'],
        ['To make training faster', 'Nonlinearity usually makes training harder.'],
        ['To keep outputs between 0 and 1', 'That is only the output layer’s job, if at all.'],
        ['To reduce the number of parameters', 'They add no parameters.'],
      ], 'Nonlinearity creates new features.', 'Activations'),
      mc('transfer', 'You build a network for house-price regression. What should the output layer be?', [
        ['One unit with the identity (no activation)', 'Correct.'],
        ['A softmax over prices', 'Prices are not classes.'],
        ['A sigmoid', 'That limits outputs to (0, 1).'],
        ['A ReLU with many units', 'One output is needed; ReLU would also block negative values after centring.'],
      ], 'Match the output to the target.', 'Output layers'),
      mc('interpretation', 'A two-hidden-layer MLP and logistic regression both score 0.84 on a tabular task. What is a sensible reading?', [
        ['The relation is roughly linear in these features, so the simpler model is preferable', 'Correct.'],
        ['The MLP is broken', 'Not necessarily.'],
        ['MLPs never beat linear models', 'They do on nonlinear problems, as on the moons.'],
        ['More layers will certainly help', 'Not implied.'],
      ], 'Prefer the simpler model at equal performance.', 'Model choice', 3),
    ],
  },
  {
    id: 'ml-u9-9-3',
    title: 'Backpropagation',
    core: r`Training a network by gradient descent needs the gradient of the loss with respect to every weight. **Backpropagation** (Rumelhart, Hinton and Williams, 1986) computes all of them in one backward pass, using the chain rule and reusing intermediate results. It costs about as much as two forward passes, whatever the number of weights.

**For one hidden layer** with $z_1=W_1x+b_1$, $h=g(z_1)$, $\hat y=W_2h+b_2$ and loss $L=\frac12(\hat y-y)^2$:

1. Output error: $\delta_2=\partial L/\partial\hat y=\hat y-y$.
2. Output weights: $\partial L/\partial W_2=\delta_2h^\top$, $\partial L/\partial b_2=\delta_2$.
3. Error at the hidden layer: $\delta_1=(W_2^\top\delta_2)\odot g'(z_1)$.
4. Hidden weights: $\partial L/\partial W_1=\delta_1x^\top$, $\partial L/\partial b_1=\delta_1$.

Each layer passes its error back through its weights and its activation’s slope.

**Always check gradients numerically** when implementing backpropagation by hand: compare each derivative with a central difference $\frac{L(w+\epsilon)-L(w-\epsilon)}{2\epsilon}$.

${py`
import numpy as np
rng = np.random.default_rng(0)
x, y = rng.normal(size=3), 0.7
W1, b1 = rng.normal(size=(4, 3)), rng.normal(size=4)
W2, b2 = rng.normal(size=(1, 4)), rng.normal(size=1)

def loss(W1, b1, W2, b2):
    h = np.tanh(W1 @ x + b1)
    return 0.5 * ((W2 @ h + b2)[0] - y) ** 2

z1 = W1 @ x + b1; h = np.tanh(z1); yhat = (W2 @ h + b2)[0]
d2 = yhat - y
gW2 = d2 * h[None, :]
d1 = (W2[0] * d2) * (1 - h ** 2)          # tanh' = 1 - tanh^2
gW1 = np.outer(d1, x)

eps, num = 1e-6, np.zeros_like(W1)
for i in range(4):
    for j in range(3):
        E = np.zeros_like(W1); E[i, j] = eps
        num[i, j] = (loss(W1 + E, b1, W2, b2) - loss(W1 - E, b1, W2, b2)) / (2 * eps)
print(np.abs(num - gW1).max() < 1e-8, gW2.shape, gW1.shape)
# Output:
# True (1, 4) (4, 3)
`}

**Training a whole network.** Repeat: forward pass on a mini-batch, backward pass, update every weight by gradient descent.

${py`
import numpy as np
rng = np.random.default_rng(1)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([0, 1, 1, 0], dtype=float)
W1, b1 = rng.normal(0, 1, (4, 2)), np.zeros(4)
w2, b2 = rng.normal(0, 1, 4), 0.0
sig = lambda z: 1 / (1 + np.exp(-z))
for step in range(5000):
    H = np.tanh(X @ W1.T + b1)
    p = sig(H @ w2 + b2)
    d2 = (p - y) / 4                          # cross-entropy with sigmoid output
    gw2, gb2 = H.T @ d2, d2.sum()
    d1 = np.outer(d2, w2) * (1 - H ** 2)
    gW1, gb1 = d1.T @ X, d1.sum(0)
    W1 -= 1.0 * gW1; b1 -= 1.0 * gb1; w2 -= 1.0 * gw2; b2 -= 1.0 * gb2
print(np.round(p, 2).tolist())
# Output:
# [0.0, 1.0, 1.0, 0.0]
`}

The network learns XOR, which the perceptron could not.

**Automatic differentiation.** Libraries such as PyTorch and JAX record the forward computation and run backpropagation automatically (reverse-mode automatic differentiation). Writing it by hand once is how you learn what they do.`,
    terms: [
      ['Backpropagation', 'Computing all gradients of a network’s loss by applying the chain rule backwards through the layers.'],
      ['Chain rule', 'The derivative of a composition is the product of the derivatives of its parts.'],
      ['Error signal δ', 'The gradient of the loss with respect to a layer’s pre-activations.'],
      ['Gradient check', 'Comparing analytic gradients with finite-difference estimates.'],
      ['Automatic differentiation', 'Software that computes exact derivatives of programs by the chain rule.'],
      ['Computational graph', 'The network of operations from inputs to loss along which gradients flow.'],
    ],
    math: [
      [r`\delta^{(\ell)}=\big(W^{(\ell+1)\top}\delta^{(\ell+1)}\big)\odot g'\big(z^{(\ell)}\big)`, 'Backward recursion of error signals.'],
      [r`\frac{\partial L}{\partial W^{(\ell)}}=\delta^{(\ell)}h^{(\ell-1)\top}`, 'Weight gradient: error times the layer’s input.'],
    ],
    example: {
      title: 'A gradient by hand',
      q: 'A single unit computes ŷ = w·x with x = 2, w = 0.5, target y = 3, loss ½(ŷ − y)². What is ∂L/∂w?',
      a: r`ŷ = 1, so δ = ŷ − y = −2, and ∂L/∂w = δ·x = −4. Gradient descent increases w, which raises ŷ towards 3.`,
    },
    pitfall: ['If the loss goes down, the gradients must be right.', 'A buggy gradient that still points roughly downhill can make the loss fall slowly while training something subtly wrong. A numerical gradient check on a small network catches it.'],
    extension: ['Vanishing and exploding gradients', 'In deep networks each layer multiplies the error by its weights and activation slopes. Products of many factors below 1 vanish, above 1 explode (Hochreiter, 1991; Bengio et al., 1994). ReLU, careful initialisation, normalisation layers and residual connections are the main remedies.'],
    checks: [
      { p: 'ŷ = w·x with x = 3, w = 1, target y = 5, loss ½(ŷ − y)². What is ∂L/∂w?', hint: 'δ = ŷ − y; multiply by x.', num: -6, tol: 0, why: 'δ = 3 − 5 = −2; gradient −2 × 3 = −6.' },
      { p: `What does this print?

${py`
f = lambda w: (w ** 3 - 2 * w) ** 2
w, eps = 1.5, 1e-5
num = (f(w + eps) - f(w - eps)) / (2 * eps)
exact = 2 * (w ** 3 - 2 * w) * (3 * w ** 2 - 2)
print(round(exact, 4), abs(num - exact) < 1e-6)
print(round(exact, 4))
`}`, hint: 'Chain rule: 2(w³ − 2w)(3w² − 2).', num: 3.5625, tol: 0.0001, why: '2 × 0.375 × 4.75 = 3.5625, and the finite difference agrees.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
x, y = 1.0, 0.0
w1, w2 = 2.0, 3.0
h = np.tanh(w1 * x)
yhat = w2 * h
d2 = yhat - y
d1 = w2 * d2 * (1 - h ** 2)
print(round(d1 * x, 4))
`}`, 0.613, 0.0001, 'h = tanh 2 ≈ 0.964, ŷ ≈ 2.892; δ₁ = 3 × 2.892 × (1 − 0.929) ≈ 0.613.', 'Backward pass'),
      nq('application', `What does this print?

${py`
print(round(0.25 ** 10, 9))
`}`, 9.54e-07, 0, 'Through ten sigmoid layers, each slope at most 0.25 (with unit weights), the gradient shrinks by at least 0.25¹⁰ ≈ 10⁻⁶: vanishing gradients.', 'Vanishing gradients'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.neural_network import MLPClassifier
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])
y = [0, 1, 1, 0]
m = MLPClassifier(hidden_layer_sizes=(8,), activation='tanh', solver='lbfgs', max_iter=2000, random_state=0).fit(X, y)
print(m.score(X, y))
`}`, 1.0, 0, 'A small trained MLP fits XOR exactly: accuracy 1.0.', 'Learning XOR'),
      mc('concept', 'Why is backpropagation efficient?', [
        ['It reuses the error signals of later layers, so all gradients cost about one extra pass', 'Correct.'],
        ['It approximates gradients by sampling', 'It computes them exactly.'],
        ['It computes one weight’s gradient at a time', 'That would be the slow, finite-difference way.'],
        ['It avoids the chain rule', 'It is the chain rule.'],
      ], 'Shared intermediate results.', 'Efficiency'),
      mc('transfer', 'You hand-code a new layer type and training diverges strangely. First debugging step?', [
        ['Run a numerical gradient check on a tiny network with that layer', 'Correct.'],
        ['Train for longer', 'Hides the bug.'],
        ['Add more layers', 'Makes it worse.'],
        ['Change the dataset', 'The bug is in the code.'],
      ], 'Check gradients numerically.', 'Gradient checking'),
      mc('interpretation', 'In a 20-layer sigmoid network, the first layers’ weights barely change during training while the last layers’ change a lot. What is happening?', [
        ['Vanishing gradients: the error signal shrinks as it passes back through many saturating layers', 'Correct.'],
        ['The first layers have already converged', 'They have barely moved.'],
        ['The learning rate is too large', 'That would cause instability, not stagnation in early layers.'],
        ['The data are too simple', 'Unrelated.'],
      ], 'Vanishing gradients.', 'Deep networks', 3),
    ],
  },
  {
    id: 'ml-u9-9-4',
    title: 'Training Dynamics',
    core: r`Most of the craft of training neural networks is reading **learning curves**: training and validation loss against the number of epochs.

| Symptom | Likely cause | Remedy |
|---|---|---|
| Loss explodes or becomes NaN | Learning rate too high | Lower it |
| Loss falls very slowly | Learning rate too low, bad scaling, saturation | Raise it; standardise inputs; use ReLU |
| Training loss low, validation loss rising | Overfitting | Early stopping, weight decay, dropout, more data |
| Both losses high and flat | Underfitting, or a bug | Bigger model; check the data pipeline and gradients |

**Initialisation.** Weights must start random (identical weights stay identical: symmetry is never broken) and at the right scale. Glorot initialisation, variance $2/(n_\text{in}+n_\text{out})$, keeps signals stable through tanh layers (Glorot and Bengio, 2010); He initialisation, variance $2/n_\text{in}$, through ReLU layers (He et al., 2015).

${py`
import numpy as np
rng = np.random.default_rng(0)
x = rng.normal(size=(1000, 256))
for scale, name in ((0.01, 'too small'), (np.sqrt(2 / 256), 'He'), (0.2, 'too large')):
    h = x
    for _ in range(20):
        h = np.maximum(0, h @ rng.normal(0, scale, (256, 256)))
    print(name, f'{h.std():.1e}')
# Output:
# too small 1.0e-19
# He 8.8e-01
# too large 8.5e+06
`}

**Regularisation for networks.**
- **Weight decay:** an L2 penalty on weights, as in ridge (\`alpha\` in scikit-learn’s MLP).
- **Early stopping:** keep the weights from the epoch with the best validation loss.
- **Dropout:** randomly zero a fraction of units during training, so the network cannot rely on any one of them (Srivastava et al., 2014).
- **Data augmentation:** for images, flips, crops and colour jitter create new valid examples.

${py`
from sklearn.datasets import make_moons
from sklearn.neural_network import MLPClassifier
X, y = make_moons(600, noise=0.35, random_state=0)
X_tr, y_tr, X_va, y_va = X[:100], y[:100], X[100:], y[100:]     # only 100 training points
for alpha in (1e-5, 1.0):
    m = MLPClassifier((200, 200), alpha=alpha, max_iter=5000, random_state=0).fit(X_tr, y_tr)
    print(alpha, round(m.score(X_tr, y_tr), 3), round(m.score(X_va, y_va), 3))
# Output:
# 1e-05 0.97 0.862
# 1.0 0.85 0.88
`}

With almost no weight decay, a large network fits the 100 noisy training points closely (97%) but does worse on new points; a stronger penalty gives up some training fit and generalises better.

**Batch size and learning rate** interact: larger batches give less noisy gradients and usually allow larger learning rates. Learning-rate schedules (warm-up, then decay) help large networks train stably.

**Modern surprises.** Very large networks can fit random labels perfectly, yet generalise well on real labels (Zhang et al., 2017); classical complexity measures do not explain this, which is why validation data, not theory, decide in practice.`,
    terms: [
      ['Learning curve', 'Training and validation loss plotted against training time.'],
      ['Weight initialisation', 'The random starting values of a network’s weights, scaled to keep signals stable.'],
      ['Weight decay', 'An L2 penalty on network weights.'],
      ['Dropout', 'Randomly deactivating units during training as a regulariser.'],
      ['Early stopping', 'Ending training at the epoch with the best validation loss.'],
      ['Data augmentation', 'Creating extra training examples by label-preserving transformations.'],
    ],
    math: [
      [r`\operatorname{Var}(W)=\frac2{n_\text{in}+n_\text{out}}\ (\text{Glorot}),\qquad \frac2{n_\text{in}}\ (\text{He})`, 'Initialisation scales for tanh and ReLU layers.'],
      [r`J(w)=L(w)+\frac\alpha2\lVert w\rVert^2`, 'Loss with weight decay.'],
    ],
    example: {
      title: 'Reading a curve',
      q: 'Training loss falls steadily for 100 epochs. Validation loss falls until epoch 30, then rises. What do you do?',
      a: r`The network starts overfitting at about epoch 30. Use the weights from epoch 30 (early stopping); then try stronger weight decay, dropout or more data, and see whether the validation minimum gets lower.`,
    },
    pitfall: ['Initialising all weights to zero is a safe neutral start.', 'With identical weights, every unit in a layer computes the same thing and receives the same gradient, so they stay identical forever. Random initialisation breaks the symmetry.'],
    extension: ['Batch normalisation', 'Normalising each layer’s inputs over the mini-batch (Ioffe and Szegedy, 2015) made very deep networks much easier to train, by keeping activations in a good range throughout training. Layer normalisation plays the same role in transformers.'],
    checks: [
      { p: 'A ReLU layer has 512 inputs. What standard deviation does He initialisation give its weights, to three decimals?', hint: '√(2/n_in).', num: 0.0625, tol: 0.0005, why: '√(2/512) = 1/16 = 0.0625.' },
      { p: `What does this print?

${py`
import numpy as np
W = np.full((3, 2), 0.5)              # all hidden units start identical
x = np.array([1.0, -2.0])
h = np.tanh(W @ x)
print(len(set(np.round(h, 12).tolist())))
`}`, hint: 'Identical weights give identical units.', num: 1, tol: 0, why: 'All three hidden units output the same value: symmetry is never broken.' },
    ],
    qs: [
      nq('application', 'A tanh layer has 300 inputs and 100 outputs. What variance does Glorot initialisation give its weights?', 0.005, 0, '2/(300 + 100) = 0.005.', 'Glorot initialisation'),
      nq('application', `What does this print?

${py`
import numpy as np
val = [0.90, 0.71, 0.60, 0.55, 0.53, 0.54, 0.56, 0.61, 0.66]
print(int(np.argmin(val)) + 1)
`}`, 5, 0, 'Validation loss is lowest at epoch 5; early stopping keeps those weights.', 'Early stopping'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
h = rng.random(100000)
mask = rng.random(100000) > 0.5
print(round((h * mask / 0.5).mean() / h.mean(), 2))
`}`, 1.0, 0.01, 'Inverted dropout divides the surviving activations by the keep probability, so the expected activation is unchanged (ratio about 1).', 'Dropout scaling'),
      mc('concept', 'Why must network weights be initialised randomly rather than to the same value?', [
        ['Identical weights give identical units and gradients, so units never differentiate', 'Correct.'],
        ['Random numbers train faster in general', 'The point is symmetry, not speed.'],
        ['Zero weights cause division by zero', 'They do not.'],
        ['To avoid overfitting', 'Not the reason.'],
      ], 'Breaking symmetry.', 'Initialisation'),
      mc('transfer', 'A 30-layer ReLU network’s activations become zero by the last layer. What should you check first?', [
        ['The initialisation scale (use He initialisation)', 'Correct.'],
        ['The number of epochs', 'The problem is present before training.'],
        ['The test set', 'Unrelated.'],
        ['The output activation', 'The signal dies earlier.'],
      ], 'Scale signals properly.', 'Signal propagation'),
      mc('interpretation', 'Training accuracy 100%, validation accuracy 85%; with stronger weight decay, 96% and 91%. What happened?', [
        ['Weight decay reduced overfitting, trading a little training fit for better generalisation', 'Correct.'],
        ['The model got worse', 'Validation accuracy improved.'],
        ['The data changed', 'Same data.'],
        ['Weight decay caused underfitting', 'Validation improved, so not harmful underfitting.'],
      ], 'Regularisation narrows the gap.', 'Regularisation', 3),
    ],
  },
  /* ---------------- Unit 10: Responsible Machine Learning ---------------- */
  {
    id: 'ml-u10-10-1',
    title: 'Fairness',
    core: r`A model that is accurate on average can still treat groups of people differently. Fairness in machine learning asks how to **measure** such differences, and what to do about them (Barocas, Hardt and Narayanan, 2023).

**Where unfairness comes from.**
- **Historical bias:** the labels record past decisions (who was hired, arrested, given a loan) that were themselves unfair.
- **Representation:** some groups are scarce in the training data, so the model is less accurate for them (Buolamwini and Gebru, 2018, found error rates of commercial gender classifiers up to 34% for darker-skinned women versus under 1% for lighter-skinned men).
- **Measurement:** a proxy target differs between groups. A widely used health algorithm predicted health *costs* as a proxy for health *needs*; because less was spent on Black patients with the same needs, it under-referred them (Obermeyer et al., 2019).
- **Proxies:** removing a protected attribute does not remove it from the data. Postcode, name or shopping history can encode it.

**Group fairness criteria**, for a protected attribute A and prediction $\hat Y$:
- **Demographic parity:** equal positive-prediction rates across groups.
- **Equalised odds:** equal true-positive and false-positive rates (Hardt, Price and Srebro, 2016). **Equal opportunity** asks only for equal TPR.
- **Calibration within groups:** among people given score s, the same fraction are positive in every group.

${py`
import numpy as np
def rates(y, yhat):
    return [round(float(v), 2) for v in (yhat.mean(), yhat[y == 1].mean(), yhat[y == 0].mean())]
rng = np.random.default_rng(0)
n = 20000
a = rng.integers(0, 2, n)                          # group
base = np.where(a == 1, 0.5, 0.3)                  # different base rates
y = (rng.random(n) < base).astype(int)
score = np.clip(y * 0.4 + rng.normal(0.3, 0.2, n), 0, 1)
yhat = (score > 0.5).astype(int)
for g in (0, 1):
    print(g, rates(y[a == g], yhat[a == g]))   # positive rate, TPR, FPR
# Output:
# 0 [0.35, 0.83, 0.15]
# 1 [0.51, 0.84, 0.17]
`}

Here the scores are equally accurate in both groups, so true- and false-positive rates match (equalised odds holds), but positive-prediction rates differ, because the base rates differ (demographic parity fails).

**The criteria conflict.** When base rates differ between groups, a classifier that is not perfect cannot satisfy calibration and equal error rates at the same time (Kleinberg, Mullainathan and Raghavan, 2017; Chouldechova, 2017). Choosing a criterion is an ethical and legal decision about the application, not a technical default.

**What can be done.** Collect better data and targets; measure performance per group; adjust thresholds per group (post-processing) or add fairness constraints in training; and ask whether the model should be used for this decision at all.`,
    terms: [
      ['Protected attribute', 'A characteristic such as sex, ethnicity or age on which unequal treatment may be unlawful or unjust.'],
      ['Demographic parity', 'Equal rates of positive predictions across groups.'],
      ['Equalised odds', 'Equal true-positive and false-positive rates across groups.'],
      ['Calibration within groups', 'Scores mean the same probability of a positive outcome in every group.'],
      ['Proxy variable', 'A feature correlated with a protected attribute that can reintroduce it.'],
      ['Historical bias', 'Unfairness carried into a model through labels that record past unfair decisions.'],
    ],
    math: [
      [r`P(\hat Y=1\mid A=0)=P(\hat Y=1\mid A=1)`, 'Demographic parity.'],
      [r`P(\hat Y=1\mid Y=y,A=0)=P(\hat Y=1\mid Y=y,A=1),\ y\in\{0,1\}`, 'Equalised odds.'],
    ],
    example: {
      title: 'Why removing the attribute is not enough',
      q: 'A lender drops “ethnicity” from its credit model, but keeps postcode. Is the model now blind to ethnicity?',
      a: r`Not if postcode correlates with ethnicity, as it often does because of residential segregation. The model can learn ethnicity through postcode. “Fairness through unawareness” fails; the honest way is to measure outcomes by group, which needs the attribute for auditing.`,
    },
    pitfall: ['A fair model is one that does not use the protected attribute.', 'Proxies carry the information anyway, and the unfairness may lie in the labels. Fairness is judged by outcomes per group, against a criterion chosen for the application.'],
    extension: ['COMPAS', 'In 2016 ProPublica reported that a recidivism risk tool had a higher false-positive rate for Black defendants; its makers replied that it was equally calibrated across groups. Both were right: with different base rates, both criteria cannot hold at once. The debate made the impossibility results famous.'],
    checks: [
      { p: 'Group A: 300 of 1,000 applicants approved. Group B: 150 of 1,000. What is the ratio of B’s approval rate to A’s?', hint: '0.15/0.30.', num: 0.5, tol: 0, why: '0.5, far below the “four-fifths rule” threshold of 0.8 used in US employment guidance.' },
      { p: `What does this print?

${py`
import numpy as np
y    = np.array([1, 1, 1, 1, 0, 0, 0, 0])
yhat = np.array([1, 1, 1, 0, 1, 0, 0, 0])
print(yhat[y == 1].mean() - yhat[y == 0].mean())
`}`, hint: 'TPR minus FPR.', num: 0.5, tol: 0, why: 'TPR = 0.75, FPR = 0.25: difference 0.5.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
y_a, p_a = np.array([1, 1, 0, 0, 0]), np.array([1, 1, 1, 0, 0])
y_b, p_b = np.array([1, 1, 1, 1, 0]), np.array([1, 0, 1, 0, 0])
tpr = lambda y, p: p[y == 1].mean()
print(round(tpr(y_a, p_a) - tpr(y_b, p_b), 2))
`}`, 0.5, 0, 'TPR is 1.0 for group a and 0.5 for group b: an equal-opportunity gap of 0.5.', 'Equal opportunity'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(1)
n = 10000
group = rng.integers(0, 2, n)
postcode_area = np.where(rng.random(n) < 0.85, group, 1 - group)   # postcode tracks group 85% of the time
print(round((postcode_area == group).mean(), 2))
`}`, 0.85, 0.01, 'A model given only the postcode area can recover the group 85% of the time: a strong proxy.', 'Proxies'),
      nq('application', 'Two groups have base rates 0.2 and 0.5. A classifier predicts positive for exactly the true positives in each group (a perfect classifier). What is the difference in positive-prediction rates?', 0.3, 0, 'A perfect classifier reproduces the base rates: 0.5 − 0.2 = 0.3. Demographic parity would require errors.', 'Parity versus accuracy'),
      mc('concept', 'Why can calibration and equalised odds not, in general, hold together?', [
        ['When base rates differ between groups, an imperfect classifier cannot satisfy both', 'Correct.'],
        ['Calibration requires a linear model', 'It does not.'],
        ['Equalised odds requires perfect accuracy', 'It can hold for imperfect classifiers.'],
        ['They measure the same thing', 'They measure different things.'],
      ], 'Impossibility results.', 'Conflicting criteria'),
      mc('transfer', 'A hospital model predicts “future health-care spending” to decide who gets extra care. What fairness problem should you check first?', [
        ['Whether spending is a biased proxy for need, because some groups receive less care for the same need', 'Correct.'],
        ['Whether the model uses enough features', 'Secondary.'],
        ['Whether spending is normally distributed', 'Irrelevant to fairness.'],
        ['Whether the model is a neural network', 'The model type is not the issue.'],
      ], 'Check the target.', 'Measurement bias'),
      mc('interpretation', 'A face-recognition model is 99% accurate overall, but 88% for one demographic group that is 5% of the test set. What should be reported?', [
        ['Accuracy per group, with the gap, and a plan to address it', 'Correct.'],
        ['The overall 99% only', 'Hides the harm.'],
        ['Nothing, because the group is small', 'Small groups are exactly where harm hides.'],
        ['That the model is fair because the overall accuracy is high', 'Averages hide disparities.'],
      ], 'Disaggregate the evaluation.', 'Reporting', 3),
    ],
  },
  {
    id: 'ml-u10-10-2',
    title: 'Interpretability',
    core: r`Why did the model make this prediction? Interpretability matters for debugging, scientific insight, trust and legal accountability. Two routes exist (Molnar, 2022):

- **Interpretable models:** small trees, sparse linear models, additive models. Their structure is the explanation. For high-stakes decisions, Rudin (2019) argues these should be preferred when they perform as well, which on tabular data they often do.
- **Post-hoc explanations** of any model: they describe the model’s behaviour, not its internal reasoning, and can mislead.

**Permutation importance** (Breiman, 2001; Fisher, Rudin and Dominici, 2019): shuffle one feature in the **validation** data and measure how much the score drops. A big drop means the model relies on that feature.

${py`
import numpy as np
from sklearn.datasets import load_diabetes
from sklearn.ensemble import RandomForestRegressor
from sklearn.inspection import permutation_importance
from sklearn.model_selection import train_test_split
d = load_diabetes()
X_tr, X_va, y_tr, y_va = train_test_split(d.data, d.target, random_state=0)
rf = RandomForestRegressor(n_estimators=300, random_state=0).fit(X_tr, y_tr)
pi = permutation_importance(rf, X_va, y_va, n_repeats=20, random_state=0)
top = np.argsort(pi.importances_mean)[::-1][:3]
print([d.feature_names[i] for i in top])
# Output:
# ['bmi', 's5', 'bp']
`}

**Cautions.** With correlated features, shuffling one creates impossible combinations, and importance is split between the correlated pair: each may look unimportant although together they matter. Importance says the model uses a feature, not that the feature *causes* the outcome.

**Partial dependence** (Friedman, 2001) plots the average prediction as one feature is varied over its range with the others kept at their observed values. It shows the shape of an effect (linear, threshold, saturating). **Individual conditional expectation** curves show the same for each example, revealing interactions that the average hides.

${py`
import numpy as np
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.inspection import partial_dependence
rng = np.random.default_rng(0)
X = rng.uniform(-2, 2, (1000, 2))
y = X[:, 0] ** 2 + 0.5 * X[:, 1] + rng.normal(0, 0.1, 1000)
m = GradientBoostingRegressor(random_state=0).fit(X, y)
pd0 = partial_dependence(m, X, [0], grid_resolution=5)
print(np.round(pd0['grid_values'][0], 1).tolist(), np.round(pd0['average'][0] - pd0['average'][0].min(), 1).tolist())
# Output:
# [-1.8, -0.9, 0.0, 0.9, 1.8] [3.3, 0.8, 0.0, 0.7, 3.3]
`}

The partial dependence recovers the U-shaped effect of the first feature.

**Local explanations.** LIME fits a simple model around one prediction (Ribeiro, Singh and Guestrin, 2016); SHAP divides a prediction among features using Shapley values from game theory (Lundberg and Lee, 2017). Both are popular and both can be unstable or manipulated; treat them as hypotheses to check.

**Clever Hans.** Explanations often reveal that a model uses the wrong signal: a pneumonia classifier reading the hospital’s scanner tag, an image model using a watermark (Lapuschkin et al., 2019). Catching this is one of the most valuable uses of interpretability.`,
    terms: [
      ['Interpretable model', 'A model whose structure can be understood directly, such as a small tree or sparse linear model.'],
      ['Post-hoc explanation', 'A description of a trained model’s behaviour produced after training.'],
      ['Permutation importance', 'The drop in validation score when one feature’s values are shuffled.'],
      ['Partial dependence', 'The average prediction as one feature varies, others held at their observed values.'],
      ['SHAP values', 'An allocation of a prediction among features based on Shapley values.'],
      ['Clever Hans effect', 'A model succeeding by exploiting a spurious cue rather than the intended signal.'],
    ],
    math: [
      [r`I_j=s(f;X,y)-\mathbb E_\pi\big[s(f;X^{\pi_j},y)\big]`, 'Permutation importance: score drop when feature j is shuffled.'],
      [r`\text{PD}_j(v)=\frac1n\sum_{i=1}^nf\big(v,x_{i,-j}\big)`, 'Partial dependence of the prediction on feature j.'],
    ],
    example: {
      title: 'Two correlated features',
      q: 'A model uses “height in cm” and “height in inches” (perfectly correlated). Permutation importance gives each a small value. Is height unimportant?',
      a: r`No. When one copy is shuffled, the model can still read height from the other, so the score barely drops. Shuffling both together would show the real importance. Group correlated features before computing importance, or drop duplicates.`,
    },
    pitfall: ['An important feature in the model is a cause of the outcome.', 'Importance measures the model’s reliance on a feature, which may be a proxy or a symptom. Causal claims need causal methods and designs.'],
    extension: ['Right to explanation', 'The EU General Data Protection Regulation gives people subject to solely automated decisions rights to meaningful information about the logic involved. What this requires in practice is debated (Wachter, Mittelstadt and Russell, 2018), but it has pushed interpretability into law.'],
    checks: [
      { p: 'A model’s validation R² is 0.60. After shuffling feature j it falls to 0.45. What is the permutation importance of j?', hint: 'The drop.', num: 0.15, tol: 0, why: '0.60 − 0.45 = 0.15.' },
      { p: `What does this print?

${py`
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.inspection import permutation_importance
rng = np.random.default_rng(0)
X = rng.normal(size=(2000, 2))
y = 3 * X[:, 0] + rng.normal(0, 0.1, 2000)
m = LinearRegression().fit(X, y)
pi = permutation_importance(m, X, y, n_repeats=5, random_state=0)
print(round(pi.importances_mean[1], 2))
`}`, hint: 'The second feature plays no role.', num: 0.0, tol: 0.005, why: 'Shuffling an unused feature changes nothing: importance about 0.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.inspection import permutation_importance
rng = np.random.default_rng(1)
h = rng.normal(size=3000)
X = np.column_stack([h, h * 2.54 + rng.normal(0, 0.01, 3000)])     # two copies of height
y = h + rng.normal(0, 0.1, 3000)
m = LinearRegression().fit(X, y)
single = permutation_importance(m, X, y, n_repeats=5, random_state=0).importances_mean
Xb = X.copy(); perm = rng.permutation(3000); Xb[:, 0] = X[perm, 0]; Xb[:, 1] = X[perm, 1]
both = m.score(X, y) - m.score(Xb, y)
print(int(both > single.sum()))
`}`, 1, 0, 'Shuffling both copies together reveals a far larger importance than the two separate values add up to (1 means true).', 'Correlated features'),
      nq('application', `What does this print?

${py`
import numpy as np
f = lambda x1, x2: 2 * x1 + x2 ** 2
x2_obs = np.array([0.0, 1.0, 2.0])
pd = lambda v: np.mean([f(v, b) for b in x2_obs])
print(round(pd(1.0), 3))
`}`, 3.667, 0.001, 'PD at x₁ = 1 averages 2 + x₂² over observed x₂: (2 + 3 + 6)/3 ≈ 3.667.', 'Partial dependence by hand'),
      nq('application', 'Shapley values split a prediction of 0.8 (baseline 0.3) between two features. Feature 1 gets 0.35. What does feature 2 get?', 0.15, 0, 'They must add up to 0.8 − 0.3 = 0.5, so 0.5 − 0.35 = 0.15.', 'Additivity of SHAP'),
      mc('concept', 'Why compute permutation importance on validation rather than training data?', [
        ['It should measure what the model relies on to generalise, not what it memorised', 'Correct.'],
        ['Training data cannot be shuffled', 'They can.'],
        ['It is faster', 'Not the reason.'],
        ['Validation data have no labels', 'They have labels.'],
      ], 'Importance for generalisation.', 'Permutation importance'),
      mc('transfer', 'A model for skin cancer appears to rely heavily on whether a ruler is visible in the image. What does this indicate?', [
        ['A Clever Hans shortcut: rulers appear more often in images of suspicious lesions', 'Correct; fix the data and re-evaluate.'],
        ['Rulers cause cancer', 'Absurd.'],
        ['The model is well interpreted', 'It is well explained, and the explanation shows a flaw.'],
        ['Nothing important', 'This would fail in deployment.'],
      ], 'Explanations catch shortcuts.', 'Spurious cues'),
      mc('interpretation', 'Partial dependence for “age” is flat, but individual curves rise steeply for some people and fall for others. What is going on?', [
        ['An interaction: the effect of age depends on other features and averages out', 'Correct.'],
        ['Age has no effect', 'It has strong effects in both directions.'],
        ['The model is broken', 'Not implied.'],
        ['The curves were computed wrongly', 'This pattern is a known feature of averages.'],
      ], 'Averages hide interactions.', 'ICE curves', 3),
    ],
  },
  {
    id: 'ml-u10-10-3',
    title: 'Data Ethics and Privacy',
    core: r`Machine learning is built from data about people. Using it well means asking: was the data collected fairly, with **consent**; is only what is needed collected (**data minimisation**); and could the model or its outputs reveal information about individuals?

**Anonymisation is harder than it looks.** Removing names is not enough. Sweeney (2000) estimated that 87% of the US population is uniquely identified by ZIP code, birth date and sex. Narayanan and Shmatikov (2008) re-identified Netflix users by matching a few movie ratings with public reviews. Rich data are fingerprints.

${py`
import numpy as np
rng = np.random.default_rng(0)
n = 100000
zip5 = rng.integers(0, 1000, n)                     # 1,000 postcodes
birth = rng.integers(0, 365 * 60, n)                # date of birth over 60 years
sex = rng.integers(0, 2, n)
key = zip5 * 10 ** 6 + birth * 2 + sex
_, counts = np.unique(key, return_counts=True)
print(round((counts == 1).sum() / n, 2))
# Output:
# 1.0
`}

In this simulation almost everyone is unique on just three ordinary attributes.

**Models leak too.** A model can memorise training examples. **Membership inference** attacks test whether a given record was in the training set, using the fact that models are more confident on their training data (Shokri et al., 2017). Large language models have been shown to reproduce memorised personal data verbatim (Carlini et al., 2021).

**Differential privacy** (Dwork et al., 2006) gives a mathematical guarantee: the output of an analysis changes little whether or not any one person’s data are included. The **Laplace mechanism** adds noise with scale (sensitivity)/ε to a statistic; smaller ε means stronger privacy and more noise.

${py`
import numpy as np
rng = np.random.default_rng(0)
ages = rng.integers(18, 90, 1000)
true_count = int((ages > 65).sum())
for eps in (0.1, 1.0):
    noisy = true_count + rng.laplace(0, 1 / eps, 10000)     # a count has sensitivity 1
    print(eps, round(np.abs(noisy - true_count).mean(), 1))
# Output:
# 0.1 10.0
# 1.0 1.0
`}

The average error equals the noise scale 1/ε: 10 people at ε = 0.1, 1 person at ε = 1. Training with differential privacy (DP-SGD: clipped, noised gradients; Abadi et al., 2016) protects individuals at some cost in accuracy, especially for small groups.

**Governance.** Laws such as the EU’s GDPR and the AI Act, and Turkey’s KVKK, set rules on lawful bases for processing, purpose limitation, data subjects’ rights and, for high-risk AI, documentation and oversight. **Model cards** (Mitchell et al., 2019) and **datasheets** (Gebru et al., 2021) document what a model or dataset is for, how it was evaluated, and where it should not be used.`,
    terms: [
      ['Informed consent', 'Agreement to data use given with an understanding of what will be done.'],
      ['Data minimisation', 'Collecting and keeping only the data needed for a stated purpose.'],
      ['Re-identification', 'Linking supposedly anonymous records back to individuals.'],
      ['Membership inference', 'Deciding whether a particular record was in a model’s training data.'],
      ['Differential privacy', 'A guarantee that an analysis’s output distribution barely depends on any one person’s data.'],
      ['Model card', 'A short document describing a model’s intended use, evaluation and limitations.'],
    ],
    math: [
      [r`P\big(M(D)\in S\big)\le e^{\varepsilon}\,P\big(M(D')\in S\big)`, 'ε-differential privacy, for datasets D, D′ differing in one person.'],
      [r`M(D)=f(D)+\text{Laplace}\big(\Delta f/\varepsilon\big)`, 'The Laplace mechanism, with sensitivity Δf.'],
    ],
    example: {
      title: 'Is this anonymous?',
      q: 'A university releases a dataset of students’ grades with names removed, but keeping year of birth, home town, department and gender. Is it anonymous?',
      a: r`Probably not. In a small department, the combination of birth year, home town and gender may single out one student, whose grades are then exposed. Coarsen the attributes (k-anonymity), release aggregates, or use differential privacy, and check uniqueness before publishing.`,
    },
    pitfall: ['Data without names are anonymous.', 'Combinations of ordinary attributes identify most people. Anonymity is a property of the whole dataset and of what else is public, not of the absence of a name column.'],
    extension: ['The census and differential privacy', 'The US Census Bureau used differential privacy for the 2020 census after showing that published tables from 2010 allowed many individual records to be reconstructed (Abowd, 2018). The decision sparked debate about accuracy for small areas, a real trade-off between privacy and utility.'],
    checks: [
      { p: 'A count query has sensitivity 1. What is the scale of Laplace noise for ε = 0.5?', hint: 'Δf/ε.', num: 2, tol: 0, why: '1/0.5 = 2.' },
      { p: `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
noise = rng.laplace(0, 4, 200000)
print(round(np.abs(noise).mean(), 1))
`}`, hint: 'The mean absolute value of Laplace(0, b) is b.', num: 4.0, tol: 0.05, why: 'Scale b = 4 gives mean absolute error 4.' },
    ],
    qs: [
      nq('application', 'An average of values bounded in [0, 100] over 1,000 people has sensitivity 100/1,000. What Laplace scale gives ε = 1?', 0.1, 0, 'Δf/ε = 0.1/1 = 0.1: averages over many people need little noise.', 'Sensitivity of a mean'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(1)
n = 5000
dept = rng.integers(0, 10, n)
year = rng.integers(1995, 2005, n)
town = rng.integers(0, 80, n)
key = dept * 10 ** 6 + year * 100 + town
_, counts = np.unique(key, return_counts=True)
print(round((counts == 1).sum() / n, 2))
`}`, 0.54, 0.01, 'With 8,000 possible combinations and 5,000 students, about half of the students are unique on three ordinary attributes.', 'Uniqueness'),
      nq('application', `What does this print?

${py`
import math
print(round(math.exp(0.1), 3))
`}`, 1.105, 0.001, 'With ε = 0.1, any outcome is at most e^0.1 ≈ 1.105 times more likely with a given person’s data than without it.', 'Meaning of ε'),
      mc('concept', 'What does differential privacy guarantee?', [
        ['The output changes little whether or not any single person’s data are included', 'Correct.'],
        ['No information about the population is revealed', 'Population statistics are the point.'],
        ['Data are encrypted', 'It is not encryption.'],
        ['Names are removed', 'That is not a guarantee at all.'],
      ], 'Individual-level protection.', 'Differential privacy'),
      mc('transfer', 'A research team wants to share a model trained on patient records with other hospitals. Which risk should they assess besides accuracy?', [
        ['Whether the model leaks training records, for example through membership inference', 'Correct.'],
        ['Whether the model file is large', 'Secondary.'],
        ['Whether it uses Python', 'Irrelevant.'],
        ['None: models contain no data', 'Models can memorise data.'],
      ], 'Models can leak.', 'Model privacy'),
      mc('interpretation', 'Differentially private training lowers overall accuracy by 1%, but accuracy for a small minority group by 8%. How should this be read?', [
        ['Privacy noise hurts small groups most; the trade-off must be weighed and reported per group', 'Correct.'],
        ['The implementation is wrong', 'This is a known effect.'],
        ['Privacy and fairness never interact', 'They do.'],
        ['The 1% overall figure is enough to report', 'It hides the disparity.'],
      ], 'Privacy, fairness and accuracy interact.', 'Trade-offs', 3),
    ],
  },
];
