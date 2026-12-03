import type { NoteSpec } from './build';
import { mc, nq } from './bioQ1';
import { py, r } from './progKit';

/**
 * Machine Learning Units 5–6: model evaluation; kernels and margins.
 * Every code block and numeric answer is executed by
 * docs/verification/machine_learning_check.py.
 */
export const mlC: NoteSpec[] = [
  /* ---------------- Unit 5: Model Evaluation ---------------- */
  {
    id: 'ml-u5-5-1',
    title: 'Cross-Validation',
    core: r`A single validation split wastes data and gives a noisy score. **k-fold cross-validation** (Stone, 1974) splits the data into k folds, trains on k − 1 of them and scores on the remaining one, k times, so every example is used for validation exactly once. Report the mean score and its spread.

${py`
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import KFold, StratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
X, y = load_breast_cancer(return_X_y=True)
model = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
s = cross_val_score(model, X, y, cv=StratifiedKFold(5, shuffle=True, random_state=0))
print(np.round(s, 3), round(s.mean(), 3), round(s.std(), 3))
# Output:
# [0.956 0.974 0.982 1.    0.982] 0.979 0.014
`}

**Choices.**
- **k = 5 or 10** is standard. Larger k uses more data per fit (less bias) but costs more fits.
- **Leave-one-out** (k = n): nearly unbiased, expensive, and its estimate can have high variance.
- **Stratified** folds keep class proportions (scikit-learn’s default for classifiers).
- **Grouped** folds (\`GroupKFold\`) keep each patient, site or user in one fold.
- **Time-series** folds (\`TimeSeriesSplit\`) always validate on later data than they train on.
- **Repeated** k-fold reruns with different shuffles and averages, reducing the dependence on one random split.

**Tuning with cross-validation.** \`GridSearchCV\` tries every hyperparameter combination with cross-validation and refits the best on all the training data:

${py`
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
X, y = load_breast_cancer(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
grid = GridSearchCV(make_pipeline(StandardScaler(), SVC()), {'svc__C': [0.1, 1, 10], 'svc__gamma': ['scale', 0.01]}, cv=5)
grid.fit(X_tr, y_tr)
print(grid.best_params_, round(grid.best_score_, 3), round(grid.score(X_te, y_te), 3))
# Output:
# {'svc__C': 1, 'svc__gamma': 'scale'} 0.986 0.958
`}

**Nested cross-validation.** The best cross-validated score from a grid search is optimistic: it is the maximum of many noisy estimates. To estimate the performance of the *whole procedure* (tune, then fit), put the grid search inside an outer cross-validation loop (Varma and Simon, 2006; Cawley and Talbot, 2010). Use it when reporting, or when choosing between tuned model families.

**What cross-validation estimates.** It estimates the performance of models trained on about $(k-1)/k$ of your data, from the same source. It says nothing about a different hospital, a later year, or a different population. That needs external validation.`,
    terms: [
      ['k-fold cross-validation', 'Rotating k held-out folds so every example is validated once.'],
      ['Leave-one-out', 'Cross-validation with one example per fold.'],
      ['Stratified folds', 'Folds that keep the class proportions of the whole.'],
      ['Grid search', 'Trying every combination of hyperparameter values, scored by cross-validation.'],
      ['Nested cross-validation', 'An outer loop that evaluates a procedure whose inner loop tunes hyperparameters.'],
      ['External validation', 'Testing a model on data from a different source, place or time.'],
    ],
    math: [
      [r`\text{CV}_k=\frac1k\sum_{j=1}^k\text{score}\big(\hat f^{(-j)},\ \text{fold}_j\big)`, 'The k-fold estimate: each model is trained without fold j and scored on it.'],
      [r`\text{fits}=k\times\prod_h n_h`, 'Grid search cost: folds times the number of hyperparameter combinations.'],
    ],
    example: {
      title: 'Is the grid-search score honest?',
      q: 'A team tries 500 hyperparameter settings with 5-fold cross-validation and reports the best mean accuracy, 0.91, as the expected accuracy. What is wrong?',
      a: r`The 0.91 is the maximum of 500 noisy estimates, so it is biased upwards: some settings scored well partly by luck. Evaluate the chosen setting on an untouched test set, or estimate the whole procedure with nested cross-validation.`,
    },
    pitfall: ['The fold scores are independent, so their standard error is std/√k.', 'The training sets overlap heavily, so fold scores are correlated, and no unbiased estimator of the variance of k-fold CV exists (Bengio and Grandvalet, 2004). Treat the spread as a rough guide.'],
    extension: ['Cross-validation in the wild', 'Medical prediction models often lose much of their accuracy at a new hospital, even after careful cross-validation, because patients, equipment and coding practices differ (Zech et al., 2018). Report external validation whenever deployment will be elsewhere.'],
    checks: [
      { p: 'A grid search tries 4 values of C and 5 values of γ with 10-fold cross-validation. How many models are fitted, not counting the final refit?', hint: 'Folds × combinations.', num: 200, tol: 0, why: '10 × 4 × 5 = 200.' },
      { p: `What does this print?

${py`
import numpy as np
from sklearn.model_selection import KFold
X = np.arange(10)
print(sum(len(te) for _, te in KFold(5).split(X)))
`}`, hint: 'Each example is in exactly one test fold.', num: 10, tol: 0, why: 'All 10 examples are validated exactly once.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.model_selection import TimeSeriesSplit
X = np.arange(20)
print(int(all(tr.max() < te.min() for tr, te in TimeSeriesSplit(4).split(X))))
`}`, 1, 0, 'Every training index precedes every test index in each split (1 means true).', 'Time-series folds'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.model_selection import GroupKFold
groups = np.repeat(np.arange(6), 3)
X = np.zeros((18, 1))
print(max(len(set(groups[tr]) & set(groups[te])) for tr, te in GroupKFold(3).split(X, groups=groups)))
`}`, 0, 0, 'No group ever appears on both sides of a split: the overlap is 0.', 'Group folds'),
      nq('application', `What does this print?

${py`
import numpy as np
rng = np.random.default_rng(0)
best = [max(0.85 + rng.normal(0, 0.02, 50)) for _ in range(2000)]
print(round(np.mean(best) - 0.85, 3))
`}`, 0.045, 0.002, 'Fifty settings that are all truly 0.85, each scored with noise 0.02: the best one appears about 0.045 better than it is.', 'Selection bias of the best score'),
      mc('concept', 'Why use stratified folds for classification?', [
        ['So that each fold has the same class proportions, making fold scores comparable and stable', 'Correct.'],
        ['To make the folds independent', 'They still overlap in training data.'],
        ['To balance the classes', 'It keeps the original imbalance in each fold.'],
        ['Because unstratified folds are biased upwards', 'They are noisier, not systematically biased.'],
      ], 'Stable class proportions.', 'Stratification'),
      mc('transfer', 'You have 40 MRI scans from 8 patients and want to estimate accuracy for new patients. Which scheme?', [
        ['Group k-fold by patient (or leave-one-patient-out)', 'Correct.'],
        ['Plain 10-fold over scans', 'Scans of a patient would land on both sides.'],
        ['Leave-one-scan-out', 'Still mixes a patient’s scans.'],
        ['No validation, there is too little data', 'Small data need careful validation even more.'],
      ], 'Fold by the unit of generalisation.', 'Choosing folds'),
      mc('interpretation', 'Nested cross-validation gives 0.84; the inner grid search’s best score was 0.89. Which number should be reported as expected performance?', [
        ['0.84: it measures the whole tuning procedure on held-out data', 'Correct.'],
        ['0.89: it is the best model’s score', 'It is optimistically biased by selection.'],
        ['Their average', 'There is no reason to average.'],
        ['Neither; use training accuracy', 'Training accuracy is the most biased.'],
      ], 'Report the nested estimate.', 'Nested CV', 3),
    ],
  },
  {
    id: 'ml-u5-5-2',
    title: 'Confusion Matrix, Precision and Recall',
    core: r`Accuracy hides *which* mistakes a classifier makes. The **confusion matrix** counts them. For a binary problem with “positive” the class of interest:

| | predicted + | predicted − |
|---|---|---|
| **actual +** | TP | FN |
| **actual −** | FP | TN |

From it:
- **Recall** (sensitivity, true positive rate) $=\frac{TP}{TP+FN}$: what fraction of real positives are found.
- **Precision** (positive predictive value) $=\frac{TP}{TP+FP}$: what fraction of alarms are real.
- **Specificity** $=\frac{TN}{TN+FP}$; the **false positive rate** is $1-$ specificity.
- **F1** $=\frac{2PR}{P+R}$, the harmonic mean of precision and recall.

${py`
import numpy as np
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score
y_true = np.array([1, 1, 1, 1, 0, 0, 0, 0, 0, 0])
y_pred = np.array([1, 1, 1, 0, 1, 1, 0, 0, 0, 0])
print(confusion_matrix(y_true, y_pred, labels=[1, 0]).tolist())
print(precision_score(y_true, y_pred), recall_score(y_true, y_pred), round(f1_score(y_true, y_pred), 3))
# Output:
# [[3, 1], [2, 4]]
# 0.6 0.75 0.667
`}

**The threshold trades one for the other.** A classifier that outputs probabilities becomes a decision rule only with a threshold. Lowering it finds more positives (recall up) but raises more false alarms (precision down).

${py`
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_predict
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import precision_score, recall_score
X, y = load_breast_cancer(return_X_y=True)
y = 1 - y                                       # make malignant the positive class
p = cross_val_predict(make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)), X, y, cv=5, method='predict_proba')[:, 1]
for t in (0.1, 0.5, 0.9):
    pred = (p >= t).astype(int)
    print(t, round(precision_score(y, pred), 3), round(recall_score(y, pred), 3))
# Output:
# 0.1 0.845 0.976
# 0.5 0.986 0.962
# 0.9 0.995 0.873
`}

**Base rates change precision.** With prevalence $\pi$, precision is $\frac{\text{TPR}\,\pi}{\text{TPR}\,\pi+\text{FPR}(1-\pi)}$. A test with 99% sensitivity and 99% specificity, used where only 1 in 1,000 people has the condition, gives precision of about 9%: most positives are false. This is Bayes’ rule again (topic 4.4).

**Choosing the threshold from costs.** If a false negative costs $c_\text{FN}$ and a false positive $c_\text{FP}$, a calibrated classifier should predict positive when $p>\frac{c_\text{FP}}{c_\text{FP}+c_\text{FN}}$.

**Several classes.** Each class has its own precision and recall. **Macro** averaging weighs classes equally; **micro** averaging weighs examples equally (and equals accuracy for single-label problems).`,
    terms: [
      ['Confusion matrix', 'A table of counts of each combination of true and predicted class.'],
      ['Recall (sensitivity)', 'TP/(TP + FN): the fraction of actual positives detected.'],
      ['Precision', 'TP/(TP + FP): the fraction of predicted positives that are correct.'],
      ['Specificity', 'TN/(TN + FP): the fraction of actual negatives correctly rejected.'],
      ['F1 score', 'The harmonic mean of precision and recall.'],
      ['Decision threshold', 'The probability above which a case is predicted positive.'],
    ],
    math: [
      [r`F_1=\frac{2\,PR}{P+R}=\frac{2TP}{2TP+FP+FN}`, 'F1 in two equivalent forms.'],
      [r`t^*=\frac{c_\text{FP}}{c_\text{FP}+c_\text{FN}}`, 'The cost-minimising threshold for calibrated probabilities.'],
    ],
    example: {
      title: 'A screening test',
      q: 'A screening test has sensitivity 0.9 and specificity 0.95, used in a population with prevalence 2%. Out of 10,000 people, how many true and false positives are expected, and what is the precision?',
      a: r`200 people have the condition: 180 true positives, 20 missed. 9,800 do not: 5% of them, 490, test positive. Precision = 180/(180 + 490) ≈ 0.27. Nearly three in four positives are false, which is why screening positives are confirmed with a second test.`,
    },
    pitfall: ['High accuracy means the classifier is useful.', 'On imbalanced data, accuracy is dominated by the majority class. A classifier with 99% accuracy can have zero recall. Report the confusion matrix, or precision and recall for the class that matters.'],
    extension: ['Precision–recall curves', 'Plotting precision against recall over all thresholds shows the whole trade-off. On rare-positive problems it is more informative than the ROC curve, because precision reacts to false positives that the false-positive rate barely registers (Saito and Rehmsmeier, 2015).'],
    checks: [
      { p: 'A classifier finds 40 of 50 positives and raises 60 alarms in total. What is its precision?', hint: '40 of the 60 alarms are real.', num: 0.6667, tol: 0.0005, why: '40/60 ≈ 0.667.' },
      { p: `What does this print?

${py`
tp, fn, fp = 30, 10, 20
p, r = tp / (tp + fp), tp / (tp + fn)
print(round(2 * p * r / (p + r), 3))
`}`, hint: 'Precision 0.6, recall 0.75.', num: 0.667, tol: 0.001, why: '2 × 0.6 × 0.75 / 1.35 ≈ 0.667.' },
    ],
    qs: [
      nq('application', 'Sensitivity 0.99, specificity 0.99, prevalence 0.001. What is the precision of a positive result, to three decimals?', 0.09, 0.0005, '0.99 × 0.001 / (0.99 × 0.001 + 0.01 × 0.999) ≈ 0.090.', 'Base rates'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.metrics import recall_score
y = np.array([1] * 5 + [0] * 995)
pred = np.zeros(1000, dtype=int)
print(recall_score(y, pred) + (pred == y).mean())
`}`, 0.995, 0, 'Always predicting negative gives recall 0 and accuracy 0.995.', 'Accuracy on rare positives'),
      nq('application', 'A missed fraud costs 500 euros; investigating a false alarm costs 20 euros. Above what probability of fraud should a calibrated model flag a transaction, to three decimals?', 0.038, 0.0005, 't = 20/(20 + 500) ≈ 0.038.', 'Cost-based thresholds'),
      mc('concept', 'Lowering the decision threshold of a classifier usually does what?', [
        ['Raises recall and lowers precision', 'Correct.'],
        ['Raises both', 'They trade off.'],
        ['Lowers recall and raises precision', 'That is raising the threshold.'],
        ['Changes neither', 'Thresholds move both.'],
      ], 'The threshold trade-off.', 'Thresholds'),
      mc('transfer', 'A model flags possible sepsis in hospital patients for a nurse to check. Missing a case can be fatal; a false alarm costs a few minutes. Which metric should drive the threshold?', [
        ['High recall, with precision kept high enough that alarms are not ignored', 'Correct.'],
        ['Accuracy', 'Dominated by healthy patients.'],
        ['Precision only', 'That would accept many missed cases.'],
        ['Specificity only', 'That ignores missed cases.'],
      ], 'Costs decide the metric.', 'Choosing metrics'),
      mc('interpretation', 'Two spam filters: A has precision 0.99, recall 0.70; B has precision 0.90, recall 0.95. Which is better?', [
        ['It depends on the cost of losing a real email versus seeing spam', 'Correct.'],
        ['A, because precision is higher', 'Only if lost emails are very costly.'],
        ['B, because recall is higher', 'Only if spam is very costly.'],
        ['They are equal by F1', 'Their F1 scores differ, and F1 assumes equal weights anyway.'],
      ], 'No metric replaces knowing the costs.', 'Comparing operating points', 3),
    ],
  },
  {
    id: 'ml-u5-5-3',
    title: 'ROC Curves',
    core: r`A **ROC curve** (receiver operating characteristic) shows a scoring classifier at **every** threshold at once: the true positive rate (recall) against the false positive rate. It began in signal detection for radar and psychophysics, and spread to medicine and machine learning (Hanley and McNeil, 1982; Fawcett, 2006).

- A perfect classifier reaches the top-left corner (TPR 1, FPR 0).
- A random one follows the diagonal.
- Each threshold is one point; lowering the threshold moves up and to the right.

**AUC.** The area under the ROC curve summarises it with one number. It has a neat meaning: the **probability that a randomly chosen positive is scored higher than a randomly chosen negative**. AUC = 0.5 is chance; 1 is perfect separation.

${py`
import numpy as np
from sklearn.metrics import roc_auc_score, roc_curve
y = np.array([0, 0, 1, 0, 1, 1, 0, 1])
s = np.array([0.1, 0.3, 0.35, 0.4, 0.6, 0.7, 0.75, 0.9])
pairs = [(i, j) for i in np.where(y == 1)[0] for j in np.where(y == 0)[0]]
by_pairs = np.mean([s[i] > s[j] for i, j in pairs])
print(by_pairs, roc_auc_score(y, s))
fpr, tpr, thr = roc_curve(y, s)
print(len(thr) > 2, fpr[-1], tpr[-1])
# Output:
# 0.75 0.75
# True 1.0 1.0
`}

**AUC depends only on the ranking.** Any increasing transformation of the scores (squaring positive scores, taking logs) gives the same ROC curve and AUC. So AUC measures discrimination, not calibration: a model can rank perfectly and still give wrong probabilities.

**Comparing models.** Model A dominates B if its curve is above B’s everywhere. If the curves cross, the better model depends on the operating region you care about: a cancer screen works at high TPR, a spam filter at low FPR.

**Caution with rare positives.** FPR divides by the large number of negatives, so even many false positives barely move it. AUC can look excellent while precision at any useful threshold is poor. Inspect the precision–recall curve as well (topic 5.2).

${py`
import numpy as np
from sklearn.metrics import roc_auc_score, average_precision_score
rng = np.random.default_rng(0)
n_neg, n_pos = 100000, 100
s = np.r_[rng.normal(0, 1, n_neg), rng.normal(2.5, 1, n_pos)]
y = np.r_[np.zeros(n_neg), np.ones(n_pos)]
print(round(roc_auc_score(y, s), 2), round(average_precision_score(y, s), 2))
# Output:
# 0.96 0.12
`}

An AUC of 0.96 sounds excellent; the average precision of the same scores shows that the positives are still buried among false alarms.`,
    terms: [
      ['ROC curve', 'True positive rate against false positive rate as the threshold varies.'],
      ['AUC', 'The area under the ROC curve; the probability that a random positive outranks a random negative.'],
      ['True positive rate', 'Recall: TP/(TP + FN).'],
      ['False positive rate', 'FP/(FP + TN) = 1 − specificity.'],
      ['Discrimination', 'How well a model ranks positives above negatives.'],
      ['Operating point', 'The threshold, and its TPR and FPR, at which a model is used.'],
    ],
    math: [
      [r`\text{AUC}=P\big(s(X^+)>s(X^-)\big)`, 'AUC as a ranking probability (ties count one half).'],
      [r`\text{AUC}=\frac{U}{n_+n_-}`, 'AUC equals the Mann–Whitney U statistic divided by the number of positive–negative pairs.'],
    ],
    example: {
      title: 'A useless high AUC?',
      q: 'A model for a disease with prevalence 0.1% has AUC 0.95. Can it still be useless for screening?',
      a: r`Yes. At a threshold that catches 80% of cases, its FPR might be 5%. Among 1,000,000 people that is 800 true positives and about 50,000 false positives: precision 1.6%. The ranking is good, but the false alarms swamp the true cases. Whether that is acceptable depends on the cost of follow-up tests.`,
    },
    pitfall: ['AUC measures how good the predicted probabilities are.', 'AUC only measures ranking. Halving every probability leaves AUC unchanged but ruins calibration. Check calibration separately.'],
    extension: ['The Mann–Whitney connection', 'AUC is the Mann–Whitney U statistic rescaled (Hanley and McNeil, 1982). This gives its standard error and allows tests of whether two AUCs differ, for example DeLong’s test for correlated ROC curves.'],
    checks: [
      { p: `What does this print?

${py`
from sklearn.metrics import roc_auc_score
print(roc_auc_score([0, 0, 1, 1], [0.1, 0.4, 0.35, 0.8]))
`}`, hint: 'Count positive–negative pairs ranked correctly: 3 of 4.', num: 0.75, tol: 0, why: '0.35 < 0.4 is the only misordered pair: 3/4 = 0.75.' },
      { p: `What does this print?

${py`
import numpy as np
from sklearn.metrics import roc_auc_score
y = [0, 1, 0, 1, 1]
s = np.array([0.2, 0.7, 0.4, 0.5, 0.9])
print(int(roc_auc_score(y, s) == roc_auc_score(y, np.log(s))))
`}`, hint: 'Logs keep the order.', num: 1, tol: 0, why: 'A monotone transform leaves the ranking, hence the AUC, unchanged, so the test prints 1.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from sklearn.metrics import roc_auc_score
print(roc_auc_score([1, 1, 0, 0], [0.2, 0.3, 0.7, 0.9]))
`}`, 0.0, 0, 'Every negative outranks every positive: AUC 0. Flipping the scores would give 1.', 'Inverted rankings'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.metrics import roc_auc_score
rng = np.random.default_rng(1)
y = rng.integers(0, 2, 20000)
print(round(roc_auc_score(y, rng.random(20000)), 1))
`}`, 0.5, 0, 'Random scores give AUC about 0.5.', 'Chance level'),
      nq('application', `What does this print?

${py`
from scipy.stats import norm
d = 1.0
print(round(norm.cdf(d / 2 ** 0.5), 3))
`}`, 0.76, 0.001, 'For normal scores with equal variance and means one standard deviation apart, AUC = Φ(d/√2) ≈ 0.760.', 'AUC and separation'),
      mc('concept', 'Which change leaves a model’s ROC curve unchanged?', [
        ['Applying any strictly increasing function to its scores', 'Correct: the ranking is preserved.'],
        ['Changing the threshold', 'The curve shows all thresholds; it does not change.'],
        ['Adding noise to the scores', 'That changes the ranking.'],
        ['Reversing the scores', 'That mirrors the curve.'],
      ], 'Ranking only.', 'ROC invariance'),
      mc('transfer', 'Two models’ ROC curves cross: A is better at low FPR, B at high TPR. You are building a spam filter where losing a real email is very costly. Which?', [
        ['A: the filter must work at a very low false positive rate', 'Correct.'],
        ['B: it has the better high-recall region', 'That region has many lost emails.'],
        ['Whichever has the higher AUC', 'AUC averages over regions you will not use.'],
        ['Neither', 'A suits the requirement.'],
      ], 'Compare in the operating region.', 'Crossing curves'),
      mc('interpretation', 'A model has AUC 0.97 but its predicted probabilities average 0.40 when the true positive rate in the data is 0.05. What is going on?', [
        ['It ranks well but is badly calibrated; recalibrate before using the probabilities', 'Correct.'],
        ['The AUC must be wrong', 'AUC ignores calibration.'],
        ['The model is overfitting', 'Not implied.'],
        ['The base rate is wrong', 'It is measured from the data.'],
      ], 'Discrimination is not calibration.', 'AUC versus calibration', 3),
    ],
  },
  {
    id: 'ml-u5-5-4',
    title: 'Model Comparison',
    core: r`Model B scores 0.86 and model A 0.85. Is B better? Answering honestly needs a baseline, a paired comparison and an estimate of the noise.

**1. Baselines first.** Compare with the simplest reasonable models: the majority class or mean (\`DummyClassifier\`, \`DummyRegressor\`), and a plain linear model. Many sophisticated models barely beat logistic regression on tabular data (Christodoulou et al., 2019).

**2. Compare on the same folds.** Fold-to-fold variation is often larger than the difference between models. Using the same folds for both and looking at the **paired differences** removes the shared variation:

${py`
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import RepeatedStratifiedKFold, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
X, y = load_breast_cancer(return_X_y=True)
cv = RepeatedStratifiedKFold(n_splits=5, n_repeats=4, random_state=0)
models = {'dummy': DummyClassifier(), 'logreg': make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)),
          'forest': RandomForestClassifier(n_estimators=200, random_state=0)}
s = {k: cross_val_score(m, X, y, cv=cv) for k, m in models.items()}
for k in s:
    print(k, round(s[k].mean(), 3))
d = s['logreg'] - s['forest']
print(round(d.mean(), 3), round(d.std(ddof=1), 3), int((d > 0).sum()), len(d))
# Output:
# dummy 0.627
# logreg 0.975
# forest 0.963
# 0.012 0.019 13 20
`}

**3. Do not trust a naive t-test on CV folds.** The training sets of different folds overlap, so fold scores are correlated, and a standard paired t-test is overconfident. Corrections exist, such as the corrected resampled t-test of Nadeau and Bengio (2003), which inflates the variance by a factor $(1/k_\text{reps}+n_\text{test}/n_\text{train})$ relative to the naive $1/k_\text{reps}$. With a single fixed test set, **McNemar’s test** compares the two models’ disagreements (Dietterich, 1998).

${py`
from scipy.stats import binomtest
# On 500 test cases: A right and B wrong on 30, A wrong and B right on 15.
print(round(binomtest(30, 30 + 15, 0.5).pvalue, 3))
# Output:
# 0.036
`}

Only the 45 cases where the models disagree carry information; the hundreds both get right (or wrong) do not.

**4. Practical significance.** A statistically clear gain of 0.002 in AUC may not justify a model ten times slower and harder to explain. State the size of the difference, its uncertainty, and the costs.

**5. Many comparisons.** Comparing twenty models raises the chance that one looks best by luck. Pre-register the main comparison, or correct for multiplicity, and confirm the winner on fresh data.`,
    terms: [
      ['Baseline model', 'A simple reference model that any proposed model must beat.'],
      ['Paired comparison', 'Comparing two models on the same folds or test cases and analysing the differences.'],
      ['McNemar’s test', 'A test of two classifiers on one test set using only the cases where they disagree.'],
      ['Corrected resampled t-test', 'A t-test for cross-validation differences whose variance is inflated to account for overlapping training sets.'],
      ['Practical significance', 'Whether a difference is large enough to matter, regardless of statistical significance.'],
      ['Multiple comparisons', 'The increased chance of a false “best” when many models are compared.'],
    ],
    math: [
      [r`t=\frac{\bar d}{\sqrt{\big(\frac1J+\frac{n_\text{test}}{n_\text{train}}\big)s_d^2}}`, 'Nadeau–Bengio corrected t statistic over J resampled differences.'],
      [r`\chi^2=\frac{(b-c)^2}{b+c}`, 'McNemar’s statistic; b and c count the two kinds of disagreement.'],
    ],
    example: {
      title: 'Is 1% a real gain?',
      q: 'On a test set of 1,000 cases, model B is right on 870, model A on 860. B is right where A is wrong on 40 cases, and A right where B is wrong on 30. Is B clearly better?',
      a: r`Only the 70 disagreements matter. Under “no difference”, B wins each with probability 1/2; 40 of 70 gives a two-sided p ≈ 0.28. The 1% gain is well within noise. More test data, or a larger effect, would be needed to claim B is better.`,
    },
    pitfall: ['If the mean CV score is higher, the model is better.', 'Without the spread of the paired differences, a higher mean says little. Fold-to-fold variation in this topic’s example is several times the difference between the models.'],
    extension: ['Leaderboard overfitting', 'Benchmarks reused for years accumulate adaptive overfitting. Recht et al. (2019) built new test sets for CIFAR-10 and ImageNet and found accuracies 3–15% lower, though the ranking of models was largely preserved.'],
    checks: [
      { p: 'McNemar: b = 25, c = 9 disagreements. What is the chi-squared statistic (without continuity correction), to two decimals?', hint: '(b − c)²/(b + c).', num: 7.53, tol: 0.005, why: '16²/34 ≈ 7.53.' },
      { p: `What does this print?

${py`
from sklearn.dummy import DummyClassifier
import numpy as np
y = np.array([0] * 70 + [1] * 30)
print(DummyClassifier().fit(np.zeros((100, 1)), y).score(np.zeros((100, 1)), y))
`}`, hint: 'The dummy predicts the most frequent class.', num: 0.7, tol: 0, why: '70% of the labels are 0.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
from scipy.stats import binomtest
print(round(binomtest(40, 70, 0.5).pvalue, 2))
`}`, 0.28, 0.005, 'The worked example: 40 of 70 disagreements is not significant (p ≈ 0.28).', 'McNemar by the binomial test'),
      nq('application', `What does this print?

${py`
import numpy as np
from scipy import stats
d = np.array([0.012, -0.004, 0.009, 0.015, 0.001, 0.007, -0.002, 0.010, 0.006, 0.004])
naive = d.mean() / (d.std(ddof=1) * np.sqrt(1 / 10))
corrected = d.mean() / (d.std(ddof=1) * np.sqrt(1 / 10 + 0.25))
print(round(naive / corrected, 2))
`}`, 1.87, 0.005, 'With 10 resamples and a test/train ratio of 0.25, the corrected statistic is √(0.35/0.1) ≈ 1.87 times smaller.', 'Corrected t-test'),
      nq('application', 'Twenty models are each compared with a baseline at α = 0.05, and none is truly better. What is the probability that at least one looks significantly better by chance (assume independent tests), to two decimals?', 0.64, 0.005, '1 − 0.95²⁰ ≈ 0.64.', 'Multiple comparisons'),
      mc('concept', 'Why compare two models on the same cross-validation folds?', [
        ['The paired differences cancel the variation shared by both models, making the comparison more precise', 'Correct.'],
        ['It makes the folds independent', 'They remain dependent.'],
        ['It is faster', 'Speed is not the point.'],
        ['Different folds are illegal', 'They are allowed, just less precise.'],
      ], 'Pairing removes shared noise.', 'Paired comparisons'),
      mc('transfer', 'A deep network beats logistic regression by 0.3% AUC on a medical dataset, is 100 times slower and cannot be explained to clinicians. What is a sensible decision?', [
        ['Prefer logistic regression unless the gain is shown to be real and to matter clinically', 'Correct.'],
        ['Always choose the higher score', 'Ignores uncertainty and costs.'],
        ['Report only the deep network', 'Hides the baseline.'],
        ['Average the two models', 'Not the question.'],
      ], 'Practical significance.', 'Choosing models'),
      mc('interpretation', 'A paper reports that its new method wins on 3 of 15 benchmark datasets and ties on the rest, choosing which 3 to highlight after the experiments. How should you read the claim?', [
        ['Weakly: post-hoc selection among many comparisons inflates apparent wins', 'Correct.'],
        ['Strongly: three wins is a lot', 'With 15 comparisons, a few chance wins are expected.'],
        ['It proves the method is worse', 'Not proven either.'],
        ['Benchmarks cannot be compared', 'They can, with care.'],
      ], 'Beware selection after the fact.', 'Reading claims', 3),
    ],
  },
  /* ---------------- Unit 6: Kernels and Margins ---------------- */
  {
    id: 'ml-u6-6-1',
    title: 'Support Vector Machines',
    core: r`Many lines separate two separable classes. The **maximum-margin** classifier picks the one farthest from the nearest points of either class. Those nearest points are the **support vectors**; the solution depends on them alone (Cortes and Vapnik, 1995).

For labels $y_i=\pm1$, a linear classifier $\operatorname{sign}(w^\top x+b)$ with margin constraints $y_i(w^\top x_i+b)\ge1$ has margin width $2/\lVert w\rVert$. Maximising the margin means minimising $\lVert w\rVert^2$.

**Soft margins.** Real data overlap. Slack variables let points violate the margin at a cost $C$ per unit:

$$\min_{w,b}\ \tfrac12\lVert w\rVert^2+C\sum_i\max\big(0,\,1-y_i(w^\top x_i+b)\big).$$

The second term is the **hinge loss**. Large $C$: few violations, a narrow margin, risk of overfitting. Small $C$: a wide margin that tolerates errors.

${py`
import numpy as np
from sklearn.svm import SVC
X = np.array([[1, 1], [2, 1], [1, 2], [4, 4], [5, 4], [4, 5]], dtype=float)
y = np.array([-1, -1, -1, 1, 1, 1])
m = SVC(kernel='linear', C=1e6).fit(X, y)
w = m.coef_[0]
print(np.round(w, 3), round(m.intercept_[0], 3))
print(round(2 / np.linalg.norm(w), 3), m.support_.tolist())
# Output:
# [0.4 0.4] -2.2
# 3.536 [1, 2, 3]
`}

The margin is $2/\lVert w\rVert=5/\sqrt2\approx3.54$, the distance between the parallel lines $x_1+x_2=3$ (through $(2,1)$ and $(1,2)$) and $x_1+x_2=8$ (through $(4,4)$). Only those three points are support vectors; moving any other point (without crossing the margin) changes nothing.

**C controls complexity.**

${py`
from sklearn.datasets import make_classification
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC
X, y = make_classification(n_samples=300, n_features=20, n_informative=3, flip_y=0.1, random_state=0)
for C in (0.001, 0.1, 100):
    m = make_pipeline(StandardScaler(), SVC(kernel='linear', C=C))
    n_sv = m.fit(X, y)[-1].n_support_.sum()
    print(C, n_sv, round(cross_val_score(m, X, y, cv=5).mean(), 3))
# Output:
# 0.001 294 0.51
# 0.1 238 0.633
# 100 220 0.64
`}

**In practice.** Scale the features; tune C (and the kernel’s parameters, topic 6.2) by cross-validation. SVMs output scores, not probabilities; \`probability=True\` adds Platt scaling (Platt, 1999), fitted by internal cross-validation. Training cost grows faster than linearly in n, so for very large data a linear SVM trained by SGD (\`SGDClassifier(loss='hinge')\`) is used.`,
    terms: [
      ['Margin', 'The distance between the decision boundary and the closest training points.'],
      ['Support vector', 'A training point on or inside the margin; the solution depends only on these.'],
      ['Hinge loss', 'max(0, 1 − y·s): zero for points beyond the margin, linear inside it.'],
      ['Soft margin', 'A margin that allows violations, each penalised by C.'],
      ['C', 'The SVM’s penalty per unit of margin violation; inversely related to regularisation.'],
      ['Platt scaling', 'Fitting a logistic function to classifier scores to get probabilities.'],
    ],
    math: [
      [r`\text{margin}=\frac{2}{\lVert w\rVert}`, 'Width between the two margin hyperplanes w·x + b = ±1.'],
      [r`\min_{w,b}\ \tfrac12\lVert w\rVert^2+C\sum_i\big[1-y_i(w^\top x_i+b)\big]_+`, 'The soft-margin SVM objective.'],
    ],
    example: {
      title: 'Hinge loss of three points',
      q: 'A linear SVM gives scores s = w·x + b of 2.0, 0.4 and −0.5 to three points, all with true label +1. What is the hinge loss of each?',
      a: r`max(0, 1 − 2.0) = 0: correct and beyond the margin. max(0, 1 − 0.4) = 0.6: correct but inside the margin. max(0, 1 + 0.5) = 1.5: misclassified. Only the last two are support vectors.`,
    },
    pitfall: ['A larger C always gives a better SVM.', 'Large C forces the boundary to fit every point, which overfits noisy data; very small C underfits, as C = 0.001 does above. Tune C by cross-validation.'],
    extension: ['Why margins generalise', 'Generalisation bounds for large-margin classifiers depend on the margin relative to the data’s radius, not on the number of features (Vapnik, 1999). That is why SVMs work in very high-dimensional spaces such as text, and with kernels in infinite-dimensional ones.'],
    checks: [
      { p: 'A linear SVM has weight vector w = (3, 4). What is the width of its margin?', hint: '2/‖w‖.', num: 0.4, tol: 0.0005, why: '‖w‖ = 5, so 2/5 = 0.4.' },
      { p: `What does this print?

${py`
import numpy as np
y = np.array([1, 1, -1, -1])
s = np.array([1.5, 0.2, -3.0, 0.5])
print(round(np.maximum(0, 1 - y * s).sum(), 3))
`}`, hint: 'Losses 0, 0.8, 0, 1.5.', num: 2.3, tol: 0.001, why: '0 + 0.8 + 0 + 1.5 = 2.3.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.svm import SVC
X = np.array([[0.0], [1.0], [3.0], [4.0]])
y = np.array([-1, -1, 1, 1])
m = SVC(kernel='linear', C=1e6).fit(X, y)
print(round(-m.intercept_[0] / m.coef_[0, 0], 3))
`}`, 2.0, 0.001, 'The boundary sits midway between the closest opposite points, 1 and 3: at x = 2.', 'Maximum margin'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.svm import SVC
X = np.array([[0.0], [1.0], [3.0], [4.0]])
y = np.array([-1, -1, 1, 1])
m = SVC(kernel='linear', C=1e6).fit(X, y)
print(round(2 / abs(m.coef_[0, 0]), 3))
`}`, 2.0, 0.001, 'The margin spans from 1 to 3: width 2.', 'Margin width'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.svm import SVC
rng = np.random.default_rng(0)
X = np.r_[rng.normal(-2, 1, (50, 2)), rng.normal(2, 1, (50, 2))]
y = np.r_[-np.ones(50), np.ones(50)]
m1 = SVC(kernel='linear', C=1).fit(X, y)
X2 = np.r_[X, [[-6, -6]]]; y2 = np.r_[y, -1]       # add a far-away, correctly classified point
m2 = SVC(kernel='linear', C=1).fit(X2, y2)
print(int(np.allclose(m1.coef_, m2.coef_, atol=1e-3)))
`}`, 1, 0, 'A correctly classified point far from the margin is not a support vector, so the solution does not change (1 means unchanged).', 'Support vectors'),
      mc('concept', 'Which training points determine a fitted SVM?', [
        ['Only the support vectors: points on or inside the margin', 'Correct.'],
        ['All points equally', 'Points beyond the margin have zero hinge loss and no influence.'],
        ['Only misclassified points', 'Margin points matter too.'],
        ['The class means', 'That is a different classifier.'],
      ], 'Sparse dependence on data.', 'Support vectors'),
      mc('transfer', 'Your linear SVM overfits noisy labels: training accuracy 100%, validation 78%. What should you change?', [
        ['Lower C to allow a wider, softer margin', 'Correct.'],
        ['Raise C', 'That fits the noise harder.'],
        ['Remove scaling', 'Scaling should stay.'],
        ['Use fewer support vectors directly', 'Not a setting; C controls it.'],
      ], 'Smaller C, more regularisation.', 'Tuning C'),
      mc('interpretation', 'An SVM gives a score of 3.2 to one email and 0.1 to another, both classified as spam. What can you say?', [
        ['The first is far from the boundary and the second barely over it, but neither score is a probability', 'Correct.'],
        ['The first is 32 times more likely to be spam', 'Scores are not probabilities.'],
        ['The second is misclassified', 'It is on the spam side.'],
        ['Both have probability 1', 'SVMs give no probabilities without calibration.'],
      ], 'Scores are distances, not probabilities.', 'SVM scores', 3),
    ],
  },
  {
    id: 'ml-u6-6-2',
    title: 'The Kernel Trick',
    core: r`A linear method can draw curved boundaries if the data are first mapped to new features $\phi(x)$. The **kernel trick** avoids computing $\phi$ at all: many algorithms (SVMs, ridge regression, PCA) use the data only through inner products $\phi(x)^\top\phi(z)$, and a **kernel** $k(x,z)$ computes that inner product directly (Boser, Guyon and Vapnik, 1992; Schölkopf and Smola, 2002).

**Example.** For $x\in\mathbb R^2$, $\phi(x)=(x_1^2,\ \sqrt2x_1x_2,\ x_2^2)$ gives $\phi(x)^\top\phi(z)=(x^\top z)^2$. The kernel costs one dot product; the features could be thousands of monomials.

${py`
import numpy as np
phi = lambda v: np.array([v[0] ** 2, np.sqrt(2) * v[0] * v[1], v[1] ** 2])
x, z = np.array([1.0, 2.0]), np.array([3.0, -1.0])
print(round(phi(x) @ phi(z), 6), (x @ z) ** 2)
# Output:
# 1.0 1.0
`}

**Common kernels.**
- Linear: $x^\top z$.
- Polynomial: $(\gamma x^\top z+c)^p$.
- **RBF (Gaussian):** $\exp(-\gamma\lVert x-z\rVert^2)$. Its feature space is infinite-dimensional; it measures similarity that decays with distance. $\gamma$ sets the reach: large $\gamma$, very local, wiggly boundaries (overfitting); small $\gamma$, nearly linear.

${py`
from sklearn.datasets import make_circles
from sklearn.model_selection import cross_val_score
from sklearn.svm import SVC
X, y = make_circles(n_samples=300, noise=0.1, factor=0.4, random_state=0)
for kernel in ('linear', 'rbf'):
    print(kernel, round(cross_val_score(SVC(kernel=kernel), X, y, cv=5).mean(), 2))
for g in (0.01, 1, 1000):
    print(g, round(cross_val_score(SVC(kernel='rbf', gamma=g), X, y, cv=5).mean(), 2))
# Output:
# linear 0.56
# rbf 1.0
# 0.01 0.67
# 1 1.0
# 1000 0.8
`}

**Valid kernels.** A function is a kernel exactly when every kernel matrix $K_{ij}=k(x_i,x_j)$ it produces is symmetric and positive semidefinite (Mercer’s condition). Sums, products and positive multiples of kernels are kernels, so new similarity measures can be built for strings, graphs or molecules.

${py`
import numpy as np
rng = np.random.default_rng(0)
X = rng.normal(size=(30, 3))
sq = ((X[:, None, :] - X[None, :, :]) ** 2).sum(-1)
K = np.exp(-0.5 * sq)
print(np.allclose(K, K.T), np.linalg.eigvalsh(K).min() > -1e-10)
# Output:
# True True
`}

**The representer theorem.** For regularised losses like the SVM’s or ridge’s, the solution can be written as $f(x)=\sum_i\alpha_ik(x_i,x)$: a weighted sum of kernels centred on training points (Kimeldorf and Wahba, 1971). The model has n coefficients, whatever the dimension of the feature space. The cost: an $n\times n$ kernel matrix, which limits kernel methods to tens of thousands of examples without approximations such as random features (Rahimi and Recht, 2007).`,
    terms: [
      ['Feature map φ', 'A mapping of inputs into a (possibly much larger) feature space.'],
      ['Kernel', 'A function computing inner products in a feature space: k(x, z) = φ(x)·φ(z).'],
      ['Kernel matrix (Gram matrix)', 'The n × n matrix of kernel values between all training points.'],
      ['RBF kernel', 'exp(−γ‖x − z‖²), a similarity that decays with distance.'],
      ['Positive semidefinite', 'A symmetric matrix with no negative eigenvalues; the condition for a valid kernel.'],
      ['Representer theorem', 'The solution of many regularised problems is a weighted sum of kernels at the training points.'],
    ],
    math: [
      [r`k(x,z)=\phi(x)^\top\phi(z),\qquad k_\text{RBF}(x,z)=e^{-\gamma\lVert x-z\rVert^2}`, 'Kernels as inner products; the Gaussian kernel.'],
      [r`f(x)=\sum_{i=1}^n\alpha_i\,k(x_i,x)+b`, 'Kernel model, by the representer theorem.'],
    ],
    example: {
      title: 'Kernel ridge regression',
      q: 'Ridge regression in feature space has the solution w = Φᵀα with α = (K + λI)⁻¹y. How is a new point predicted without ever forming Φ?',
      a: r`$\hat f(x)=\phi(x)^\top w=\sum_i\alpha_i\,\phi(x)^\top\phi(x_i)=\sum_i\alpha_i\,k(x,x_i)$. Only kernel values between the new point and the training points are needed. This is kernel ridge regression; with the RBF kernel it is closely related to Gaussian-process regression (topic 6.3).`,
    },
    pitfall: ['A more flexible kernel is always better.', 'An RBF kernel with very large γ makes each training point its own island: the model memorises the data and generalises badly, as the γ = 1000 row shows. Tune γ with C by cross-validation.'],
    extension: ['Kernels beyond vectors', 'String kernels compare DNA or text by shared substrings; graph kernels compare molecules. Any valid similarity can plug into an SVM. This made kernel methods the leading approach for structured data before deep learning.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
x, z = np.array([1.0, 0.0]), np.array([0.0, 1.0])
print(round(np.exp(-0.5 * ((x - z) ** 2).sum()), 4))
`}`, hint: '‖x − z‖² = 2.', num: 0.3679, tol: 0.0001, why: 'exp(−0.5 × 2) = e⁻¹ ≈ 0.3679.' },
      { p: 'The polynomial kernel (x·z + 1)² is evaluated for x = (1, 2) and z = (2, 0). What is its value?', hint: 'x·z = 2.', num: 9, tol: 0, why: '(2 + 1)² = 9.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
X = np.array([[0.0], [1.0], [2.0]])
K = np.exp(-1.0 * (X - X.T) ** 2)
print(round(K.sum(), 4))
`}`, 4.5081, 0.0001, 'Diagonal 1s (3), four entries e⁻¹ and two entries e⁻⁴: 3 + 4(0.3679) + 2(0.0183) ≈ 4.5081.', 'Kernel matrices'),
      nq('application', `What does this print?

${py`
from math import comb
print(comb(100 + 3, 3))
`}`, 176851, 0, 'Explicit polynomial features of degree ≤ 3 in 100 dimensions: C(103, 3) = 176,851 columns; the kernel needs one dot product.', 'Cost of explicit features'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.kernel_ridge import KernelRidge
X = np.linspace(0, 6, 40)[:, None]
y = np.sin(X[:, 0])
m = KernelRidge(kernel='rbf', gamma=1.0, alpha=1e-3).fit(X, y)
print(round(m.predict([[1.5]])[0], 2))
`}`, 1.0, 0.01, 'Kernel ridge regression with an RBF kernel fits the sine curve: sin 1.5 ≈ 1.0.', 'Kernel ridge'),
      mc('concept', 'What does the kernel trick avoid?', [
        ['Computing the feature map explicitly, by computing inner products directly', 'Correct.'],
        ['Fitting any parameters', 'Coefficients α are still fitted.'],
        ['The need for training data', 'Data are needed.'],
        ['Regularisation', 'Kernel methods are regularised.'],
      ], 'Inner products only.', 'The trick'),
      mc('transfer', 'An RBF SVM scores 100% in training and 55% in validation. Which change is most likely to help?', [
        ['Lower γ (and tune C) so each point’s influence reaches further', 'Correct.'],
        ['Raise γ', 'That makes each point more isolated.'],
        ['Switch off feature scaling', 'Scaling matters for RBF.'],
        ['Add noise features', 'That hurts distances.'],
      ], 'Large γ overfits.', 'Tuning γ'),
      mc('interpretation', 'A proposed similarity function gives a kernel matrix with an eigenvalue of −3. What follows?', [
        ['It is not a valid kernel; an SVM using it may fail or behave unpredictably', 'Correct.'],
        ['It is a very strong kernel', 'Negative eigenvalues break the geometry.'],
        ['Rescale it and it becomes valid', 'Rescaling by a positive factor keeps the negative eigenvalue negative.'],
        ['Nothing; any similarity works', 'Mercer’s condition is required.'],
      ], 'Positive semidefiniteness.', 'Valid kernels', 3),
    ],
  },
  {
    id: 'ml-u6-6-3',
    title: 'Gaussian Processes (Introduction)',
    core: r`A **Gaussian process** (GP) is a probability distribution over functions: any finite set of function values $f(x_1),\dots,f(x_n)$ is jointly Gaussian, with mean $m(x)$ (often 0) and covariance given by a **kernel** $k(x,x')$ (Rasmussen and Williams, 2006). The kernel encodes beliefs: an RBF kernel says nearby inputs have similar outputs, and its **length scale** $\ell$ says how near is near.

**Regression.** With noisy observations $y=f(x)+\varepsilon$, $\varepsilon\sim\mathcal N(0,\sigma^2)$, the prediction at a new point $x_*$ is Gaussian with

$$\mu_*=k_*^\top(K+\sigma^2I)^{-1}y,\qquad \sigma_*^2=k(x_*,x_*)-k_*^\top(K+\sigma^2I)^{-1}k_*,$$

where $K$ is the kernel matrix of the training inputs and $k_*$ the kernels between $x_*$ and them. The mean is kernel ridge regression (topic 6.2); the variance is new: **the model says how unsure it is**.

${py`
import numpy as np
def rbf(a, b, ell=1.0):
    return np.exp(-0.5 * (a[:, None] - b[None, :]) ** 2 / ell ** 2)
x = np.array([-2.0, 0.0, 1.0])
y = np.sin(x)
s2 = 1e-4
K = rbf(x, x) + s2 * np.eye(3)
xs = np.array([0.5, 5.0])
ks = rbf(x, xs)
mu = ks.T @ np.linalg.solve(K, y)
var = 1 - np.einsum('ij,ij->j', ks, np.linalg.solve(K, ks))
print(np.round(mu, 3), np.round(np.sqrt(np.maximum(var, 0)), 3))
# Output:
# [0.493 0.   ] [0.171 1.   ]
`}

Between the data (x = 0.5) the prediction is close to sin 0.5 ≈ 0.479, with a small standard deviation. Far away (x = 5) it falls back to the prior: mean 0, standard deviation 1.

**Hyperparameters.** The length scale, signal variance and noise variance are chosen by maximising the **marginal likelihood**, $p(y\mid X,\theta)$, which balances data fit against complexity automatically. scikit-learn’s \`GaussianProcessRegressor\` does this:

${py`
import numpy as np
from sklearn.gaussian_process import GaussianProcessRegressor
from sklearn.gaussian_process.kernels import RBF, WhiteKernel
rng = np.random.default_rng(0)
X = rng.uniform(0, 10, 30)[:, None]
y = np.sin(X[:, 0]) + rng.normal(0, 0.2, 30)
gp = GaussianProcessRegressor(RBF(1.0) + WhiteKernel(0.1), normalize_y=True, random_state=0).fit(X, y)
mu, sd = gp.predict(np.array([[6.5], [15.0]]), return_std=True)
print(round(gp.kernel_.k1.length_scale, 1), round(gp.kernel_.k2.noise_level, 2))
print(round(np.sin(6.5), 2), np.round(mu, 2), np.round(sd, 2))
# Output:
# 0.9 0.08
# 0.22 [0.1  0.27] [0.16 0.53]
`}

The fitted length scale is about 0.9. At x = 6.5, inside the data, the mean (0.10) lies within one standard deviation (0.16) of the true value sin 6.5 ≈ 0.22. At x = 15, far outside the data, the mean drifts back to the average of y and the standard deviation more than triples. Because the kernel includes a \`WhiteKernel\`, these standard deviations include the observation noise.

**Uses.** GPs shine with small data where uncertainty matters: calibration curves in the lab, spatial interpolation (“kriging” in geostatistics), and **Bayesian optimisation**, which chooses the next experiment or hyperparameter setting where the GP is promising or uncertain (Snoek et al., 2012).

**Cost.** Exact GPs invert an $n\times n$ matrix: $O(n^3)$ time. Beyond a few thousand points, sparse or approximate GPs are used.`,
    terms: [
      ['Gaussian process', 'A distribution over functions whose values at any finite set of inputs are jointly Gaussian.'],
      ['Covariance function', 'The kernel of a GP: the covariance between f(x) and f(x′).'],
      ['Length scale', 'How far apart inputs must be before their outputs become nearly independent.'],
      ['Predictive variance', 'The GP’s uncertainty about f at a new input.'],
      ['Marginal likelihood', 'The probability of the observed data under the GP, integrated over functions; used to fit hyperparameters.'],
      ['Bayesian optimisation', 'Choosing evaluations of an expensive function using a GP model of it.'],
    ],
    math: [
      [r`f\sim\mathcal{GP}\big(m(x),k(x,x')\big)`, 'A Gaussian-process prior over functions.'],
      [r`\mu_*=k_*^\top(K+\sigma^2I)^{-1}y,\quad \sigma_*^2=k_{**}-k_*^\top(K+\sigma^2I)^{-1}k_*`, 'GP posterior mean and variance at a new input.'],
    ],
    example: {
      title: 'Where to measure next?',
      q: 'A chemist models reaction yield against temperature with a GP from five experiments. The posterior mean peaks near 70 °C, with small uncertainty; at 95 °C the mean is lower but the standard deviation is very large. Which temperature should the next experiment use?',
      a: r`It depends on the goal. To exploit, test near 70 °C. To learn whether something better exists, test near 95 °C, where the GP is uncertain and the upper end of its interval exceeds the current best. Acquisition functions such as expected improvement weigh both and often pick the uncertain region early on.`,
    },
    pitfall: ['A GP’s error bars are always trustworthy.', 'They are correct only if the kernel’s assumptions hold. An RBF kernel assumes smoothness at one length scale; a function with a sudden jump gets confident but wrong predictions near the jump.'],
    extension: ['Infinitely wide networks', 'A neural network with one hidden layer of random weights becomes a Gaussian process as the layer width goes to infinity (Neal, 1996). This link is a starting point for theories of deep learning.'],
    checks: [
      { p: `What does this print?

${py`
import numpy as np
print(round(np.exp(-0.5 * (1.0 - 3.0) ** 2 / 2.0 ** 2), 3))
`}`, hint: 'Distance 2, length scale 2.', num: 0.607, tol: 0.001, why: 'exp(−0.5) ≈ 0.607.' },
      { p: 'A GP with an RBF kernel (signal variance 1) has one noise-free observation at x = 0. What is the predictive variance at x = 0?', hint: 'The function value there is known exactly.', num: 0, tol: 0, why: 'k(0, 0) − k(0, 0)²/k(0, 0) = 1 − 1 = 0.' },
    ],
    qs: [
      nq('application', `What does this print?

${py`
import numpy as np
k = lambda a, b: np.exp(-0.5 * (a - b) ** 2)
x, y, xs = 0.0, 2.0, 1.0
print(round(k(xs, x) / k(x, x) * y, 3))
`}`, 1.213, 0.001, 'With one noise-free point the posterior mean is k(x*, x)/k(x, x) × y = e^{−0.5} × 2 ≈ 1.213.', 'Posterior mean'),
      nq('application', `What does this print?

${py`
import numpy as np
k = lambda a, b: np.exp(-0.5 * (a - b) ** 2)
x, xs = 0.0, 1.0
print(round(k(xs, xs) - k(xs, x) ** 2 / k(x, x), 3))
`}`, 0.632, 0.001, 'Variance 1 − e^{−1} ≈ 0.632 at distance one length scale from the data.', 'Posterior variance'),
      nq('application', `What does this print?

${py`
import numpy as np
from sklearn.gaussian_process import GaussianProcessRegressor
from sklearn.gaussian_process.kernels import RBF
X = np.array([[0.0], [1.0], [2.0]])
gp = GaussianProcessRegressor(RBF(1.0), optimizer=None).fit(X, np.zeros(3))
_, sd = gp.predict(np.array([[1.0], [10.0]]), return_std=True)
print(round(sd[1], 2))
`}`, 1.0, 0.01, 'Far from the data the GP returns to its prior standard deviation, 1.', 'Reverting to the prior'),
      mc('concept', 'What does a GP provide that ordinary kernel ridge regression does not?', [
        ['A predictive variance at every input, saying how uncertain the prediction is', 'Correct.'],
        ['A different mean prediction', 'The means coincide for matching settings.'],
        ['Faster training', 'Both scale as n³.'],
        ['Classification only', 'GPs do regression too.'],
      ], 'Uncertainty.', 'GP versus kernel ridge'),
      mc('transfer', 'You have 25 costly wind-tunnel runs and want the design with the lowest drag in as few new runs as possible. Which method fits?', [
        ['Bayesian optimisation with a GP model of drag', 'Correct.'],
        ['A deep neural network', 'Too little data.'],
        ['Grid search over all designs', 'Far too many costly runs.'],
        ['k-means clustering', 'Not an optimisation method.'],
      ], 'GPs for small, expensive data.', 'Bayesian optimisation'),
      mc('interpretation', 'A GP’s predicted standard deviation is tiny everywhere, even far from the data. What is the likely cause?', [
        ['A badly fitted kernel, such as a very long length scale or tiny signal variance', 'Correct.'],
        ['The data are perfect', 'Distance from data should still raise uncertainty.'],
        ['GPs always do this', 'A well-fitted GP grows uncertain away from data.'],
        ['Too much noise', 'More noise would raise, not lower, uncertainty.'],
      ], 'Check the hyperparameters.', 'Diagnosing GPs', 3),
    ],
  },
];
