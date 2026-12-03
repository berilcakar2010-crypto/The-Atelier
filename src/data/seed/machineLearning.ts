import type { CourseSpec } from '../build';

/**
 * Machine Learning: learning from data, from the learning problem and
 * features through regression, classification, evaluation, kernels,
 * ensembles, unsupervised learning and neural networks, to responsible use.
 * Brought to the full standard (lesson, guided steps, six questions and a lab
 * game per topic).
 *
 * Scope follows the scikit-learn User Guide and the original papers; wording
 * and code are original. Every algorithm is written once from scratch in
 * NumPy and then compared with scikit-learn. Every code example is run by
 * docs/verification/machine_learning_check.py.
 * Verification: docs/verification/machine-learning.md.
 */
export const machineLearning: CourseSpec = {
  subject: {
    id: 'ml',
    name: 'Machine Learning',
    shortName: 'Machine Learning',
    description: 'Learning from data: the learning problem, features, regression, classification, model evaluation, kernels, ensembles, clustering, dimensionality reduction, neural networks and responsible practice, with small reproducible datasets.',
    level: 'University (upper division)',
    category: 'Computing',
    objectives: [
      'State a learning problem precisely: inputs, targets, loss, and the data used to train, tune and test.',
      'Prepare data and features without leaking information from the test set.',
      'Fit, regularise and diagnose linear models, by formula and by gradient descent.',
      'Build and compare classifiers: logistic regression, k-nearest neighbours, decision trees and naive Bayes.',
      'Evaluate models honestly with cross-validation, confusion matrices, ROC curves and paired comparisons.',
      'Use kernels, margins, ensembles, clustering, PCA and Gaussian mixtures, and know what each assumes.',
      'Train small neural networks with backpropagation and read their training curves.',
      'Recognise unfairness, opacity and privacy risks, and measure them.',
    ],
    scope: 'Ten units: the learning problem; data and features; regression; classification; model evaluation; kernels and margins; ensembles; unsupervised learning; neural networks; responsible machine learning.',
    priorKnowledge: 'Linear Algebra, Multivariable Calculus, probability (AP Statistics or Probability Theory), Programming Fundamentals and Scientific Computing (NumPy). Python 3.10+ with NumPy and scikit-learn.',
    targetProficiency: 'A first university course in machine learning, preparing for Deep Learning, Probabilistic Machine Learning and applied work in any science.',
    weeklyHours: 7,
    emblem: 'gear',
    provenance: 'scope-reference',
    catalog: { facultyId: 'comp', departmentId: 'comp-ai', courseId: 'machine-learning', levels: ['undergraduate', 'advanced-undergraduate'] },
    references: [
      { id: 'ml-ref-sklearn', title: 'scikit-learn User Guide', author: 'scikit-learn developers (scikit-learn.org)', url: 'https://scikit-learn.org/stable/user_guide.html', note: 'Topics cite its section titles.' },
      { id: 'ml-ref-pedregosa', title: 'Scikit-learn: Machine Learning in Python', author: 'F. Pedregosa et al., J. Mach. Learn. Res. 12, 2825–2830 (2011)', url: 'https://jmlr.org/papers/v12/pedregosa11a.html' },
    ],
  },
  courseId: 'ml-c',
  courseTitle: 'Machine Learning',
  courseSummary: 'Ten units on learning from data, each algorithm written from scratch once and then used from a library.',
  units: [
    {
      id: 'ml-u1', code: '1', title: 'The Learning Problem',
      summary: 'Supervised and unsupervised learning, the train/validation/test split, loss functions and the bias–variance trade-off.',
      rationale: 'Every later method is an answer to the same question: how to do well on data you have not seen.',
      objectives: ['Classify a task as regression, classification, clustering or density estimation.', 'Split data so that the test score is an honest estimate.', 'Choose a loss that matches the goal, and know what each loss is minimised by.', 'Explain under- and overfitting through bias and variance.'],
      terms: ['supervised learning', 'unsupervised learning', 'generalisation', 'test set', 'loss function', 'bias–variance trade-off'],
      topics: [
        { t: '1.1|Supervised and Unsupervised Learning', minutes: 45 },
        { t: '1.2|Training, Validation and Test Sets', minutes: 50 },
        { t: '1.3|Loss Functions', minutes: 50 },
        { t: '1.4|The Bias–Variance Trade-off', minutes: 55 },
      ],
    },
    {
      id: 'ml-u2', code: '2', title: 'Data and Features', prereqs: ['ml-u1'],
      summary: 'Exploring a dataset, preprocessing pipelines, engineering features, and handling missing values and scale.',
      rationale: 'Most of the accuracy of a model is decided before the model is chosen.',
      objectives: ['Explore a dataset for class balance, ranges, duplicates and leakage.', 'Fit every preprocessing step on training data only, inside a pipeline.', 'Encode categories and build features that expose structure.', 'Impute missing values and scale features, and know which models need it.'],
      terms: ['exploratory analysis', 'pipeline', 'one-hot encoding', 'feature engineering', 'imputation', 'standardisation'],
      topics: [
        { t: '2.1|Dataset Exploration', minutes: 45 },
        { t: '2.2|Data Preprocessing', minutes: 50 },
        { t: '2.3|Feature Engineering', minutes: 50 },
        { t: '2.4|Missing Data and Scaling', minutes: 50 },
      ],
    },
    {
      id: 'ml-u3', code: '3', title: 'Regression', prereqs: ['ml-u2'],
      summary: 'Linear regression by least squares, gradient descent, ridge and lasso, and polynomial features.',
      rationale: 'Linear regression is the template: a model, a loss, an optimiser and a way to control complexity.',
      objectives: ['Fit linear regression by the normal equations and interpret coefficients.', 'Implement gradient descent and choose a learning rate.', 'Regularise with ridge and lasso and explain their different effects.', 'Diagnose overfitting with polynomial features and validation curves.'],
      terms: ['least squares', 'normal equations', 'gradient descent', 'learning rate', 'ridge', 'lasso'],
      topics: [
        { t: '3.1|Linear Regression', minutes: 55 },
        { t: '3.2|Gradient Descent', minutes: 55 },
        { t: '3.3|Regularisation (Ridge and Lasso)', minutes: 55 },
        { t: '3.4|Polynomial Features and Overfitting', minutes: 50 },
      ],
    },
    {
      id: 'ml-u4', code: '4', title: 'Classification', prereqs: ['ml-u3'],
      summary: 'Logistic regression, k-nearest neighbours, decision trees and naive Bayes.',
      rationale: 'Four classifiers with four different ideas of what “similar” means.',
      objectives: ['Fit logistic regression and read its probabilities and coefficients.', 'Use k-nearest neighbours and choose k.', 'Grow and prune a decision tree using impurity.', 'Apply naive Bayes and explain its independence assumption.'],
      terms: ['sigmoid', 'cross-entropy', 'decision boundary', 'Gini impurity', 'information gain', 'conditional independence'],
      topics: [
        { t: '4.1|Logistic Regression', minutes: 55 },
        { t: '4.2|k-Nearest Neighbours', minutes: 45 },
        { t: '4.3|Decision Trees', minutes: 55 },
        { t: '4.4|Naive Bayes', minutes: 45 },
      ],
    },
    {
      id: 'ml-u5', code: '5', title: 'Model Evaluation', prereqs: ['ml-u4'],
      summary: 'Cross-validation, confusion matrices, precision and recall, ROC curves and comparing models.',
      rationale: 'A model is only as good as the evidence that it works.',
      objectives: ['Estimate performance with k-fold and stratified cross-validation, and tune without leakage.', 'Compute precision, recall, F1 and specificity from a confusion matrix.', 'Draw a ROC curve and interpret its area.', 'Compare two models with a paired test and a baseline.'],
      terms: ['k-fold cross-validation', 'confusion matrix', 'precision', 'recall', 'ROC curve', 'AUC'],
      topics: [
        { t: '5.1|Cross-Validation', minutes: 50 },
        { t: '5.2|Confusion Matrix, Precision and Recall', minutes: 55 },
        { t: '5.3|ROC Curves', minutes: 50 },
        { t: '5.4|Model Comparison', minutes: 50 },
      ],
    },
    {
      id: 'ml-u6', code: '6', title: 'Kernels and Margins', prereqs: ['ml-u5'],
      summary: 'Support vector machines, the kernel trick and an introduction to Gaussian processes.',
      rationale: 'Kernels let linear methods draw curved boundaries without ever computing the curved features.',
      objectives: ['Explain the maximum-margin classifier and the role of C.', 'Use kernels to fit nonlinear boundaries and check a kernel matrix.', 'Fit a Gaussian process and read its predictive uncertainty.'],
      terms: ['margin', 'support vector', 'hinge loss', 'kernel', 'RBF kernel', 'Gaussian process'],
      topics: [
        { t: '6.1|Support Vector Machines', minutes: 55 },
        { t: '6.2|The Kernel Trick', minutes: 50 },
        { t: '6.3|Gaussian Processes (Introduction)', minutes: 55 },
      ],
    },
    {
      id: 'ml-u7', code: '7', title: 'Ensembles', prereqs: ['ml-u4'],
      summary: 'Bagging and random forests, and boosting.',
      rationale: 'Many weak or unstable models, combined well, beat one careful model on most tabular data.',
      objectives: ['Explain why averaging reduces variance, and use out-of-bag estimates.', 'Fit random forests and read feature importances with care.', 'Explain how boosting fits residuals and why its learning rate matters.'],
      terms: ['bootstrap', 'bagging', 'random forest', 'out-of-bag error', 'boosting', 'shrinkage'],
      topics: [
        { t: '7.1|Bagging and Random Forests', minutes: 55 },
        { t: '7.2|Boosting', minutes: 55 },
      ],
    },
    {
      id: 'ml-u8', code: '8', title: 'Unsupervised Learning', prereqs: ['ml-u5'],
      summary: 'k-means, hierarchical clustering, Gaussian mixtures with EM, and principal component analysis.',
      rationale: 'Most data have no labels. Finding structure in them is a different problem with its own pitfalls.',
      objectives: ['Run k-means, choose k and know its assumptions.', 'Build and cut a dendrogram with different linkages.', 'Fit a Gaussian mixture by expectation–maximisation.', 'Reduce dimension with PCA and read explained variance.'],
      terms: ['k-means', 'inertia', 'dendrogram', 'linkage', 'expectation–maximisation', 'principal component'],
      topics: [
        { t: '8.1|k-Means Clustering', minutes: 50 },
        { t: '8.2|Hierarchical Clustering', minutes: 45 },
        { t: '8.3|Gaussian Mixtures and EM', minutes: 55 },
        { t: '8.4|Principal Component Analysis', minutes: 55 },
      ],
    },
    {
      id: 'ml-u9', code: '9', title: 'Neural Networks', prereqs: ['ml-u4'],
      summary: 'The perceptron, multilayer networks, backpropagation and training dynamics.',
      rationale: 'Neural networks are logistic regressions stacked and trained together; understanding a small one explains the large ones.',
      objectives: ['Train a perceptron and state when it converges.', 'Explain why hidden layers with nonlinearities are needed.', 'Derive and implement backpropagation, and check it numerically.', 'Read loss curves and fix bad learning rates, initialisation and overfitting.'],
      terms: ['perceptron', 'activation function', 'hidden layer', 'backpropagation', 'gradient check', 'early stopping'],
      topics: [
        { t: '9.1|The Perceptron', minutes: 45 },
        { t: '9.2|Multilayer Networks', minutes: 50 },
        { t: '9.3|Backpropagation', minutes: 60 },
        { t: '9.4|Training Dynamics', minutes: 55 },
      ],
    },
    {
      id: 'ml-u10', code: '10', title: 'Responsible Machine Learning', prereqs: ['ml-u5'],
      summary: 'Fairness, interpretability, and data ethics and privacy.',
      rationale: 'A model that is accurate on average can still be unfair, opaque or harmful to the people in its data.',
      objectives: ['Measure group fairness and explain why criteria can conflict.', 'Explain a model with permutation importance and partial dependence, and know their limits.', 'Protect privacy with consent, minimisation and differential privacy.'],
      terms: ['demographic parity', 'equalised odds', 'calibration', 'permutation importance', 'partial dependence', 'differential privacy'],
      topics: [
        { t: '10.1|Fairness', minutes: 50 },
        { t: '10.2|Interpretability', minutes: 50 },
        { t: '10.3|Data Ethics and Privacy', minutes: 50 },
      ],
    },
  ],
};
