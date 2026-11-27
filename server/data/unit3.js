// Data file for Unit 3: Advanced Predictive Analysis (100 MCQs)
// Sections:
// Section A: Time Series Analysis & Forecasting (Q1–Q14)
// Section B: Ensemble Methods (Bagging & Boosting) (Q15–Q28)
// Section C: Deep Learning for Predictive Analysis (Q29–Q45)
// Section D: Model Interpretability & Explainability (XAI) (Q46–Q54)
// Section E: Textual Data & Sentiment Analysis (NLP) (Q55–Q67)
// Section F: Ethical, Governance & Privacy Considerations (Q68–Q84)
// Section G: Anomaly Detection & Unsupervised Learning (Q85–Q100)
// + University Exam High-Yield Revision Sheet

const unit3Sections = [
  {
    "id": "A",
    "title": "Section A: Time Series Analysis & Forecasting",
    "description": "Time series data, trend, seasonality, noise, moving average, stationarity, differencing, autocorrelation, ARIMA(p,d,q), and forecasting applications.",
    "count": 14,
    "range": "Q1 - Q14",
    "color": "#6366f1"
  },
  {
    "id": "B",
    "title": "Section B: Ensemble Methods (Bagging & Boosting)",
    "description": "Ensemble learning, Bootstrap Aggregating, variance reduction, independent training, Random Forest, sequential boosting, error correction, AdaBoost, Gradient Boosting, majority voting, and learning rate.",
    "count": 14,
    "range": "Q15 - Q28",
    "color": "#8b5cf6"
  },
  {
    "id": "C",
    "title": "Section C: Deep Learning for Predictive Analysis",
    "description": "Artificial Neural Networks, artificial neurons, weighted sum and bias, activation functions (Sigmoid, ReLU), input/hidden/output layers, backpropagation, gradient descent, and training epochs.",
    "count": 17,
    "range": "Q29 - Q45",
    "color": "#ec4899"
  },
  {
    "id": "D",
    "title": "Section D: Model Interpretability & Explainability (XAI)",
    "description": "Model interpretability, Explainable AI (XAI), SHAP (game theory feature attribution), LIME (local approximations), feature importance, and black-box vs interpretable models.",
    "count": 9,
    "range": "Q46 - Q54",
    "color": "#06b6d4"
  },
  {
    "id": "E",
    "title": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "description": "Natural Language Processing, opinion and polarity mining, sentiment classification, tokenization, stop words removal, stemming vs lemmatization, Bag of Words, and TF-IDF weighting.",
    "count": 13,
    "range": "Q55 - Q67",
    "color": "#10b981"
  },
  {
    "id": "F",
    "title": "Section F: Ethical, Governance & Privacy Considerations",
    "description": "Regulatory frameworks (GDPR, CCPA), data subject rights, data minimization, algorithmic bias and fairness, transparency, anonymization vs pseudonymization, differential privacy, and federated learning.",
    "count": 17,
    "range": "Q68 - Q84",
    "color": "#f59e0b"
  },
  {
    "id": "G",
    "title": "Section G: Anomaly Detection & Unsupervised Learning",
    "description": "Anomaly detection paradigms, point anomalies, contextual anomalies, collective anomalies, Isolation Forest, One-Class SVM, DBSCAN density-based clustering, noise classification, and rare-event evaluation metrics.",
    "count": 16,
    "range": "Q85 - Q100",
    "color": "#ef4444"
  }
];

const unit3RevisionSheet = [
  {
    "topic": "Time Series Data",
    "keyPoint": "Sequential observations collected chronologically at successive, uniform time intervals."
  },
  {
    "topic": "Time Series Components",
    "keyPoint": "Decomposed into Trend (T), Seasonality (S), Cyclical movements (C), and Irregular Noise (I)."
  },
  {
    "topic": "Trend vs Seasonality",
    "keyPoint": "Trend is long-term persistent upward/downward direction; Seasonality is periodic repeating patterns at fixed calendar intervals."
  },
  {
    "topic": "Moving Average",
    "keyPoint": "Smooths noise and predicts future values by averaging observations over a rolling past window: MA_t = (1/k) * sum(Y_{t-i})."
  },
  {
    "topic": "Stationarity & Differencing",
    "keyPoint": "Stationary series have constant mean, variance, and autocovariance over time; Differencing (Delta Y_t = Y_t - Y_{t-1}) stabilizes the mean."
  },
  {
    "topic": "ARIMA(p, d, q)",
    "keyPoint": "AutoRegressive Integrated Moving Average: p = AR lag order, d = degree of differencing, q = MA lag error order."
  },
  {
    "topic": "Bagging vs Boosting",
    "keyPoint": "Bagging trains base learners independently in parallel on bootstrap samples to reduce variance; Boosting trains learners sequentially to correct residual errors and reduce bias."
  },
  {
    "topic": "Random Forest",
    "keyPoint": "Ensemble of decorrelated decision trees using bagging and random feature subspaces; uses majority voting for classification."
  },
  {
    "topic": "Boosting & Learning Rate",
    "keyPoint": "Sequential error reduction (AdaBoost, Gradient Boosting, XGBoost); shrinkage/learning rate (eta) scales the contribution of each new weak learner."
  },
  {
    "topic": "Artificial Neuron",
    "keyPoint": "Basic ANN computational unit calculating weighted sum plus bias: z = sum(w_i * x_i) + b, followed by non-linear activation y = f(z)."
  },
  {
    "topic": "Activation Functions",
    "keyPoint": "Introduce non-linearity; Sigmoid outputs in (0, 1) for probabilities; ReLU f(x) = max(0, x) prevents vanishing gradients in hidden layers."
  },
  {
    "topic": "Backpropagation & Gradient Descent",
    "keyPoint": "Backpropagation calculates loss gradients layer-by-layer using the chain rule; Gradient Descent updates weights: w_new = w_old - eta * grad L(w)."
  },
  {
    "topic": "Deep Learning Epoch",
    "keyPoint": "One complete training pass through the entire dataset; popular frameworks include TensorFlow, PyTorch, and Keras."
  },
  {
    "topic": "Explainable AI (XAI)",
    "keyPoint": "Frameworks enabling humans to understand, interpret, and trust black-box machine learning decisions."
  },
  {
    "topic": "SHAP vs LIME",
    "keyPoint": "SHAP computes fair feature attribution based on cooperative game theory (Shapley values); LIME fits a local interpretable surrogate model around a specific prediction."
  },
  {
    "topic": "Interpretability Trade-off",
    "keyPoint": "Simple decision trees and linear models are intrinsically interpretable; deep neural networks and complex ensembles are opaque black-box models."
  },
  {
    "topic": "NLP Sentiment Analysis",
    "keyPoint": "Extracts subjective opinions, emotions, and polarity (positive, negative, neutral) from unstructured text."
  },
  {
    "topic": "Tokenization & Stop Words",
    "keyPoint": "Tokenization splits sentences into words/tokens; Stop words (e.g. 'the', 'is') are non-informative common words filtered out during preprocessing."
  },
  {
    "topic": "Stemming vs Lemmatization",
    "keyPoint": "Stemming chops word affixes to a crude root-like stem; Lemmatization uses morphological vocabularies to return the true dictionary base form (lemma)."
  },
  {
    "topic": "Bag of Words vs TF-IDF",
    "keyPoint": "Bag of Words counts raw word frequency; TF-IDF penalizes universally frequent words: TF(t,d) * log(N / df(t)), highlighting discriminative terms."
  },
  {
    "topic": "GDPR vs CCPA",
    "keyPoint": "GDPR (European Union) and CCPA (California, USA) protect consumer privacy and grant rights to access, rectify, and delete personal data."
  },
  {
    "topic": "Data Minimization",
    "keyPoint": "Core privacy principle requiring organizations to collect strictly what is adequate and necessary for the stated prediction purpose."
  },
  {
    "topic": "Anonymization vs Pseudonymization",
    "keyPoint": "Anonymization permanently and irreversibly destroys identity links; Pseudonymization replaces direct identifiers with artificial keys/pseudonyms."
  },
  {
    "topic": "Differential Privacy",
    "keyPoint": "Adds mathematically calibrated statistical noise (e.g. Laplace/Gaussian) to query outputs, guaranteeing plausible deniability for individuals."
  },
  {
    "topic": "Federated Learning",
    "keyPoint": "Trains decentralized machine learning models directly on edge devices/silos without transmitting or centralizing raw private data."
  },
  {
    "topic": "Responsible AI & Algorithmic Bias",
    "keyPoint": "Mitigating bias from training data, ensuring fairness across demographic groups, algorithmic transparency, and ethical accountability."
  },
  {
    "topic": "Anomaly Detection Types",
    "keyPoint": "Point Anomaly (single extreme value), Contextual Anomaly (unusual only in specific context like winter heat), Collective Anomaly (anomalous sequence/cluster)."
  },
  {
    "topic": "Isolation Forest",
    "keyPoint": "Unsupervised algorithm isolating anomalies using random recursive hyperplane splits; anomalies require fewer splits and have shorter tree paths."
  },
  {
    "topic": "One-Class SVM",
    "keyPoint": "Learns a tight non-linear support vector decision boundary enclosing the bulk of normal training data; outliers fall outside."
  },
  {
    "topic": "DBSCAN Clustering",
    "keyPoint": "Density-Based Spatial Clustering of Applications with Noise; uses eps (neighborhood radius) and min_samples to discover arbitrary cluster shapes and tag sparse points as noise (-1)."
  },
  {
    "topic": "Anomaly Evaluation Metrics",
    "keyPoint": "Extreme class imbalance invalidates raw accuracy; Precision, Recall, and F1-score: 2PR / (P + R) provide rigorous evaluation."
  },
  {
    "topic": "False Positive in Anomaly Detection",
    "keyPoint": "When normal, benign behavior is erroneously flagged as an anomaly or intrusion (Type I error)."
  }
];

const unit3Questions = [
  {
    "id": 1,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "What is time series data?",
    "options": {
      "A": "Data collected randomly",
      "B": "Data collected at successive time intervals",
      "C": "Data without timestamps",
      "D": "Only categorical data"
    },
    "correctAnswer": "B",
    "explanation": "Time series data consists of observations recorded sequentially over successive, chronological time intervals (e.g., hourly, daily, monthly).",
    "distractors": {
      "A": "Randomly collected cross-sectional data lacks chronological sequence.",
      "C": "Time series data inherently requires timestamps or explicit chronological sequence ordering.",
      "D": "Time series data frequently consists of continuous numerical measurements (e.g. prices, temperatures, sales) rather than only categorical values."
    },
    "keyTakeaway": "Time Series Data = Chronologically ordered observations recorded at successive, uniform time intervals.",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "Fundamentals"
    ]
  },
  {
    "id": 2,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "Which of the following is an example of time series forecasting?",
    "options": {
      "A": "Predicting a person's gender",
      "B": "Predicting next month's sales",
      "C": "Grouping customers",
      "D": "Detecting duplicate records"
    },
    "correctAnswer": "B",
    "explanation": "Predicting next month's sales utilizes past sequential sales records across historical time steps to project future values along a temporal timeline.",
    "distractors": {
      "A": "Predicting gender is a standard binary classification problem on tabular cross-sectional data.",
      "C": "Grouping customers is an unsupervised clustering task.",
      "D": "Detecting duplicate records is a data cleaning/deduplication task."
    },
    "keyTakeaway": "Time series forecasting uses past sequential historical patterns to predict future values along a time horizon.",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "Forecasting",
      "Applications"
    ]
  },
  {
    "id": 3,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "Which of the following is NOT a major component of time series data?",
    "options": {
      "A": "Trend",
      "B": "Seasonality",
      "C": "Noise",
      "D": "Encoding"
    },
    "correctAnswer": "D",
    "explanation": "The classical components of time series decomposition are Trend (T), Seasonality (S), Cyclical variations (C), and Irregular Noise/Residuals (I). Encoding is a feature engineering technique, not a time series component.",
    "distractors": {
      "A": "Trend represents long-term upward or downward movement.",
      "B": "Seasonality represents recurring fluctuations at fixed intervals.",
      "C": "Noise represents residual irregular or random fluctuations."
    },
    "keyTakeaway": "Core time series decomposition components = Trend, Seasonality, Cyclical, and Noise (Irregularity).",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "Decomposition",
      "Components"
    ]
  },
  {
    "id": 4,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "Trend in time series refers to:",
    "options": {
      "A": "Random fluctuations",
      "B": "Long-term upward or downward movement",
      "C": "Repeated patterns within a year",
      "D": "Missing values"
    },
    "correctAnswer": "B",
    "explanation": "Trend characterizes the persistent, underlying long-term progression (growth, decline, or stagnation) observed across an extended duration of time.",
    "distractors": {
      "A": "Random fluctuations represent the noise/irregular component.",
      "C": "Repeated patterns within fixed calendar intervals represent seasonality.",
      "D": "Missing values are data anomalies or gaps, not a systematic time series component."
    },
    "keyTakeaway": "Trend = Long-term persistent upward or downward directional movement over time.",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "Trend"
    ]
  },
  {
    "id": 5,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "Seasonality refers to:",
    "options": {
      "A": "Random changes",
      "B": "Repeating patterns at fixed intervals",
      "C": "Long-term growth only",
      "D": "Data preprocessing"
    },
    "correctAnswer": "B",
    "explanation": "Seasonality represents periodic, repetitive, and predictable oscillations that repeat at constant, known intervals (e.g., daily spikes, quarterly surges, annual holidays).",
    "distractors": {
      "A": "Random irregular changes are categorized as white noise.",
      "C": "Long-term directional growth is the trend component.",
      "D": "Data preprocessing is data wrangling, not an intrinsic time series property."
    },
    "keyTakeaway": "Seasonality = Predictable patterns that repeat at fixed, regular calendar or temporal intervals.",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "Seasonality"
    ]
  },
  {
    "id": 6,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "Which component represents unpredictable random fluctuations?",
    "options": {
      "A": "Trend",
      "B": "Seasonality",
      "C": "Noise",
      "D": "Cyclic trend"
    },
    "correctAnswer": "C",
    "explanation": "Noise (also called the irregular, random, or residual component) encompasses erratic, non-systematic variations that cannot be explained by trend or seasonal cycles.",
    "distractors": {
      "A": "Trend represents structured long-term directional movement.",
      "B": "Seasonality represents deterministic repeating oscillations.",
      "D": "Cyclic variations are long-term wave-like macroeconomic shifts without fixed periodicity."
    },
    "keyTakeaway": "Noise/Residuals = Unpredictable, random, non-systematic variations in a time series.",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "Noise",
      "Components"
    ]
  },
  {
    "id": 7,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "A company's sales increase every December due to festivals. This is an example of:",
    "options": {
      "A": "Noise",
      "B": "Seasonality",
      "C": "Missing data",
      "D": "Anomaly"
    },
    "correctAnswer": "B",
    "explanation": "An annual, periodic sales surge occurring consistently in the exact same month (December) due to holidays or festivals is a classic illustration of seasonality.",
    "distractors": {
      "A": "Noise is unpredictable and erratic; December holiday demand is highly predictable and recurrent.",
      "C": "Missing data indicates lost or unrecorded values.",
      "D": "An anomaly is an isolated unexpected event; a recurring annual holiday spike is an expected seasonal pattern."
    },
    "keyTakeaway": "Predictable periodic surges tied to calendar events (like December holidays) exemplify seasonality.",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "Seasonality",
      "Applications"
    ]
  },
  {
    "id": 8,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "Which method predicts future values using the average of previous observations?",
    "options": {
      "A": "Moving Average",
      "B": "One-Hot Encoding",
      "C": "Random Forest",
      "D": "DBSCAN"
    },
    "correctAnswer": "A",
    "explanation": "The Moving Average (MA) method calculates the arithmetic mean of observations over a rolling window of recent time steps to smooth out noise and forecast the next period.",
    "distractors": {
      "B": "One-Hot Encoding transforms categorical text variables into binary numeric columns.",
      "C": "Random Forest is a decision tree ensemble algorithm.",
      "D": "DBSCAN is a density-based spatial clustering algorithm."
    },
    "keyTakeaway": "Moving Average (MA) forecasts future values by averaging observations over a defined past window: MA_t = (1/k) * sum(Y_{t-i}).",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "Moving Average",
      "Formulas"
    ]
  },
  {
    "id": 9,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "A stationary time series generally has:",
    "options": {
      "A": "Constant statistical properties over time",
      "B": "Continuously increasing mean",
      "C": "Continuously increasing variance",
      "D": "No observations"
    },
    "correctAnswer": "A",
    "explanation": "A stationary time series has statistical properties—such as mean, variance, and autocovariance—that remain constant and invariant over time.",
    "distractors": {
      "B": "An increasing mean indicates a trend, meaning the series is non-stationary.",
      "C": "An increasing variance indicates heteroscedasticity, violating stationarity.",
      "D": "Stationarity requires observations with stable statistical distributions over time."
    },
    "keyTakeaway": "Stationary Series = Invariant statistical properties over time (constant mean, constant variance, autocovariance dependent only on lag).",
    "difficulty": "Moderate",
    "tags": [
      "Time Series",
      "Stationarity"
    ]
  },
  {
    "id": 10,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "Which technique is commonly used to make a time series more stationary?",
    "options": {
      "A": "Differencing",
      "B": "One-Hot Encoding",
      "C": "Oversampling",
      "D": "Label Encoding"
    },
    "correctAnswer": "A",
    "explanation": "Differencing (calculating Delta Y_t = Y_t - Y_{t-1}) removes underlying trends and seasonal patterns, stabilizing the series mean and yielding a stationary series.",
    "distractors": {
      "B": "One-Hot Encoding is for categorical feature transformation.",
      "C": "Oversampling handles imbalanced classification datasets (e.g. SMOTE).",
      "D": "Label Encoding assigns integers to categorical labels."
    },
    "keyTakeaway": "Differencing (Delta Y_t = Y_t - Y_{t-1}) stabilizes the mean by eliminating trends and non-stationarity.",
    "difficulty": "Moderate",
    "tags": [
      "Time Series",
      "Differencing",
      "Stationarity"
    ]
  },
  {
    "id": 11,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "Autocorrelation measures:",
    "options": {
      "A": "Relationship between two unrelated datasets",
      "B": "Relationship between observations of the same series at different time lags",
      "C": "Number of missing values",
      "D": "Classification accuracy"
    },
    "correctAnswer": "B",
    "explanation": "Autocorrelation (serial correlation) measures the linear correlation between observations of the same variable at successive points in time separated by a lag k: Corr(Y_t, Y_{t-k}).",
    "distractors": {
      "A": "Correlation between two distinct datasets is cross-correlation.",
      "C": "Missing values are detected via null checks, not autocorrelation.",
      "D": "Classification accuracy measures model correctness against ground truth."
    },
    "keyTakeaway": "Autocorrelation = Correlation of a time series with a lagged version of itself: Corr(Y_t, Y_{t-k}).",
    "difficulty": "Moderate",
    "tags": [
      "Time Series",
      "Autocorrelation"
    ]
  },
  {
    "id": 12,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "ARIMA stands for:",
    "options": {
      "A": "Auto Regression Integrated Moving Average",
      "B": "Automatic Regression Internal Model Analysis",
      "C": "Advanced Random Integrated Model Algorithm",
      "D": "Auto Regressive Information Machine Analysis"
    },
    "correctAnswer": "A",
    "explanation": "ARIMA stands for Auto-Regressive Integrated Moving Average, combining autoregression (AR), differencing for stationarity (I), and moving average error lags (MA).",
    "distractors": {
      "B": "Incorrect expansion.",
      "C": "Incorrect expansion.",
      "D": "Incorrect expansion."
    },
    "keyTakeaway": "ARIMA = AutoRegressive Integrated Moving Average.",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "ARIMA",
      "Nomenclature"
    ]
  },
  {
    "id": 13,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "In ARIMA(p, d, q), what does 'd' represent?",
    "options": {
      "A": "Number of predictors",
      "B": "Degree/order of differencing",
      "C": "Number of classes",
      "D": "Data size"
    },
    "correctAnswer": "B",
    "explanation": "In ARIMA(p, d, q), 'p' represents the order of autoregression (AR), 'd' represents the degree/order of differencing needed to make the series stationary, and 'q' represents the order of moving average (MA).",
    "distractors": {
      "A": "The number of autoregressive lag terms is p, not d.",
      "C": "ARIMA is an unsupervised/time-series forecasting model for continuous variables, not multi-class classification.",
      "D": "Data size refers to sample count N."
    },
    "keyTakeaway": "In ARIMA(p, d, q): p = AR order, d = differencing degree, q = MA order.",
    "difficulty": "Moderate",
    "tags": [
      "Time Series",
      "ARIMA",
      "Parameters"
    ]
  },
  {
    "id": 14,
    "sectionId": "A",
    "sectionTitle": "Section A: Time Series Analysis & Forecasting",
    "question": "Which of the following is a common application of time series forecasting?",
    "options": {
      "A": "Weather forecasting",
      "B": "Sales forecasting",
      "C": "Stock-price analysis",
      "D": "All of the above"
    },
    "correctAnswer": "D",
    "explanation": "Time series forecasting is applied across diverse domains including meteorology (weather/temperature forecasts), retail/supply chain (demand & sales projections), and financial markets (stock price & volatility analysis).",
    "distractors": {
      "A": "Weather forecasting is a valid time series application, but so are B and C.",
      "B": "Sales forecasting is a prominent time series application, but so are A and C.",
      "C": "Financial asset pricing is a time series application, making 'All of the above' correct."
    },
    "keyTakeaway": "Time series forecasting is ubiquitous across weather, retail sales, demand forecasting, and financial market modeling.",
    "difficulty": "Easy",
    "tags": [
      "Time Series",
      "Applications"
    ]
  },
  {
    "id": 15,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Ensemble learning combines:",
    "options": {
      "A": "Multiple models to improve prediction",
      "B": "Only one model",
      "C": "Only datasets",
      "D": "Only features"
    },
    "correctAnswer": "A",
    "explanation": "Ensemble learning strategically trains and combines multiple base machine learning models (e.g. decision trees) to achieve superior predictive accuracy, robustness, and generalization than any individual constituent model.",
    "distractors": {
      "B": "Using a single model is standard standalone learning, not an ensemble.",
      "C": "Ensembles combine models, not simply multiple raw datasets.",
      "D": "Combining features is feature engineering or dimensionality manipulation."
    },
    "keyTakeaway": "Ensemble Learning = Aggregating multiple base models to produce a stronger, more generalized predictor.",
    "difficulty": "Easy",
    "tags": [
      "Ensemble",
      "Fundamentals"
    ]
  },
  {
    "id": 16,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Bagging stands for:",
    "options": {
      "A": "Bootstrap Aggregating",
      "B": "Binary Aggregation",
      "C": "Basic Algorithm Generation",
      "D": "Boosted Aggregation"
    },
    "correctAnswer": "A",
    "explanation": "Bagging is a portmanteau for Bootstrap Aggregating, an ensemble technique introduced by Leo Breiman in 1996.",
    "distractors": {
      "B": "Incorrect nomenclature.",
      "C": "Incorrect nomenclature.",
      "D": "Incorrect nomenclature."
    },
    "keyTakeaway": "Bagging = Bootstrap Aggregating (Bootstrap sampling + model aggregation).",
    "difficulty": "Easy",
    "tags": [
      "Bagging",
      "Nomenclature"
    ]
  },
  {
    "id": 17,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Bagging primarily helps reduce:",
    "options": {
      "A": "Bias",
      "B": "Variance",
      "C": "Number of features",
      "D": "Dataset size"
    },
    "correctAnswer": "B",
    "explanation": "Bagging trains multiple deep, high-variance base learners (e.g., unpruned decision trees) on different bootstrap samples and averages their outputs, which significantly reduces model variance without increasing bias.",
    "distractors": {
      "A": "Boosting primarily reduces bias; Bagging reduces variance.",
      "C": "Dimensionality reduction techniques (e.g. PCA) reduce features, not bagging.",
      "D": "Bagging does not reduce dataset size; each bootstrap sample has the same size N as the original dataset."
    },
    "keyTakeaway": "Bagging primarily reduces variance (stabilizing unstable high-variance models); Boosting primarily reduces bias.",
    "difficulty": "Moderate",
    "tags": [
      "Bagging",
      "Variance",
      "Bias-Variance Tradeoff"
    ]
  },
  {
    "id": 18,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "In bagging, models are generally trained:",
    "options": {
      "A": "Sequentially",
      "B": "Independently and often in parallel",
      "C": "Without data",
      "D": "Only after testing"
    },
    "correctAnswer": "B",
    "explanation": "Because each bootstrap sample is drawn independently from the training data, all base models in bagging can be trained completely independently and in parallel across multiple CPU/GPU cores.",
    "distractors": {
      "A": "Sequential training is the hallmark of boosting, where each learner depends on previous errors.",
      "C": "All supervised models require training data.",
      "D": "Models must be trained before testing, not after."
    },
    "keyTakeaway": "Bagging models are trained independently in parallel; Boosting models are trained sequentially in stages.",
    "difficulty": "Easy",
    "tags": [
      "Bagging",
      "Parallelism",
      "Training"
    ]
  },
  {
    "id": 19,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Bootstrap sampling means:",
    "options": {
      "A": "Sampling without replacement",
      "B": "Sampling with replacement",
      "C": "Removing all duplicate records",
      "D": "Selecting only minority samples"
    },
    "correctAnswer": "B",
    "explanation": "Bootstrap sampling involves drawing N random samples from a dataset of size N with replacement, meaning an individual observation can appear multiple times in a bootstrap sample, while ~36.8% remain out-of-bag (OOB).",
    "distractors": {
      "A": "Sampling without replacement preserves unique instances without repetition (like standard cross-validation).",
      "C": "Bootstrap sampling naturally introduces duplicates due to replacement.",
      "D": "Selecting minority samples is targeted oversampling, not uniform bootstrapping."
    },
    "keyTakeaway": "Bootstrap Sampling = Random sampling of N observations with replacement from the training set.",
    "difficulty": "Easy",
    "tags": [
      "Bagging",
      "Bootstrap",
      "Sampling"
    ]
  },
  {
    "id": 20,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Which algorithm is a popular example of bagging?",
    "options": {
      "A": "Random Forest",
      "B": "Linear Regression",
      "C": "Logistic Regression",
      "D": "K-Means"
    },
    "correctAnswer": "A",
    "explanation": "Random Forest is the premier example of bagging: it creates an ensemble of decorrelated decision trees, each trained on a bootstrap sample of data with randomized feature subspace selection at each node split.",
    "distractors": {
      "B": "Linear Regression is a single parametric model.",
      "C": "Logistic Regression is a single linear classification model.",
      "D": "K-Means is an unsupervised clustering algorithm."
    },
    "keyTakeaway": "Random Forest is the classic, most widely used bagging algorithm.",
    "difficulty": "Easy",
    "tags": [
      "Random Forest",
      "Bagging",
      "Algorithms"
    ]
  },
  {
    "id": 21,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Boosting builds models:",
    "options": {
      "A": "Independently",
      "B": "Sequentially",
      "C": "Without training data",
      "D": "Randomly without considering previous models"
    },
    "correctAnswer": "B",
    "explanation": "Boosting trains base learners sequentially in iterative rounds, where each successive learner explicitly focuses on correcting the errors and misclassifications produced by prior learners.",
    "distractors": {
      "A": "Independent model training is characteristic of bagging.",
      "C": "Training requires data to compute residuals and misclassifications.",
      "D": "Boosting explicitly depends on the performance of previous models."
    },
    "keyTakeaway": "Boosting = Sequential model training where each new learner corrects errors of previous models.",
    "difficulty": "Easy",
    "tags": [
      "Boosting",
      "Sequential Learning"
    ]
  },
  {
    "id": 22,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Boosting primarily focuses on:",
    "options": {
      "A": "Improving previous model errors",
      "B": "Removing all features",
      "C": "Increasing missing values",
      "D": "Reducing dataset size only"
    },
    "correctAnswer": "A",
    "explanation": "Boosting converts weak learners into a strong learner by iteratively updating instance weights or fitting residual errors, systematically minimizing training errors made by predecessor models.",
    "distractors": {
      "B": "Boosting uses the feature space to make predictions; it does not remove all features.",
      "C": "Boosting has nothing to do with generating missing values.",
      "D": "Boosting utilizes the full dataset, reweighting instances rather than discarding them."
    },
    "keyTakeaway": "Boosting iteratively reduces bias by targeting and correcting residual prediction errors.",
    "difficulty": "Easy",
    "tags": [
      "Boosting",
      "Error Correction"
    ]
  },
  {
    "id": 23,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Which of the following is a boosting algorithm?",
    "options": {
      "A": "AdaBoost",
      "B": "Random Forest",
      "C": "K-Means",
      "D": "PCA"
    },
    "correctAnswer": "A",
    "explanation": "AdaBoost (Adaptive Boosting) is the foundational boosting algorithm, adapting sample weights in each iteration so subsequent learners prioritize misclassified instances.",
    "distractors": {
      "B": "Random Forest is a bagging ensemble algorithm.",
      "C": "K-Means is an unsupervised clustering algorithm.",
      "D": "PCA is an unsupervised dimensionality reduction technique."
    },
    "keyTakeaway": "AdaBoost (Adaptive Boosting) is a classic boosting algorithm.",
    "difficulty": "Easy",
    "tags": [
      "AdaBoost",
      "Boosting",
      "Algorithms"
    ]
  },
  {
    "id": 24,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Gradient Boosting builds new learners to:",
    "options": {
      "A": "Correct or reduce residual errors",
      "B": "Delete training samples",
      "C": "Remove previous predictions",
      "D": "Perform clustering only"
    },
    "correctAnswer": "A",
    "explanation": "Gradient Boosting trains each new base learner (typically a shallow decision tree) to predict the negative gradient of the loss function, which corresponds to the pseudo-residuals of the existing ensemble.",
    "distractors": {
      "B": "Gradient boosting retains all training instances and fits their residual errors.",
      "C": "Previous predictions are retained and summed with a scaled contribution of the new learner.",
      "D": "Gradient boosting is a supervised regression and classification algorithm, not clustering."
    },
    "keyTakeaway": "Gradient Boosting trains successive trees to predict residual errors (negative gradients of the loss function).",
    "difficulty": "Moderate",
    "tags": [
      "Gradient Boosting",
      "Residuals",
      "Loss Optimization"
    ]
  },
  {
    "id": 25,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "Which statement correctly describes Random Forest?",
    "options": {
      "A": "It uses one decision tree",
      "B": "It combines multiple decision trees",
      "C": "It is an unsupervised algorithm",
      "D": "It is a data-cleaning technique"
    },
    "correctAnswer": "B",
    "explanation": "A Random Forest is an ensemble of multiple decorrelated decision trees, aggregating their predictions via majority voting (classification) or averaging (regression).",
    "distractors": {
      "A": "A single tree is a standard decision tree (e.g. CART), which is prone to overfitting.",
      "C": "Random Forest is primarily a supervised learning algorithm for classification and regression.",
      "D": "Random Forest is a predictive model, not a data-cleaning utility."
    },
    "keyTakeaway": "Random Forest combines an ensemble of multiple decision trees to yield robust predictions.",
    "difficulty": "Easy",
    "tags": [
      "Random Forest",
      "Ensemble"
    ]
  },
  {
    "id": 26,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "What is the major difference between bagging and boosting?",
    "options": {
      "A": "Bagging is sequential; boosting is independent",
      "B": "Bagging trains models independently; boosting trains sequentially",
      "C": "Both are identical",
      "D": "Neither uses multiple models"
    },
    "correctAnswer": "B",
    "explanation": "In bagging, base models are trained independently in parallel on bootstrap samples. In boosting, base models are trained sequentially in stages, where each model depends on the performance of previous models.",
    "distractors": {
      "A": "This inverts the true relationship: boosting is sequential, bagging is parallel.",
      "C": "Bagging and boosting employ fundamentally different training paradigms and bias-variance mechanisms.",
      "D": "Both are core ensemble paradigms that combine multiple models."
    },
    "keyTakeaway": "Bagging = Independent, parallel training (reduces variance); Boosting = Sequential error-driven training (reduces bias).",
    "difficulty": "Moderate",
    "tags": [
      "Bagging vs Boosting",
      "Comparison"
    ]
  },
  {
    "id": 27,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "In Random Forest classification, final prediction is generally obtained using:",
    "options": {
      "A": "Majority voting",
      "B": "Random selection",
      "C": "Minimum entropy only",
      "D": "Linear interpolation"
    },
    "correctAnswer": "A",
    "explanation": "For classification tasks, Random Forest aggregates the individual class predictions of all constituent decision trees and assigns the class receiving the majority vote (or highest average predicted probability).",
    "distractors": {
      "B": "Random selection would discard the learned consensus of the ensemble.",
      "C": "Minimum entropy is used during node splitting in tree training, not ensemble aggregation.",
      "D": "Linear interpolation is a numeric smoothing/imputation technique, not a voting rule."
    },
    "keyTakeaway": "Random Forest Classification uses majority voting; Random Forest Regression uses simple or weighted averaging.",
    "difficulty": "Easy",
    "tags": [
      "Random Forest",
      "Majority Voting",
      "Classification"
    ]
  },
  {
    "id": 28,
    "sectionId": "B",
    "sectionTitle": "Section B: Ensemble Methods (Bagging & Boosting)",
    "question": "In boosting, a learning rate controls:",
    "options": {
      "A": "Contribution of each new learner",
      "B": "Number of missing values",
      "C": "Number of classes",
      "D": "Dataset size"
    },
    "correctAnswer": "A",
    "explanation": "In boosting (e.g. Gradient Boosting, XGBoost), the learning rate (shrinkage factor, often denoted as eta) scales the contribution of each newly added base learner, preventing overfitting.",
    "distractors": {
      "B": "The learning rate has no effect on missing values.",
      "C": "The number of classes is determined by the target variable.",
      "D": "The learning rate is a hyperparameter and does not modify dataset sample count."
    },
    "keyTakeaway": "Learning Rate (eta) in boosting scales the contribution of each subsequent weak learner to control step size and prevent overfitting.",
    "difficulty": "Moderate",
    "tags": [
      "Boosting",
      "Learning Rate",
      "Hyperparameters"
    ]
  },
  {
    "id": 29,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Deep Learning is a subset of:",
    "options": {
      "A": "Database management",
      "B": "Machine Learning",
      "C": "Data cleaning",
      "D": "Data visualization"
    },
    "correctAnswer": "B",
    "explanation": "Deep Learning is a specialized subfield of Machine Learning (which itself is a subset of Artificial Intelligence) focused on multi-layered Artificial Neural Networks.",
    "distractors": {
      "A": "Database management deals with data storage, indexing, and retrieval.",
      "C": "Data cleaning is data preparation/wrangling.",
      "D": "Data visualization involves graphical representation of information."
    },
    "keyTakeaway": "Hierarchy: Artificial Intelligence -> Machine Learning -> Deep Learning.",
    "difficulty": "Easy",
    "tags": [
      "Deep Learning",
      "Fundamentals"
    ]
  },
  {
    "id": 30,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Deep learning is primarily based on:",
    "options": {
      "A": "Artificial Neural Networks",
      "B": "Decision tables",
      "C": "SQL queries",
      "D": "Sorting algorithms"
    },
    "correctAnswer": "A",
    "explanation": "Deep Learning architectures are constructed from Artificial Neural Networks (ANNs) containing multiple hidden layers that autonomously learn hierarchical feature representations.",
    "distractors": {
      "B": "Decision tables are classical rule-based decision systems.",
      "C": "SQL queries are relational database querying commands.",
      "D": "Sorting algorithms (QuickSort, MergeSort) arrange data elements."
    },
    "keyTakeaway": "Deep Learning is built upon Artificial Neural Networks (ANNs) with multiple hidden layers.",
    "difficulty": "Easy",
    "tags": [
      "Deep Learning",
      "Neural Networks"
    ]
  },
  {
    "id": 31,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "The basic computational unit of an artificial neural network is:",
    "options": {
      "A": "Neuron",
      "B": "Database",
      "C": "Decision tree",
      "D": "Cluster"
    },
    "correctAnswer": "A",
    "explanation": "An artificial neuron (also called a node or perceptron) is the fundamental computational building block of an artificial neural network, inspired by biological neurons.",
    "distractors": {
      "B": "A database is a data storage system.",
      "C": "A decision tree is a tree-structured ML model.",
      "D": "A cluster is a collection of grouped data points in unsupervised learning."
    },
    "keyTakeaway": "The artificial neuron (perceptron/node) is the fundamental unit of an Artificial Neural Network.",
    "difficulty": "Easy",
    "tags": [
      "Neural Networks",
      "Neuron",
      "Architecture"
    ]
  },
  {
    "id": 32,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "An artificial neuron generally receives:",
    "options": {
      "A": "Inputs, weights and bias",
      "B": "Only labels",
      "C": "Only outputs",
      "D": "Only errors"
    },
    "correctAnswer": "A",
    "explanation": "An artificial neuron takes numerical input features (x_i), multiplies each by an associated learnable parameter called weight (w_i), sums them up, and adds an adjustable scalar bias term (b).",
    "distractors": {
      "B": "Ground truth labels are provided for the loss function, not directly into each individual neuron.",
      "C": "A neuron produces an output from its inputs and weights, not merely receiving outputs.",
      "D": "Errors are computed at the loss layer during training and backpropagated, not the sole input."
    },
    "keyTakeaway": "Neuron Input Formulation = Inputs (x_i), Weights (w_i), and Bias (b).",
    "difficulty": "Easy",
    "tags": [
      "Neuron",
      "Inputs",
      "Weights",
      "Bias"
    ]
  },
  {
    "id": 33,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Which mathematical operation is commonly performed inside an artificial neuron before applying an activation function?",
    "options": {
      "A": "Weighted sum of inputs plus bias",
      "B": "Sorting inputs",
      "C": "Database joining",
      "D": "Random sampling"
    },
    "correctAnswer": "A",
    "explanation": "Inside the neuron, inputs undergo a linear combination: calculating the weighted sum of all inputs plus the bias: z = sum(w_i * x_i) + b, prior to feeding z into the non-linear activation function f(z).",
    "distractors": {
      "B": "Inputs are preserved in feature order and not sorted.",
      "C": "Database joins are relational database operations.",
      "D": "Sampling is not performed inside individual feedforward neuron computations."
    },
    "keyTakeaway": "Linear aggregation step: z = sum(w_i * x_i) + b, followed by non-linear activation: y = f(z).",
    "difficulty": "Easy",
    "tags": [
      "Neuron",
      "Weighted Sum",
      "Computation"
    ]
  },
  {
    "id": 34,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "The output of a neuron is commonly calculated as:",
    "options": {
      "A": "y = f(Σwᵢxᵢ + b)",
      "B": "y = x + 100",
      "C": "y = x² only",
      "D": "y = Σxᵢ / n"
    },
    "correctAnswer": "A",
    "explanation": "The formal mathematical expression for a neuron's activation is y = f(sum(w_i * x_i) + b), where f represents the activation function, w_i are weights, x_i are inputs, and b is the bias.",
    "distractors": {
      "B": "Arbitrary linear offset without weights.",
      "C": "Square operation without parameters.",
      "D": "Arithmetic mean formula without weights or bias."
    },
    "keyTakeaway": "Standard Neuron Equation: y = f(sum(w_i * x_i) + b).",
    "difficulty": "Moderate",
    "tags": [
      "Neuron",
      "Formulas",
      "Activation"
    ]
  },
  {
    "id": 35,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Which activation function produces outputs between 0 and 1?",
    "options": {
      "A": "ReLU",
      "B": "Sigmoid",
      "C": "Linear",
      "D": "Step function only"
    },
    "correctAnswer": "B",
    "explanation": "The Sigmoid activation function is defined as f(x) = 1 / (1 + e^(-x)), which maps any real-valued number into a smooth, S-shaped curve strictly bounded between 0 and 1 (making it ideal for outputting probabilities).",
    "distractors": {
      "A": "ReLU outputs values in the unbounded range [0, infinity).",
      "C": "Linear activation f(x) = x ranges from -infinity to +infinity.",
      "D": "The step function outputs binary discrete values {0, 1}, but Sigmoid outputs continuous values across the entire open interval (0, 1)."
    },
    "keyTakeaway": "Sigmoid Function: f(x) = 1 / (1 + e^(-x)) maps any real input to the range (0, 1).",
    "difficulty": "Easy",
    "tags": [
      "Sigmoid",
      "Activation Functions"
    ]
  },
  {
    "id": 36,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "ReLU activation function is:",
    "options": {
      "A": "f(x) = max(0, x)",
      "B": "f(x) = 1/(1+e⁻ˣ)",
      "C": "f(x) = x²",
      "D": "f(x) = log(x)"
    },
    "correctAnswer": "A",
    "explanation": "The Rectified Linear Unit (ReLU) activation function outputs 0 if the input is negative, and outputs the input directly if positive: f(x) = max(0, x).",
    "distractors": {
      "B": "This is the mathematical formula for the Sigmoid function.",
      "C": "Quadratic function.",
      "D": "Logarithmic function."
    },
    "keyTakeaway": "ReLU Function: f(x) = max(0, x).",
    "difficulty": "Easy",
    "tags": [
      "ReLU",
      "Activation Functions",
      "Formulas"
    ]
  },
  {
    "id": 37,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Which activation function is commonly used in hidden layers of deep neural networks?",
    "options": {
      "A": "ReLU",
      "B": "Mean",
      "C": "Median",
      "D": "Variance"
    },
    "correctAnswer": "A",
    "explanation": "ReLU (Rectified Linear Unit) is the default choice for hidden layers in modern deep neural networks because of its computational simplicity and its ability to mitigate the vanishing gradient problem.",
    "distractors": {
      "B": "Mean is a summary statistic, not an activation function.",
      "C": "Median is a statistical measure of central tendency.",
      "D": "Variance is a measure of dispersion."
    },
    "keyTakeaway": "ReLU is the most prevalent activation function for hidden layers in deep learning architectures.",
    "difficulty": "Easy",
    "tags": [
      "ReLU",
      "Hidden Layers",
      "Deep Learning"
    ]
  },
  {
    "id": 38,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "What is the main purpose of an activation function?",
    "options": {
      "A": "Introduce non-linearity",
      "B": "Remove all neurons",
      "C": "Store datasets",
      "D": "Increase missing values"
    },
    "correctAnswer": "A",
    "explanation": "Without non-linear activation functions, any multi-layer neural network collapses into a single trivial linear transformation: W_2(W_1 x + b_1) + b_2 = W' x + b'. Non-linearity allows neural networks to approximate arbitrary complex functions.",
    "distractors": {
      "B": "Activation functions compute neuron outputs; they do not remove neurons.",
      "C": "Memory and storage subsystems store datasets.",
      "D": "Activation functions have no connection to missing values."
    },
    "keyTakeaway": "Activation functions introduce non-linearity, enabling neural networks to learn complex non-linear patterns.",
    "difficulty": "Moderate",
    "tags": [
      "Activation Functions",
      "Non-Linearity"
    ]
  },
  {
    "id": 39,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Which layer receives the original input data?",
    "options": {
      "A": "Output layer",
      "B": "Input layer",
      "C": "Hidden layer",
      "D": "Dropout layer"
    },
    "correctAnswer": "B",
    "explanation": "The input layer is the initial layer of a neural network that ingests raw feature vectors and passes them forward to subsequent layers without applying weights or activations.",
    "distractors": {
      "A": "The output layer produces the final model predictions.",
      "C": "Hidden layers sit between input and output layers, performing intermediate computations.",
      "D": "Dropout is a regularization layer used to randomly deactivate neurons during training."
    },
    "keyTakeaway": "Input layer receives raw input features; Output layer yields final predictions.",
    "difficulty": "Easy",
    "tags": [
      "Neural Network Architecture",
      "Input Layer"
    ]
  },
  {
    "id": 40,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Which layer produces the final prediction?",
    "options": {
      "A": "Input layer",
      "B": "Hidden layer",
      "C": "Output layer",
      "D": "Data layer"
    },
    "correctAnswer": "C",
    "explanation": "The output layer is the final layer of a neural network whose neurons produce the model's final response, such as class probabilities (via Softmax/Sigmoid) or continuous target values (via Linear).",
    "distractors": {
      "A": "The input layer feeds initial features into the network.",
      "B": "Hidden layers extract intermediate feature representations.",
      "D": "'Data layer' is not a standard functional layer in neural network forward propagation."
    },
    "keyTakeaway": "Output layer produces the final prediction of a neural network.",
    "difficulty": "Easy",
    "tags": [
      "Neural Network Architecture",
      "Output Layer"
    ]
  },
  {
    "id": 41,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "A neural network containing multiple hidden layers is generally called:",
    "options": {
      "A": "Shallow learning",
      "B": "Deep neural network",
      "C": "Decision tree",
      "D": "Linear regression"
    },
    "correctAnswer": "B",
    "explanation": "A neural network with two or more hidden layers is termed a Deep Neural Network (DNN), enabling hierarchical representation learning where deeper layers extract increasingly abstract concepts.",
    "distractors": {
      "A": "Shallow learning typically refers to networks with only zero or one hidden layer.",
      "C": "A decision tree is a non-neural, partition-based model.",
      "D": "Linear regression has no hidden layers."
    },
    "keyTakeaway": "Multiple hidden layers characterize a Deep Neural Network (DNN).",
    "difficulty": "Easy",
    "tags": [
      "Deep Neural Network",
      "Architecture"
    ]
  },
  {
    "id": 42,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Backpropagation is used to:",
    "options": {
      "A": "Calculate gradients and propagate errors backward through the network",
      "B": "Collect data",
      "C": "Encode categories",
      "D": "Delete neurons"
    },
    "correctAnswer": "A",
    "explanation": "Backpropagation applies the calculus chain rule to compute the partial derivatives (gradients) of the loss function with respect to every weight and bias, propagating error backwards from the output layer to the input layer.",
    "distractors": {
      "B": "Data collection is performed during early pipeline ingestion.",
      "C": "Encoding categories is done during feature preprocessing.",
      "D": "Backpropagation calculates gradients; it does not delete neurons."
    },
    "keyTakeaway": "Backpropagation = Calculating loss gradients backward through layers using the chain rule.",
    "difficulty": "Moderate",
    "tags": [
      "Backpropagation",
      "Gradients",
      "Optimization"
    ]
  },
  {
    "id": 43,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Which algorithm is commonly used to update neural network weights using gradients?",
    "options": {
      "A": "Gradient Descent",
      "B": "K-Means",
      "C": "DBSCAN",
      "D": "Apriori"
    },
    "correctAnswer": "A",
    "explanation": "Gradient Descent (and its variants like SGD, Adam, and RMSprop) iteratively adjusts network weights in the opposite direction of the gradient of the loss function: w_new = w_old - eta * grad L(w).",
    "distractors": {
      "B": "K-Means is a clustering algorithm.",
      "C": "DBSCAN is a density-based spatial clustering algorithm.",
      "D": "Apriori is an association rule mining algorithm."
    },
    "keyTakeaway": "Gradient Descent iteratively updates weights to minimize the loss function: w_new = w_old - eta * grad L(w).",
    "difficulty": "Easy",
    "tags": [
      "Gradient Descent",
      "Optimization",
      "Weights"
    ]
  },
  {
    "id": 44,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "What is an epoch in deep learning?",
    "options": {
      "A": "One complete pass through the training dataset",
      "B": "One neuron",
      "C": "One input feature",
      "D": "One test prediction"
    },
    "correctAnswer": "A",
    "explanation": "An epoch refers to one complete iteration where the entire training dataset has been passed forward and backward through the neural network once.",
    "distractors": {
      "B": "A neuron is an individual processing unit.",
      "C": "An input feature is an attribute column.",
      "D": "A test prediction is a single evaluation query on test data."
    },
    "keyTakeaway": "Epoch = One complete training pass of the entire dataset through the network.",
    "difficulty": "Easy",
    "tags": [
      "Epoch",
      "Training",
      "Terminology"
    ]
  },
  {
    "id": 45,
    "sectionId": "C",
    "sectionTitle": "Section C: Deep Learning for Predictive Analysis",
    "question": "Which of the following is a popular deep learning framework?",
    "options": {
      "A": "TensorFlow",
      "B": "PyTorch",
      "C": "Keras",
      "D": "All of the above"
    },
    "correctAnswer": "D",
    "explanation": "TensorFlow (developed by Google), PyTorch (developed by Meta), and Keras (a high-level API running on top of TensorFlow) are all leading open-source frameworks used worldwide for building deep learning models.",
    "distractors": {
      "A": "TensorFlow is an industry-standard DL framework, but so are B and C.",
      "B": "PyTorch is widely adopted in research and production, but so are A and C.",
      "C": "Keras is a major high-level API, making 'All of the above' the correct choice."
    },
    "keyTakeaway": "Prominent deep learning frameworks include TensorFlow, PyTorch, and Keras.",
    "difficulty": "Easy",
    "tags": [
      "Deep Learning Frameworks",
      "Tools"
    ]
  },
  {
    "id": 46,
    "sectionId": "D",
    "sectionTitle": "Section D: Model Interpretability & Explainability (XAI)",
    "question": "Model interpretability refers to:",
    "options": {
      "A": "Understanding how a model makes predictions",
      "B": "Increasing dataset size",
      "C": "Removing features randomly",
      "D": "Data collection"
    },
    "correctAnswer": "A",
    "explanation": "Model interpretability is the degree to which a human can comprehend, reason about, and explain the internal mechanics and logic behind a model's predictions.",
    "distractors": {
      "B": "Increasing dataset size is data augmentation or scaling.",
      "C": "Random feature removal is dropout or noise injection.",
      "D": "Data collection is data gathering."
    },
    "keyTakeaway": "Model Interpretability = The ability for humans to understand and explain how a model reaches its predictions.",
    "difficulty": "Easy",
    "tags": [
      "Interpretability",
      "XAI",
      "Fundamentals"
    ]
  },
  {
    "id": 47,
    "sectionId": "D",
    "sectionTitle": "Section D: Model Interpretability & Explainability (XAI)",
    "question": "Explainable AI is commonly abbreviated as:",
    "options": {
      "A": "XAI",
      "B": "API",
      "C": "NLP",
      "D": "CNN"
    },
    "correctAnswer": "A",
    "explanation": "Explainable AI is universally abbreviated as XAI.",
    "distractors": {
      "B": "API stands for Application Programming Interface.",
      "C": "NLP stands for Natural Language Processing.",
      "D": "CNN stands for Convolutional Neural Network."
    },
    "keyTakeaway": "XAI = Explainable Artificial Intelligence.",
    "difficulty": "Easy",
    "tags": [
      "XAI",
      "Terminology"
    ]
  },
  {
    "id": 48,
    "sectionId": "D",
    "sectionTitle": "Section D: Model Interpretability & Explainability (XAI)",
    "question": "Which technique explains predictions using feature contributions?",
    "options": {
      "A": "SHAP",
      "B": "SMOTE",
      "C": "DBSCAN",
      "D": "ARIMA"
    },
    "correctAnswer": "A",
    "explanation": "SHAP (SHapley Additive exPlanations) explains the output of any machine learning model by computing each feature's marginal contribution (Shapley value) to the prediction.",
    "distractors": {
      "B": "SMOTE generates synthetic samples for minority classes to address imbalance.",
      "C": "DBSCAN is a density-based spatial clustering algorithm.",
      "D": "ARIMA is a time-series forecasting model."
    },
    "keyTakeaway": "SHAP attributes model predictions to individual feature contributions based on cooperative game theory.",
    "difficulty": "Moderate",
    "tags": [
      "SHAP",
      "XAI",
      "Feature Attribution"
    ]
  },
  {
    "id": 49,
    "sectionId": "D",
    "sectionTitle": "Section D: Model Interpretability & Explainability (XAI)",
    "question": "LIME stands for:",
    "options": {
      "A": "Local Interpretable Model-Agnostic Explanations",
      "B": "Linear Integrated Machine Evaluation",
      "C": "Local Internal Model Algorithm Estimation",
      "D": "Learning Information Model Explanation"
    },
    "correctAnswer": "A",
    "explanation": "LIME stands for Local Interpretable Model-Agnostic Explanations, a technique that approximates black-box models locally around a specific prediction using an interpretable surrogate model.",
    "distractors": {
      "B": "Incorrect expansion.",
      "C": "Incorrect expansion.",
      "D": "Incorrect expansion."
    },
    "keyTakeaway": "LIME = Local Interpretable Model-Agnostic Explanations.",
    "difficulty": "Easy",
    "tags": [
      "LIME",
      "XAI",
      "Nomenclature"
    ]
  },
  {
    "id": 50,
    "sectionId": "D",
    "sectionTitle": "Section D: Model Interpretability & Explainability (XAI)",
    "question": "SHAP is based on concepts from:",
    "options": {
      "A": "Game theory",
      "B": "Database theory",
      "C": "Sorting theory",
      "D": "Graph coloring"
    },
    "correctAnswer": "A",
    "explanation": "SHAP is grounded in cooperative game theory, utilizing Lloyd Shapley's 1953 formulation of Shapley values to fairly distribute the 'payout' (prediction) among 'players' (features).",
    "distractors": {
      "B": "Database theory concerns relational models, normalization, and ACID properties.",
      "C": "Sorting theory addresses computational complexity of order algorithms.",
      "D": "Graph coloring is a discrete mathematics scheduling/partitioning problem."
    },
    "keyTakeaway": "SHAP is mathematically rooted in cooperative game theory (Shapley values).",
    "difficulty": "Moderate",
    "tags": [
      "SHAP",
      "Game Theory",
      "Mathematics"
    ]
  },
  {
    "id": 51,
    "sectionId": "D",
    "sectionTitle": "Section D: Model Interpretability & Explainability (XAI)",
    "question": "Feature importance helps identify:",
    "options": {
      "A": "Which features influence model predictions",
      "B": "Missing values only",
      "C": "Number of database tables",
      "D": "Training duration only"
    },
    "correctAnswer": "A",
    "explanation": "Feature importance ranks and quantifies the relative impact each input variable has on guiding the model's overall predictions and decision rules.",
    "distractors": {
      "B": "Missing value detection is part of exploratory data analysis, not feature importance.",
      "C": "Database schema tables are infrastructural properties.",
      "D": "Training duration is a computational execution metric."
    },
    "keyTakeaway": "Feature importance reveals which input variables exert the greatest influence on model decisions.",
    "difficulty": "Easy",
    "tags": [
      "Feature Importance",
      "Interpretability"
    ]
  },
  {
    "id": 52,
    "sectionId": "D",
    "sectionTitle": "Section D: Model Interpretability & Explainability (XAI)",
    "question": "Which model is generally easier to interpret?",
    "options": {
      "A": "Simple Decision Tree",
      "B": "Very deep neural network",
      "C": "Complex ensemble model",
      "D": "Large black-box model"
    },
    "correctAnswer": "A",
    "explanation": "A simple, shallow decision tree is inherently interpretable ('white-box') because its logic can be traced step-by-step as intuitive if-then decision rules.",
    "distractors": {
      "B": "Deep neural networks contain millions of non-linear weights, creating complex black-box representations.",
      "C": "Ensembles combine hundreds of trees, obscuring simple visual tracing.",
      "D": "Large black-box models are notoriously opaque."
    },
    "keyTakeaway": "Simple decision trees and linear models are intrinsically interpretable (white-box models).",
    "difficulty": "Easy",
    "tags": [
      "Decision Tree",
      "Interpretability",
      "White-Box"
    ]
  },
  {
    "id": 53,
    "sectionId": "D",
    "sectionTitle": "Section D: Model Interpretability & Explainability (XAI)",
    "question": "A black-box model is one in which:",
    "options": {
      "A": "Internal decision-making is difficult to understand",
      "B": "No data is used",
      "C": "All predictions are zero",
      "D": "It cannot be trained"
    },
    "correctAnswer": "A",
    "explanation": "A black-box model is one where the internal mathematical transformations and reasoning are opaque or too intricate for humans to easily decipher (e.g. deep neural nets, massive ensembles).",
    "distractors": {
      "B": "Black-box models require vast amounts of data to train.",
      "C": "Black-box models make highly sophisticated, non-zero predictions.",
      "D": "Black-box models are fully trainable via standard optimization algorithms."
    },
    "keyTakeaway": "Black-box model = High-performance model whose internal decision reasoning is opaque to humans.",
    "difficulty": "Easy",
    "tags": [
      "Black-Box Models",
      "XAI"
    ]
  },
  {
    "id": 54,
    "sectionId": "D",
    "sectionTitle": "Section D: Model Interpretability & Explainability (XAI)",
    "question": "Why is explainability important in healthcare AI?",
    "options": {
      "A": "To understand and justify important predictions",
      "B": "To hide predictions",
      "C": "To eliminate patient data",
      "D": "To increase model complexity"
    },
    "correctAnswer": "A",
    "explanation": "In high-stakes domains like clinical healthcare, explainability is essential so clinicians can validate, trust, and clinically justify diagnostic predictions before administering treatments.",
    "distractors": {
      "B": "Explainability illuminates decisions; it never hides them.",
      "C": "Explainability uses patient data to justify predictions, not delete it.",
      "D": "Explainability aims to make models understandable, not unnecessarily complex."
    },
    "keyTakeaway": "Healthcare AI demands explainability to ensure patient safety, clinical justification, and medical trust.",
    "difficulty": "Easy",
    "tags": [
      "Healthcare AI",
      "Ethics",
      "Explainability"
    ]
  },
  {
    "id": 55,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Sentiment analysis is a part of:",
    "options": {
      "A": "Natural Language Processing",
      "B": "Computer hardware",
      "C": "Database normalization",
      "D": "Operating systems"
    },
    "correctAnswer": "A",
    "explanation": "Sentiment analysis (opinion mining) is a major application of Natural Language Processing (NLP), combining computational linguistics and machine learning to analyze human text.",
    "distractors": {
      "B": "Computer hardware deals with physical circuitry, CPUs, and memory.",
      "C": "Database normalization reduces tabular data redundancy (1NF, 2NF, 3NF).",
      "D": "Operating systems manage hardware resources and processes."
    },
    "keyTakeaway": "Sentiment analysis is a key subfield of Natural Language Processing (NLP).",
    "difficulty": "Easy",
    "tags": [
      "NLP",
      "Sentiment Analysis"
    ]
  },
  {
    "id": 56,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Sentiment analysis is used to identify:",
    "options": {
      "A": "Opinions, emotions and polarity in text",
      "B": "Image resolution",
      "C": "Hardware errors",
      "D": "Network speed"
    },
    "correctAnswer": "A",
    "explanation": "Sentiment analysis computationally identifies, extracts, and quantifies emotional states, subjective evaluations, and polarity (positive, negative, or neutral) expressed in textual data.",
    "distractors": {
      "B": "Image resolution is an image processing metric.",
      "C": "Hardware errors are diagnosed via system logs and diagnostics.",
      "D": "Network speed is a network performance metric measured in bandwidth/latency."
    },
    "keyTakeaway": "Sentiment analysis extracts subjective attitudes, emotions, and polarity from text.",
    "difficulty": "Easy",
    "tags": [
      "Sentiment Analysis",
      "Text Mining"
    ]
  },
  {
    "id": 57,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Which are common sentiment classes?",
    "options": {
      "A": "Positive, Negative, Neutral",
      "B": "Large, Medium, Small",
      "C": "Train, Test, Validation",
      "D": "Input, Output, Hidden"
    },
    "correctAnswer": "A",
    "explanation": "In standard sentiment classification, text documents or customer reviews are categorized into three primary polarity classes: Positive, Negative, and Neutral.",
    "distractors": {
      "B": "Size classifications.",
      "C": "Dataset partitioning splits in machine learning.",
      "D": "Neural network layer types."
    },
    "keyTakeaway": "Standard sentiment classes = Positive, Negative, and Neutral.",
    "difficulty": "Easy",
    "tags": [
      "Sentiment Classification",
      "Classes"
    ]
  },
  {
    "id": 58,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Which of the following is an example of positive sentiment?",
    "options": {
      "A": "\"This product is terrible.\"",
      "B": "\"I hate this service.\"",
      "C": "\"The product is excellent.\"",
      "D": "\"The service is disappointing.\""
    },
    "correctAnswer": "C",
    "explanation": "\"The product is excellent\" conveys strong satisfaction, approval, and praise, representing positive sentiment polarity.",
    "distractors": {
      "A": "\"Terrible\" expresses strongly negative sentiment.",
      "B": "\"Hate\" expresses strongly negative sentiment.",
      "D": "\"Disappointing\" expresses negative sentiment."
    },
    "keyTakeaway": "Positive words ('excellent', 'great', 'love') signal positive sentiment polarity.",
    "difficulty": "Easy",
    "tags": [
      "Sentiment Analysis",
      "Polarity",
      "Examples"
    ]
  },
  {
    "id": 59,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Tokenization means:",
    "options": {
      "A": "Splitting text into smaller units such as words or tokens",
      "B": "Removing the entire dataset",
      "C": "Converting images to pixels",
      "D": "Training a Random Forest"
    },
    "correctAnswer": "A",
    "explanation": "Tokenization is the foundational NLP preprocessing step that segments continuous character strings into discrete linguistic units (tokens), such as words, subwords, or punctuation.",
    "distractors": {
      "B": "Deleting datasets is data loss.",
      "C": "Pixel conversion is image digitization.",
      "D": "Training a Random Forest is model fitting."
    },
    "keyTakeaway": "Tokenization = Segmenting raw text into individual tokens (words, terms, or symbols).",
    "difficulty": "Easy",
    "tags": [
      "Tokenization",
      "NLP Preprocessing"
    ]
  },
  {
    "id": 60,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Stop words are:",
    "options": {
      "A": "Common words that may be removed during preprocessing",
      "B": "Always negative words",
      "C": "Numerical values",
      "D": "Model parameters"
    },
    "correctAnswer": "A",
    "explanation": "Stop words are high-frequency function words in a language (e.g. 'the', 'is', 'at', 'which') that convey little discriminative semantic meaning and are frequently filtered out during text preprocessing.",
    "distractors": {
      "B": "Stop words are neutral grammatical particles, not negative words.",
      "C": "Stop words are text tokens, not numbers.",
      "D": "Stop words are language vocabulary items, not model parameters."
    },
    "keyTakeaway": "Stop words = Ubiquitous function words filtered out to reduce noise and dimensionality.",
    "difficulty": "Easy",
    "tags": [
      "Stop Words",
      "NLP Preprocessing"
    ]
  },
  {
    "id": 61,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Which of the following is a stop word?",
    "options": {
      "A": "Beautiful",
      "B": "Excellent",
      "C": "The",
      "D": "Terrible"
    },
    "correctAnswer": "C",
    "explanation": "\"The\" is a grammatical article occurring constantly across English text, making it a standard stop word. \"Beautiful\", \"excellent\", and \"terrible\" carry strong sentiment and are retained.",
    "distractors": {
      "A": "\"Beautiful\" is an informative positive adjective.",
      "B": "\"Excellent\" is a sentiment-bearing positive adjective.",
      "D": "\"Terrible\" is an informative negative adjective."
    },
    "keyTakeaway": "\"The\" is a classic high-frequency grammatical stop word.",
    "difficulty": "Easy",
    "tags": [
      "Stop Words",
      "Examples"
    ]
  },
  {
    "id": 62,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Stemming is used to:",
    "options": {
      "A": "Reduce words to their root-like stem",
      "B": "Translate languages",
      "C": "Detect images",
      "D": "Generate predictions directly"
    },
    "correctAnswer": "A",
    "explanation": "Stemming is a heuristic, rule-based text normalization technique (e.g. Porter Stemmer) that chops off affixes (prefixes/suffixes) to reduce inflectional word forms to a base stem (e.g. 'running', 'runs' -> 'run').",
    "distractors": {
      "B": "Language translation is machine translation (MT).",
      "C": "Image detection is computer vision.",
      "D": "Stemming is a text normalization step, not a final prediction algorithm."
    },
    "keyTakeaway": "Stemming = Rule-based chopping of word affixes to yield a crude root-like stem.",
    "difficulty": "Easy",
    "tags": [
      "Stemming",
      "NLP Preprocessing"
    ]
  },
  {
    "id": 63,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Lemmatization converts words into:",
    "options": {
      "A": "Dictionary/base forms",
      "B": "Random numbers",
      "C": "Images",
      "D": "Database records"
    },
    "correctAnswer": "A",
    "explanation": "Lemmatization uses vocabulary and morphological analysis (including part-of-speech context) to properly return the canonical dictionary base form of a word, known as its lemma (e.g. 'better' -> 'good').",
    "distractors": {
      "B": "Word embedding or hashing produces numbers, not lemmatization.",
      "C": "Lemmatization operates on text, not images.",
      "D": "Lemmatization is a linguistic transform, not database record storage."
    },
    "keyTakeaway": "Lemmatization = Morphologically transforming words to valid dictionary base forms (lemmas).",
    "difficulty": "Moderate",
    "tags": [
      "Lemmatization",
      "NLP Preprocessing"
    ]
  },
  {
    "id": 64,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Which technique represents text using word occurrence counts?",
    "options": {
      "A": "Bag of Words",
      "B": "Random Forest",
      "C": "DBSCAN",
      "D": "Isolation Forest"
    },
    "correctAnswer": "A",
    "explanation": "Bag of Words (BoW) models text as an unordered collection of words, representing each document as a numeric frequency vector counting occurrences of each vocabulary word while disregarding grammar and word order.",
    "distractors": {
      "B": "Random Forest is an ensemble machine learning algorithm.",
      "C": "DBSCAN is a clustering algorithm.",
      "D": "Isolation Forest is an anomaly detection algorithm."
    },
    "keyTakeaway": "Bag of Words (BoW) represents text documents as term occurrence frequency vectors.",
    "difficulty": "Easy",
    "tags": [
      "Bag of Words",
      "Vectorization"
    ]
  },
  {
    "id": 65,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "TF-IDF stands for:",
    "options": {
      "A": "Term Frequency–Inverse Document Frequency",
      "B": "Total Feature–Integrated Data Function",
      "C": "Text Frequency–Internal Data Format",
      "D": "Term Function–Information Data Formula"
    },
    "correctAnswer": "A",
    "explanation": "TF-IDF stands for Term Frequency–Inverse Document Frequency, a fundamental numerical statistic intended to reflect how important a word is to a document in a collection or corpus.",
    "distractors": {
      "B": "Incorrect expansion.",
      "C": "Incorrect expansion.",
      "D": "Incorrect expansion."
    },
    "keyTakeaway": "TF-IDF = Term Frequency–Inverse Document Frequency.",
    "difficulty": "Easy",
    "tags": [
      "TF-IDF",
      "Nomenclature"
    ]
  },
  {
    "id": 66,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "TF-IDF gives higher importance to words that:",
    "options": {
      "A": "Are frequent in a document but relatively rare across documents",
      "B": "Appear in every document equally",
      "C": "Are always stop words",
      "D": "Contain only numbers"
    },
    "correctAnswer": "A",
    "explanation": "TF-IDF rewards words that appear frequently within a specific target document (high TF) while penalizing words that occur universally across almost all documents in the corpus (low IDF), highlighting distinctive terms.",
    "distractors": {
      "B": "Words that appear in every document receive an IDF of ~0.",
      "C": "Stop words appear everywhere and receive the lowest TF-IDF weights.",
      "D": "TF-IDF operates on text tokens regardless of numeric content."
    },
    "keyTakeaway": "TF-IDF assigns highest weight to words frequent in a single document but rare across the corpus.",
    "difficulty": "Moderate",
    "tags": [
      "TF-IDF",
      "Feature Extraction",
      "Weighting"
    ]
  },
  {
    "id": 67,
    "sectionId": "E",
    "sectionTitle": "Section E: Textual Data & Sentiment Analysis (NLP)",
    "question": "Which algorithm can be used for basic sentiment classification?",
    "options": {
      "A": "Naive Bayes",
      "B": "Logistic Regression",
      "C": "Support Vector Machine",
      "D": "All of the above"
    },
    "correctAnswer": "D",
    "explanation": "Multinomial Naive Bayes, Logistic Regression, and Support Vector Machines (SVMs) are all proven, highly effective classical machine learning classifiers routinely utilized for text and sentiment classification.",
    "distractors": {
      "A": "Naive Bayes is very popular for sentiment classification, but so are B and C.",
      "B": "Logistic Regression is an established baseline, but so are A and C.",
      "C": "Linear SVMs achieve competitive accuracy on high-dimensional sparse text vectors, making 'All of the above' correct."
    },
    "keyTakeaway": "Naive Bayes, Logistic Regression, and SVMs are all standard classifiers for sentiment analysis.",
    "difficulty": "Easy",
    "tags": [
      "Sentiment Classification",
      "Algorithms"
    ]
  },
  {
    "id": 68,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "GDPR stands for:",
    "options": {
      "A": "General Data Protection Regulation",
      "B": "Global Data Processing Rules",
      "C": "General Database Privacy Regulation",
      "D": "Government Data Protection Record"
    },
    "correctAnswer": "A",
    "explanation": "GDPR stands for General Data Protection Regulation, the comprehensive European Union privacy and data protection law enacted in May 2018.",
    "distractors": {
      "B": "Incorrect expansion.",
      "C": "Incorrect expansion.",
      "D": "Incorrect expansion."
    },
    "keyTakeaway": "GDPR = General Data Protection Regulation.",
    "difficulty": "Easy",
    "tags": [
      "GDPR",
      "Privacy",
      "Regulations"
    ]
  },
  {
    "id": 69,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "GDPR is primarily associated with:",
    "options": {
      "A": "European Union",
      "B": "India only",
      "C": "China only",
      "D": "United States only"
    },
    "correctAnswer": "A",
    "explanation": "GDPR was drafted and passed by the European Union (EU) and imposes strict data privacy and security obligations on organizations targeting or collecting data of EU residents.",
    "distractors": {
      "B": "India is governed by the Digital Personal Data Protection Act (DPDPA).",
      "C": "China is governed by the Personal Information Protection Law (PIPL).",
      "D": "The United States has sector-specific laws and state laws (e.g. CCPA)."
    },
    "keyTakeaway": "GDPR is the landmark privacy law of the European Union (EU).",
    "difficulty": "Easy",
    "tags": [
      "GDPR",
      "European Union",
      "Jurisdiction"
    ]
  },
  {
    "id": 70,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "CCPA stands for:",
    "options": {
      "A": "California Consumer Privacy Act",
      "B": "Central Consumer Protection Algorithm",
      "C": "Computer Control Privacy Act",
      "D": "California Cyber Processing Agreement"
    },
    "correctAnswer": "A",
    "explanation": "CCPA stands for the California Consumer Privacy Act, enacted in 2018 to enhance privacy rights and consumer protection for residents of California.",
    "distractors": {
      "B": "Incorrect expansion.",
      "C": "Incorrect expansion.",
      "D": "Incorrect expansion."
    },
    "keyTakeaway": "CCPA = California Consumer Privacy Act.",
    "difficulty": "Easy",
    "tags": [
      "CCPA",
      "Privacy",
      "Regulations"
    ]
  },
  {
    "id": 71,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "CCPA is associated with:",
    "options": {
      "A": "California, USA",
      "B": "European Union",
      "C": "India",
      "D": "Japan"
    },
    "correctAnswer": "A",
    "explanation": "CCPA is a state statute specifically enacted by the state of California in the United States.",
    "distractors": {
      "B": "The EU is associated with GDPR.",
      "C": "India is associated with DPDPA.",
      "D": "Japan is associated with APPI."
    },
    "keyTakeaway": "CCPA is enacted and enforced in the state of California, USA.",
    "difficulty": "Easy",
    "tags": [
      "CCPA",
      "Jurisdiction"
    ]
  },
  {
    "id": 72,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Which right is associated with data privacy regulations such as GDPR?",
    "options": {
      "A": "Right to access personal data",
      "B": "Right to delete all computer software",
      "C": "Right to unlimited internet",
      "D": "Right to avoid all taxes"
    },
    "correctAnswer": "A",
    "explanation": "Under GDPR (Article 15) and similar regulations, data subjects have the explicit 'Right of Access', allowing them to obtain confirmation and copies of personal data collected about them.",
    "distractors": {
      "B": "No regulation gives consumers the right to delete arbitrary computer software.",
      "C": "Unlimited internet is an infrastructure/service tier, not a privacy right.",
      "D": "Tax laws are separate government statutes."
    },
    "keyTakeaway": "GDPR guarantees the Right to Access, Rectification, and the Right to Erasure (to be forgotten).",
    "difficulty": "Easy",
    "tags": [
      "GDPR",
      "Data Subject Rights"
    ]
  },
  {
    "id": 73,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Data minimization means:",
    "options": {
      "A": "Collecting only necessary personal data",
      "B": "Collecting all available information",
      "C": "Increasing data duplication",
      "D": "Sharing data publicly"
    },
    "correctAnswer": "A",
    "explanation": "Data minimization is a core privacy principle requiring that personal data collected must be adequate, relevant, and strictly limited to what is necessary in relation to the specific intended purpose.",
    "distractors": {
      "B": "Collecting all available information is excessive data hoarding, violating minimization.",
      "C": "Data duplication creates storage redundancy and security liabilities.",
      "D": "Publicly sharing private data is a severe privacy breach."
    },
    "keyTakeaway": "Data Minimization = Restricting data collection strictly to what is necessary for specified analytical objectives.",
    "difficulty": "Easy",
    "tags": [
      "Data Minimization",
      "Privacy Principles"
    ]
  },
  {
    "id": 74,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Which of the following is an ethical issue in predictive analytics?",
    "options": {
      "A": "Algorithmic bias",
      "B": "Privacy violation",
      "C": "Lack of transparency",
      "D": "All of the above"
    },
    "correctAnswer": "D",
    "explanation": "Predictive analytics systems face major ethical concerns including algorithmic bias (discriminatory predictions against protected groups), privacy breaches (unauthorized profiling), and lack of transparency (black-box decisions).",
    "distractors": {
      "A": "Algorithmic bias is a critical ethical issue, but so are B and C.",
      "B": "Privacy violations are serious concerns, but so are A and C.",
      "C": "Opaque models impair accountability, making 'All of the above' correct."
    },
    "keyTakeaway": "Core ethical challenges in predictive analytics include bias, privacy infringement, and opacity.",
    "difficulty": "Easy",
    "tags": [
      "Ethical AI",
      "Bias",
      "Transparency"
    ]
  },
  {
    "id": 75,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Algorithmic fairness means:",
    "options": {
      "A": "Making predictions without unjust discrimination",
      "B": "Giving all users identical predictions",
      "C": "Ignoring minority groups",
      "D": "Removing all training data"
    },
    "correctAnswer": "A",
    "explanation": "Algorithmic fairness ensures predictive models do not exhibit systematic, unjust, or prejudicial discrimination against individuals based on sensitive attributes such as gender, race, age, or religion.",
    "distractors": {
      "B": "Giving identical predictions removes model utility; fairness requires unbiased equitable treatment.",
      "C": "Ignoring minority groups exacerbates demographic representation bias.",
      "D": "Models require training data to learn."
    },
    "keyTakeaway": "Algorithmic Fairness = Ensuring predictions do not unjustly disadvantage any protected demographic group.",
    "difficulty": "Easy",
    "tags": [
      "Fairness",
      "Ethics"
    ]
  },
  {
    "id": 76,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Transparency in AI means:",
    "options": {
      "A": "Making relevant information about model decisions and data use understandable",
      "B": "Hiding the model's operation",
      "C": "Removing model documentation",
      "D": "Avoiding explanations"
    },
    "correctAnswer": "A",
    "explanation": "Transparency in AI involves providing clear, accessible information regarding how a model was trained, what data it utilizes, and how its predictive logic operates so stakeholders can inspect and verify it.",
    "distractors": {
      "B": "Hiding model operation is opacity.",
      "C": "Documentation is crucial for transparency.",
      "D": "Avoiding explanations undermines accountability."
    },
    "keyTakeaway": "AI Transparency = Providing understandable, auditable insight into model data and decision logic.",
    "difficulty": "Easy",
    "tags": [
      "Transparency",
      "Responsible AI"
    ]
  },
  {
    "id": 77,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Which technique protects individual identities by removing or replacing identifying information?",
    "options": {
      "A": "Anonymization",
      "B": "Oversampling",
      "C": "Boosting",
      "D": "Tokenization"
    },
    "correctAnswer": "A",
    "explanation": "Anonymization irreversibly removes, masks, or destroys Personally Identifiable Information (PII) from a dataset so that the data subject can no longer be identified directly or indirectly.",
    "distractors": {
      "B": "Oversampling generates minority class samples.",
      "C": "Boosting is an ensemble learning method.",
      "D": "Tokenization breaks text into lexical tokens."
    },
    "keyTakeaway": "Anonymization permanently strips identifiable personal attributes to safeguard privacy.",
    "difficulty": "Easy",
    "tags": [
      "Anonymization",
      "Privacy"
    ]
  },
  {
    "id": 78,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Pseudonymization means:",
    "options": {
      "A": "Replacing identifying information with artificial identifiers",
      "B": "Publishing all personal data",
      "C": "Deleting all datasets",
      "D": "Increasing model complexity"
    },
    "correctAnswer": "A",
    "explanation": "Pseudonymization replaces directly identifying data fields (e.g. name, social security number) with artificial identifiers (pseudonyms/tokens), where re-identification is possible only using a separate, securely stored key.",
    "distractors": {
      "B": "Publishing data publicly causes a data breach.",
      "C": "Pseudonymization secures data for analysis; it does not delete it.",
      "D": "Pseudonymization is a data security transformation, not model architecture modification."
    },
    "keyTakeaway": "Pseudonymization replaces personal identifiers with artificial keys, preserving reversible linking with secure decryption tokens.",
    "difficulty": "Moderate",
    "tags": [
      "Pseudonymization",
      "Privacy"
    ]
  },
  {
    "id": 79,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Differential Privacy protects individuals by:",
    "options": {
      "A": "Adding carefully calibrated statistical noise to query results or computations",
      "B": "Publishing raw personal records",
      "C": "Removing all model parameters",
      "D": "Increasing dataset size only"
    },
    "correctAnswer": "A",
    "explanation": "Differential Privacy mathematically guarantees privacy by introducing carefully calibrated statistical noise (e.g. Laplace or Gaussian mechanisms) into computations, ensuring an observer cannot deduce whether any specific individual participated in the dataset.",
    "distractors": {
      "B": "Publishing raw personal records directly violates privacy.",
      "C": "Differential privacy preserves model parameters and utility.",
      "D": "Simply adding more data does not protect single individuals from membership inference attacks."
    },
    "keyTakeaway": "Differential Privacy injects calibrated mathematical noise to guarantee that output queries disclose no individual-level information.",
    "difficulty": "Moderate",
    "tags": [
      "Differential Privacy",
      "Privacy Techniques"
    ]
  },
  {
    "id": 80,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Federated Learning allows:",
    "options": {
      "A": "Training models across decentralized data without directly centralizing raw data",
      "B": "Publishing all private data",
      "C": "Removing neural networks",
      "D": "Training without any data"
    },
    "correctAnswer": "A",
    "explanation": "Federated Learning trains machine learning algorithms collaboratively across multiple decentralized edge devices or servers holding local data samples, without exchanging their raw local data samples—only model parameters/gradients are aggregated.",
    "distractors": {
      "B": "Federated learning prevents data exposure.",
      "C": "Federated learning commonly trains neural networks.",
      "D": "Local models train on rich local client datasets."
    },
    "keyTakeaway": "Federated Learning trains models collaboratively across decentralized silos without centralizing sensitive raw data.",
    "difficulty": "Moderate",
    "tags": [
      "Federated Learning",
      "Privacy-Preserving ML"
    ]
  },
  {
    "id": 81,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Encryption is primarily used to:",
    "options": {
      "A": "Protect data from unauthorized access",
      "B": "Increase model accuracy",
      "C": "Remove bias automatically",
      "D": "Perform clustering"
    },
    "correctAnswer": "A",
    "explanation": "Encryption transforms readable plaintext into unreadable ciphertext using cryptographic ciphers (e.g. AES, RSA), ensuring confidentiality so that only authorized parties with the decryption key can access the data.",
    "distractors": {
      "B": "Encryption secures data; it does not change statistical feature distributions to boost accuracy.",
      "C": "Encryption does not alter societal bias in training data.",
      "D": "Clustering is unsupervised machine learning."
    },
    "keyTakeaway": "Encryption secures sensitive data confidentiality in transit and at rest.",
    "difficulty": "Easy",
    "tags": [
      "Encryption",
      "Data Security"
    ]
  },
  {
    "id": 82,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Responsible AI emphasizes:",
    "options": {
      "A": "Fairness",
      "B": "Accountability",
      "C": "Transparency and privacy",
      "D": "All of the above"
    },
    "correctAnswer": "D",
    "explanation": "Responsible AI is a comprehensive governance framework emphasizing fairness (equitable treatment), accountability (clear human ownership), transparency (explainability), privacy, and robust security across the ML lifecycle.",
    "distractors": {
      "A": "Fairness is a critical pillar, but so are B and C.",
      "B": "Accountability is vital, but so are A and C.",
      "C": "Transparency and privacy are foundational, making 'All of the above' correct."
    },
    "keyTakeaway": "Responsible AI encompasses fairness, accountability, transparency, privacy, and safety.",
    "difficulty": "Easy",
    "tags": [
      "Responsible AI",
      "Governance"
    ]
  },
  {
    "id": 83,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Bias in predictive algorithms may result from:",
    "options": {
      "A": "Biased training data",
      "B": "Unrepresentative samples",
      "C": "Biased feature selection",
      "D": "All of the above"
    },
    "correctAnswer": "D",
    "explanation": "Algorithmic bias can enter the ML pipeline through historical societal biases embedded in training data, unrepresentative sampling (under-sampling minority populations), or biased feature engineering and selection.",
    "distractors": {
      "A": "Biased historical records are a primary cause, but so are B and C.",
      "B": "Skewed sampling introduces representation bias, but so are A and C.",
      "C": "Flawed feature selection can propagate proxy bias, making 'All of the above' correct."
    },
    "keyTakeaway": "Algorithmic bias can stem from biased data, unrepresentative sampling, and skewed feature selection.",
    "difficulty": "Easy",
    "tags": [
      "Algorithmic Bias",
      "Fairness"
    ]
  },
  {
    "id": 84,
    "sectionId": "F",
    "sectionTitle": "Section F: Ethical, Governance & Privacy Considerations",
    "question": "Which technique can help evaluate whether a model treats different demographic groups fairly?",
    "options": {
      "A": "Comparing performance across groups",
      "B": "Increasing model depth only",
      "C": "Removing validation data",
      "D": "Ignoring minority groups"
    },
    "correctAnswer": "A",
    "explanation": "Demographic parity and disparate impact audits evaluate model fairness by disaggregating evaluation metrics (e.g. false positive rates, recall, accuracy) and comparing performance across sensitive demographic subgroups.",
    "distractors": {
      "B": "Increasing model depth only increases model capacity, which does not guarantee fairness.",
      "C": "Removing validation data prevents rigorous performance evaluation.",
      "D": "Ignoring minority groups obscures disparities and exacerbates unfairness."
    },
    "keyTakeaway": "Disaggregating and comparing predictive performance metrics across demographic subgroups is essential to auditing fairness.",
    "difficulty": "Moderate",
    "tags": [
      "Fairness Auditing",
      "Demographic Parity"
    ]
  },
  {
    "id": 85,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "Anomaly detection is used to identify:",
    "options": {
      "A": "Unusual patterns or observations",
      "B": "Only normal observations",
      "C": "Duplicate databases",
      "D": "Missing features only"
    },
    "correctAnswer": "A",
    "explanation": "Anomaly detection (outlier detection) identifies observations, events, or sequences that deviate significantly from expected normal behavior or baseline patterns.",
    "distractors": {
      "B": "Focusing solely on normal observations misses critical outliers.",
      "C": "Duplicate databases are managed via infrastructure deduplication.",
      "D": "Missing feature imputation is a data cleaning step."
    },
    "keyTakeaway": "Anomaly Detection = Identifying rare, unusual observations that deviate significantly from normal patterns.",
    "difficulty": "Easy",
    "tags": [
      "Anomaly Detection",
      "Fundamentals"
    ]
  },
  {
    "id": 86,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "Anomaly detection is commonly associated with:",
    "options": {
      "A": "Unsupervised learning",
      "B": "Only supervised learning",
      "C": "Reinforcement learning only",
      "D": "Database management"
    },
    "correctAnswer": "A",
    "explanation": "Because anomalies are exceedingly rare and often previously unseen, anomaly detection is most commonly tackled via unsupervised (or semi-supervised) learning on unlabeled baseline data.",
    "distractors": {
      "B": "Supervised anomaly detection is often impractical due to extreme class imbalance and lack of historical labels for novel attacks.",
      "C": "Reinforcement learning optimizes sequential policy actions, not static outlier detection.",
      "D": "Database management manages physical storage."
    },
    "keyTakeaway": "Anomaly detection is predominantly formulated as an unsupervised learning problem.",
    "difficulty": "Easy",
    "tags": [
      "Anomaly Detection",
      "Unsupervised Learning"
    ]
  },
  {
    "id": 87,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "A point anomaly refers to:",
    "options": {
      "A": "A single observation that is significantly different from the rest",
      "B": "A group of normal observations",
      "C": "A repeating seasonal pattern",
      "D": "A missing dataset"
    },
    "correctAnswer": "A",
    "explanation": "A point anomaly (global outlier) occurs when an individual single data instance lies far outside the boundary of the rest of the entire dataset (e.g. an unauthorized $1,000,000 credit card transaction for an everyday user).",
    "distractors": {
      "B": "Normal observations conform to standard distributions.",
      "C": "A repeating seasonal pattern is standard seasonality.",
      "D": "Missing datasets indicate data collection failure."
    },
    "keyTakeaway": "Point Anomaly = A single individual data point that is radically anomalous relative to all other data.",
    "difficulty": "Easy",
    "tags": [
      "Point Anomaly",
      "Anomaly Types"
    ]
  },
  {
    "id": 88,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "Contextual anomaly occurs when:",
    "options": {
      "A": "A value is unusual in a specific context",
      "B": "Every value is identical",
      "C": "A dataset has no labels",
      "D": "A model is linear"
    },
    "correctAnswer": "A",
    "explanation": "A contextual (conditional) anomaly occurs when a data point is normal in one context but anomalous in another, where context is defined by contextual attributes like time, season, or location.",
    "distractors": {
      "B": "Identical values represent zero variance, not a contextual anomaly.",
      "C": "Unlabeled datasets are standard in unsupervised learning.",
      "D": "Model linearity is a modeling assumption."
    },
    "keyTakeaway": "Contextual Anomaly = A data point that is anomalous only within a specific temporal, spatial, or behavioral context.",
    "difficulty": "Moderate",
    "tags": [
      "Contextual Anomaly",
      "Anomaly Types"
    ]
  },
  {
    "id": 89,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "Collective anomaly refers to:",
    "options": {
      "A": "A group of observations that is anomalous together",
      "B": "A single unusual observation only",
      "C": "A normal data point",
      "D": "Missing values"
    },
    "correctAnswer": "A",
    "explanation": "A collective anomaly occurs when a collection or sequence of data points appears anomalous as an aggregate group, even though individual points within the group might appear completely normal in isolation.",
    "distractors": {
      "B": "A single unusual observation is a point anomaly.",
      "C": "Normal data points conform to expected distribution.",
      "D": "Missing values are nulls."
    },
    "keyTakeaway": "Collective Anomaly = A cluster or sequence of data points that are anomalous when viewed together.",
    "difficulty": "Moderate",
    "tags": [
      "Collective Anomaly",
      "Anomaly Types"
    ]
  },
  {
    "id": 90,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "A temperature of 40°C during summer may be normal but unusual during winter. This is:",
    "options": {
      "A": "Point anomaly",
      "B": "Contextual anomaly",
      "C": "Collective anomaly",
      "D": "Data duplication"
    },
    "correctAnswer": "B",
    "explanation": "Because 40°C is within the normal global temperature range for summer, it is not an absolute point anomaly; but when conditioned on the context of 'winter', 40°C is highly unusual, making it a contextual anomaly.",
    "distractors": {
      "A": "A point anomaly would be a universally impossible temperature (e.g. 150°C).",
      "C": "A collective anomaly involves an anomalous sequence of points.",
      "D": "Data duplication is duplicate record creation."
    },
    "keyTakeaway": "Summer 40°C (normal) vs. Winter 40°C (anomalous) is the classic textbook example of a contextual anomaly.",
    "difficulty": "Moderate",
    "tags": [
      "Contextual Anomaly",
      "Examples"
    ]
  },
  {
    "id": 91,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "A sudden unusual sequence of network traffic is an example of:",
    "options": {
      "A": "Collective anomaly",
      "B": "Normalization",
      "C": "Feature scaling",
      "D": "Label encoding"
    },
    "correctAnswer": "A",
    "explanation": "An unusual continuous sequence or sequence burst of network packets (such as in a denial-of-service attack) represents a collective anomaly, where the entire aggregate pattern signals malicious activity.",
    "distractors": {
      "B": "Normalization scales numerical data into a standard range.",
      "C": "Feature scaling normalizes continuous variables.",
      "D": "Label encoding converts categorical strings to integer codes."
    },
    "keyTakeaway": "An unusual sequence of network packets represents a collective anomaly.",
    "difficulty": "Moderate",
    "tags": [
      "Collective Anomaly",
      "Network Security"
    ]
  },
  {
    "id": 92,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "Isolation Forest detects anomalies by:",
    "options": {
      "A": "Isolating observations using random partitions",
      "B": "Calculating only mean values",
      "C": "Using decision boundaries from labeled classes",
      "D": "Performing sentiment analysis"
    },
    "correctAnswer": "A",
    "explanation": "Isolation Forest builds an ensemble of isolation trees (iTrees) by randomly selecting a feature and randomly selecting a split value between the min and max values to partition and isolate data points.",
    "distractors": {
      "B": "Isolation Forest uses tree-based space partitioning, not merely arithmetic means.",
      "C": "Isolation Forest is unsupervised and does not rely on labeled classes.",
      "D": "Sentiment analysis is an NLP task."
    },
    "keyTakeaway": "Isolation Forest isolates outliers by recursive random hyperplane partitioning.",
    "difficulty": "Moderate",
    "tags": [
      "Isolation Forest",
      "Algorithms"
    ]
  },
  {
    "id": 93,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "In Isolation Forest, anomalies are generally:",
    "options": {
      "A": "Easier to isolate",
      "B": "Always harder to isolate",
      "C": "Identical to normal points",
      "D": "Ignored during training"
    },
    "correctAnswer": "A",
    "explanation": "Because anomalies are few and have extreme attribute values, they reside in sparse regions of the feature space and require noticeably fewer random splits to isolate, resulting in shorter average path lengths in the isolation trees.",
    "distractors": {
      "B": "Normal dense cluster points require many splits and are harder to isolate (longer paths).",
      "C": "Anomalies reside in sparse regions far from normal points.",
      "D": "Anomalies are explicitly the target of detection."
    },
    "keyTakeaway": "In Isolation Forest: Anomalies = Shorter path lengths (fewer random splits to isolate).",
    "difficulty": "Easy",
    "tags": [
      "Isolation Forest",
      "Path Length"
    ]
  },
  {
    "id": 94,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "One-Class SVM is mainly used for:",
    "options": {
      "A": "Learning a boundary around normal data",
      "B": "Predicting continuous house prices",
      "C": "Text tokenization",
      "D": "Time series decomposition"
    },
    "correctAnswer": "A",
    "explanation": "One-Class SVM trains exclusively on normal instances (inliers), projecting the data into a high-dimensional kernel feature space to learn a tight non-linear boundary enclosing normal data; points outside this boundary are classified as outliers.",
    "distractors": {
      "B": "Predicting house prices is continuous regression (e.g. SVR).",
      "C": "Text tokenization is an NLP preprocessing step.",
      "D": "Time series decomposition separates trend, seasonality, and noise."
    },
    "keyTakeaway": "One-Class SVM learns a tight decision boundary enclosing normal data to detect outliers.",
    "difficulty": "Moderate",
    "tags": [
      "One-Class SVM",
      "Algorithms"
    ]
  },
  {
    "id": 95,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "DBSCAN stands for:",
    "options": {
      "A": "Density-Based Spatial Clustering of Applications with Noise",
      "B": "Data-Based Statistical Classification and Normalization",
      "C": "Dynamic Binary System Clustering Algorithm Network",
      "D": "Density-Based Supervised Classification Algorithm"
    },
    "correctAnswer": "A",
    "explanation": "DBSCAN stands for Density-Based Spatial Clustering of Applications with Noise, a pioneering unsupervised clustering algorithm proposed by Ester et al. in 1996.",
    "distractors": {
      "B": "Incorrect expansion.",
      "C": "Incorrect expansion.",
      "D": "Incorrect expansion."
    },
    "keyTakeaway": "DBSCAN = Density-Based Spatial Clustering of Applications with Noise.",
    "difficulty": "Easy",
    "tags": [
      "DBSCAN",
      "Nomenclature"
    ]
  },
  {
    "id": 96,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "DBSCAN identifies clusters based on:",
    "options": {
      "A": "Density of data points",
      "B": "Only class labels",
      "C": "Linear regression coefficients",
      "D": "Neural network weights"
    },
    "correctAnswer": "A",
    "explanation": "DBSCAN defines clusters as continuous regions of high point density separated by contiguous regions of low point density, parameterized by epsilon (eps radius) and min_samples.",
    "distractors": {
      "B": "DBSCAN is an unsupervised algorithm and requires no class labels.",
      "C": "Linear regression coefficients relate to parametric regression.",
      "D": "DBSCAN does not use neural network weights."
    },
    "keyTakeaway": "DBSCAN groups contiguous high-density regions into clusters and marks low-density points as noise.",
    "difficulty": "Easy",
    "tags": [
      "DBSCAN",
      "Density",
      "Clustering"
    ]
  },
  {
    "id": 97,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "In DBSCAN, points that do not belong to any cluster may be classified as:",
    "options": {
      "A": "Noise",
      "B": "Root nodes",
      "C": "Regression outputs",
      "D": "Features"
    },
    "correctAnswer": "A",
    "explanation": "Points that are neither core points (having at least min_samples within distance eps) nor density-reachable border points are classified by DBSCAN as Noise (typically labeled as cluster -1), making it a natural anomaly detector.",
    "distractors": {
      "B": "Root nodes are the origins of decision trees.",
      "C": "Regression outputs are continuous predictions.",
      "D": "Features are the dimension columns of data."
    },
    "keyTakeaway": "In DBSCAN, points situated in low-density regions that belong to no cluster are labeled as Noise (-1).",
    "difficulty": "Easy",
    "tags": [
      "DBSCAN",
      "Noise",
      "Outliers"
    ]
  },
  {
    "id": 98,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "Which of the following is an application of anomaly detection?",
    "options": {
      "A": "Fraud detection",
      "B": "Network security",
      "C": "Machine fault detection",
      "D": "All of the above"
    },
    "correctAnswer": "D",
    "explanation": "Anomaly detection is vital across financial banking (detecting fraudulent transactions), cybersecurity (detecting network intrusions and malware), and industrial IoT (predictive maintenance and machinery equipment failure).",
    "distractors": {
      "A": "Fraud detection is a classic anomaly use case, but so are B and C.",
      "B": "Network intrusion detection is a primary application, but so are A and C.",
      "C": "Industrial fault detection relies heavily on anomaly detection, making 'All of the above' correct."
    },
    "keyTakeaway": "Anomaly detection powers fraud detection, cyber network security, and industrial fault monitoring.",
    "difficulty": "Easy",
    "tags": [
      "Anomaly Detection",
      "Applications"
    ]
  },
  {
    "id": 99,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "Which metric is particularly useful when evaluating rare anomaly detection events?",
    "options": {
      "A": "Precision",
      "B": "Recall",
      "C": "F1-score",
      "D": "All of the above"
    },
    "correctAnswer": "D",
    "explanation": "Because anomalies represent severe class imbalance (e.g. 0.01% of samples), standard accuracy is misleading. Precision (minimizing false alarms), Recall (catching all anomalies), and F1-score (harmonic mean) are essential evaluation metrics.",
    "distractors": {
      "A": "Precision evaluates false positive rate, but recall and F1 are also critical.",
      "B": "Recall measures coverage of true anomalies, but precision and F1 are also critical.",
      "C": "F1-score harmonizes both, making 'All of the above' the complete correct answer."
    },
    "keyTakeaway": "Precision, Recall, and F1-score are the vital evaluation metrics for imbalanced anomaly detection.",
    "difficulty": "Easy",
    "tags": [
      "Evaluation Metrics",
      "Imbalanced Data",
      "F1-Score"
    ]
  },
  {
    "id": 100,
    "sectionId": "G",
    "sectionTitle": "Section G: Anomaly Detection & Unsupervised Learning",
    "question": "In anomaly detection, a False Positive means:",
    "options": {
      "A": "A normal observation incorrectly classified as anomalous",
      "B": "An actual anomaly correctly identified",
      "C": "An anomaly incorrectly classified as normal",
      "D": "A normal observation correctly identified"
    },
    "correctAnswer": "A",
    "explanation": "A False Positive (Type I error) occurs when the system raises a false alarm by classifying a benign, completely normal observation as an anomaly.",
    "distractors": {
      "B": "An actual anomaly correctly identified is a True Positive (TP).",
      "C": "An anomaly incorrectly classified as normal is a False Negative (FN / Type II error).",
      "D": "A normal observation correctly identified is a True Negative (TN)."
    },
    "keyTakeaway": "False Positive (Type I error) = Normal event mistakenly flagged as an anomaly (false alarm).",
    "difficulty": "Moderate",
    "tags": [
      "False Positive",
      "Confusion Matrix",
      "Evaluation"
    ]
  }
];

module.exports = {
  unit3Sections,
  unit3RevisionSheet,
  unit3Questions
};
