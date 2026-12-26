
# ForgeAI V1 — Proposed Architecture

**Status:** Draft for team review
**Scope:** Architecture and data-flow design
**Implementation status:** Not implemented

## 1. Objective

ForgeAI is the proposed shared intelligence engine for CYRAX.

Its purpose is to receive security observations from ForgeLab, AttackLab, and NetWatch, process them through a consistent pipeline, and communicate detection results to the Command Center.

V1 focuses on defining the architecture and integration contract. It does not claim that the source modules or AI engine are already implemented.

## 2. High-Level Architecture

```text
+------------+  +------------+  +------------+
|  ForgeLab  |  |  AttackLab |  |  NetWatch  |
+------+-----+  +------+-----+  +------+-----+
       |               |               |
       +---------------+---------------+
                       |
                       v
             Common Event Data Contract
                       |
                       v
              ForgeAI Ingestion Layer
                       |
                       v
             Validation and Normalization
                       |
                       v
               Preprocessing Layer
                       |
                       v
                Feature Extraction
                       |
                       v
              Detection / ML Layer
                       |
                       v
               Detection Result
                       |
                       v
                Command Center
```

## 3. Main Components

### 3.1 Source Modules

- **ForgeLab:** Proposed source of file-analysis observations.
- **AttackLab:** Proposed source of security-testing observations.
- **NetWatch:** Proposed source of network-monitoring observations.

Each module should send observations using the common event contract while retaining module-specific information in its features.

The exact fields produced by each module must be confirmed with their implementations.

### 3.2 Common Event Data Contract

All incoming events should share a common envelope:

- `event_id`: unique event identifier.
- `timestamp`: event timestamp in UTC, using ISO 8601 format.
- `source_module`: originating module.
- `event_type`: category of observation.
- `asset_id`: identifier of the affected or observed asset, when available.
- `features`: module-specific observations.
- `metadata`: supplementary context.

Detailed field definitions and validation rules will be maintained in `docs/forgeai-data-contract.md`.

### 3.3 Ingestion Layer

The ingestion layer receives events from source modules.

Its responsibilities include:

- Accepting events through the agreed integration interface.
- Identifying the source module.
- Handling malformed or unsupported input.
- Passing valid events to validation and normalization.

The transport mechanism (HTTP API, message queue, or another approach) remains open for team review.

### 3.4 Validation and Normalization

This stage checks that incoming events follow the common data contract.

It should:

- Validate required fields and data types.
- Check timestamps and source identifiers.
- Normalize values where appropriate.
- Reject invalid events with a clear error.
- Preserve original events for traceability where appropriate.

### 3.5 Preprocessing

Preprocessing prepares validated observations for analysis.

Depending on the source and feature type, it may include:

- Handling missing values.
- Removing duplicate observations.
- Converting data types.
- Normalizing numerical values.
- Encoding categorical values.
- Checking for inconsistent or invalid values.

Preprocessing rules must be appropriate to each data type. Missing values should not automatically be replaced with zero.

### 3.6 Feature Extraction

Feature extraction transforms source observations into structured inputs for detection.

Potential feature families include:

- **File observations:** file size, entropy, section-related statistics, and import-related counts, if supplied by ForgeLab.
- **Network observations:** duration, packet count, byte count, protocol, and connection-related statistics, if supplied by NetWatch.
- **Security-testing observations:** test category, finding severity, and finding-related statistics, if supplied by AttackLab.

These are candidate features, not confirmed outputs of the existing modules.

### 3.7 Detection and ML Layer

The detection layer analyzes prepared features.

Candidate approaches for experimentation include:

- Rule-based baseline detection.
- Random Forest for supervised classification.
- Logistic Regression as a simple supervised baseline.
- Gradient Boosting as another supervised candidate.
- Isolation Forest for unsupervised anomaly detection.

The final algorithm must be selected after defining the detection task, available features, and reliable labels. Different data types may require different models.

### 3.8 Detection Results

ForgeAI should produce a structured result containing, at minimum:

- A result identifier.
- The originating event identifier.
- The source module.
- The detection outcome.
- A severity or risk level, when supported.
- A score, when the model produces a meaningful score.
- The model or rule version.
- A timestamp.
- An explanation or relevant indicators, when available.

A model score must not automatically be described as a probability.

### 3.9 Command Center Integration

The Command Center is the proposed destination for ForgeAI results.

It should be able to:

- Receive detection results.
- Associate each result with its originating event.
- Display the detection outcome and severity.
- Show relevant indicators and source information.
- Support investigation and review.

The exact API contract and communication mechanism will be agreed during integration.

## 4. Reliability and Security Considerations

The proposed design should account for:

- Authentication between modules and the shared engine.
- Authorization of event producers.
- Input validation and safe handling of untrusted data.
- Event identifiers for traceability and duplicate detection.
- Structured error handling.
- Logging of ingestion and detection activity.
- Versioning of the event contract.
- Protection of sensitive event data.

## 5. Proposed V1 Development Sequence

1. Agree on the common event contract.
2. Define sample events for each source module.
3. Implement and test event validation.
4. Define preprocessing rules for each event type.
5. Build an initial feature extraction pipeline.
6. Create a clearly labeled synthetic dataset.
7. Run baseline and candidate-model experiments.
8. Define the detection-result contract.
9. Review the integration design with the source modules and Command Center teams.

## 6. Current Scope and Limitations

This document describes a proposed architecture only.

At this stage, it does not establish that:

- ForgeLab, AttackLab, or NetWatch already produce the proposed event format.
- ForgeAI ingestion or preprocessing is implemented.
- Any ML model has been trained or evaluated.
- Detection performance has been measured.
- Command Center integration is operational.

These points require implementation and testing before they can be considered verified.

## 7. Open Decisions for Team Review

- Which communication mechanism should connect the source modules to ForgeAI?
- Which fields can each source module reliably provide?
- Should ForgeAI run as part of the backend or as a separate service?
- Which event types should be included in the first experiment?
- How should detection results be delivered to the Command Center?
- Which detection tasks have reliable labels for supervised learning?
