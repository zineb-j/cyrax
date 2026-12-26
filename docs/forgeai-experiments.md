
# ForgeAI V1 — ML Experiment Plan

**Status:** Proposed experimental plan
**Version:** 1.0.0
**Implementation status:** Not started
**Dataset:** `data/forgeai/synthetic_events.jsonl`

## 1. Experiment Objectives

The objective of the initial ForgeAI experiments is to evaluate possible approaches for analyzing security observations received from ForgeLab, AttackLab, and NetWatch.

The experiments will focus on:

- Understanding the structure of each source's data.
- Identifying useful features for each event type.
- Establishing simple baseline approaches.
- Comparing candidate machine learning algorithms.
- Defining suitable evaluation metrics.
- Identifying limitations before using real security data.

No model has been trained or evaluated as part of this document.

## 2. Dataset Overview

The initial dataset contains 12 synthetic events.

| Source module | Event count | Event type |
|---|---:|---|
| ForgeLab | 4 | File observations |
| AttackLab | 4 | Security test results |
| NetWatch | 4 | Network observations |
| **Total** | **12** | |

The records contain illustrative labels:

- `benign`
- `suspicious`

These labels were assigned for demonstration purposes. They are not verified by security experts or derived from real-world incident investigations.

The dataset is intended for testing data ingestion, contract validation, and initial pipeline development. It is not sufficient for reliable model training or performance evaluation.

## 3. Data Preparation

Before any experiment, the pipeline should:

1. Load the JSONL dataset.
2. Parse each line as an independent JSON event.
3. Validate required fields.
4. Check event identifiers for duplicates.
5. Separate events by source module.
6. Inspect missing and inconsistent values.
7. Extract relevant features for each event type.
8. Keep labels separate from model input features.

The synthetic label must never be included as a predictive feature because this would cause target leakage.

## 4. Feature Selection

Feature extraction should be specific to each source.

### 4.1 ForgeLab — File Observations

Potential numerical features:

- `file_size_bytes`
- `entropy`
- `section_count`
- `suspicious_import_count`

Potential task: classify illustrative file observations as benign or suspicious.

### 4.2 AttackLab — Security Test Results

Potential features:

- `finding_count`
- `highest_severity`
- `test_type`

Potential task: analyze the relationship between security-test findings and their illustrative labels.

Categorical features must be encoded before being used by algorithms that require numerical input.

### 4.3 NetWatch — Network Observations

Potential features:

- `source_port`
- `destination_port`
- `packet_count`
- `byte_count`
- `duration_seconds`
- `protocol`

Potential task: identify unusual patterns in network observations.

These features are candidates. Their usefulness must be evaluated using representative data.

## 5. Candidate Algorithms

The following algorithms are candidates for experimentation, not selected or trained models.

| Algorithm | Approach | Proposed use |
|---|---|---|
| Rule-based baseline | Rules | Initial interpretable checks |
| Logistic Regression | Supervised | Simple classification baseline |
| Random Forest | Supervised | Classification using multiple decision trees |
| Gradient Boosting | Supervised | Compare boosted-tree classification |
| Isolation Forest | Unsupervised | Identify potential anomalies |

### 5.1 Rule-Based Baseline

A simple baseline uses predefined conditions to flag observations.

Advantages:
- Easy to interpret.
- Useful for initial pipeline testing.
- Does not require a trained model.

Limitations:
- Depends on manually defined rules.
- May not generalize to new patterns.

### 5.2 Logistic Regression

A supervised classification algorithm that estimates the relationship between input features and class labels.

It can provide a simple baseline for comparison when sufficient representative labeled data becomes available.

### 5.3 Random Forest

A supervised ensemble algorithm that combines multiple decision trees.

It can model nonlinear relationships and interactions between features.

### 5.4 Gradient Boosting

An ensemble approach that builds models sequentially to improve predictive performance.

It is another candidate for comparison on suitable structured datasets.

### 5.5 Isolation Forest

An unsupervised anomaly-detection algorithm.

It may help identify unusual observations when reliable labels are unavailable.

Its anomaly scores must be interpreted carefully and do not automatically represent malicious activity.

## 6. Evaluation Strategy

When a sufficiently representative labeled dataset becomes available, supervised models can be evaluated using:

- Accuracy: proportion of correct predictions.
- Precision: proportion of predicted positive cases that are actually positive.
- Recall: proportion of actual positive cases correctly identified.
- F1-score: harmonic mean of precision and recall.
- ROC-AUC: ability to distinguish between classes across classification thresholds.

For security detection, precision and recall are important because false positives and false negatives have different operational consequences.

For unsupervised anomaly detection, evaluation should use suitable anomaly labels or expert review where available.

A train/test split or cross-validation strategy should be selected based on dataset size, class distribution, and the intended deployment scenario.

With only 12 synthetic records, numerical performance metrics would not provide reliable evidence of real-world detection capability.

## 7. Experiment Workflow

```text
Synthetic JSONL Dataset
          |
          v
      Data Loading
          |
          v
    Contract Validation
          |
          v
   Source-Based Separation
          |
          v
     Feature Extraction
          |
          v
    Data Preprocessing
          |
          v
   Baseline and Candidate Models
          |
          v
     Model Evaluation
          |
          v
   Results and Comparison
```

## 8. Limitations and Risks

The current synthetic dataset has several limitations:

- Very small sample size.
- Artificially constructed observations.
- Simplified feature distributions.
- Demonstration labels rather than verified ground truth.
- No evidence of real-world class balance.
- No evidence of generalization to unseen security events.

Consequently, no model-performance claims should be made using this dataset.

## 9. Future Work

The next experimental phase should include:

1. Obtaining representative data from the source modules.
2. Confirming feature availability with each module owner.
3. Defining reliable labeling procedures.
4. Increasing dataset size and diversity.
5. Establishing suitable training and validation splits.
6. Comparing baseline and candidate algorithms.
7. Evaluating false-positive and false-negative behavior.
8. Documenting model versions and experiment results.
9. Preparing the detection-result format for Command Center integration.

## 10. Current Experiment Status

| Activity | Status |
|---|---|
| Synthetic dataset created | Completed |
| JSON parsing validation | Passed |
| Unique event ID validation | Passed |
| Required-field validation | Passed |
| Feature extraction implementation | Not started |
| ML model training | Not started |
| Model evaluation | Not started |
| Command Center integration | Not started |

**Conclusion:** ForgeAI V1 currently has a proposed architecture, a proposed common event contract, and a small synthetic dataset. The next phase is implementation and experimentation, after team review of the proposed design.
