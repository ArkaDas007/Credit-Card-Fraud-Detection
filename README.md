# Credit Card Fraud Detection

An end-to-end Machine Learning web application that detects fraudulent credit card transactions using a trained XGBoost model.

The project focuses on handling highly imbalanced transaction data, comparing multiple classification models, evaluating fraud detection performance, and selecting an appropriate classification threshold.

# Features

- Detect fraudulent and legitimate credit card transactions
- XGBoost-based fraud detection
- Fraud probability for every prediction
- Quick Test using 3 predefined transaction samples
- Advanced Input for manually entering transaction features
- Classification threshold analysis
- Precision, Recall and F1 Score evaluation
- ROC-AUC evaluation
- Confusion Matrix analysis
- Feature scaling using a saved Scaler
- Flask-based web application
- Clean and minimal user interface
- End-to-end Machine Learning workflow

---

# Tech Stack

- Python
- Flask
- XGBoost
- Scikit-learn
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Joblib
- HTML
- CSS
- JavaScript
- Jupyter Notebook
- Git
- GitHub

---

# Project Structure
```
Credit-Card-Fraud-Detection/
│
├── app/
│ ├── app.py
│ │
│ ├── static/
│ │ ├── script.js
│ │ └── style.css
│ │
│ └── templates/
│ └── index.html
│
├── data/
│ └── creditcard.csv
│
├── models/
│ ├── scaler.pkl
│ └── xgb_fraud_model.pkl
│
├── notebook/
│ └── credit_card_fraud_detection.ipynb
│
├── requirements.txt
├── README.md
└── .gitignore
```

---

# Machine Learning Workflow

1. Data Loading
2. Data Cleaning
3. Exploratory Data Analysis (EDA)
4. Class Distribution Analysis
5. Data Preprocessing
6. Train-Test Split
7. Feature Scaling
8. Handling Class Imbalance
9. Model Training
10. Model Comparison
11. Model Evaluation
12. Confusion Matrix Analysis
13. ROC-AUC Evaluation
14. Classification Threshold Analysis
15. Final Model Selection
16. Model and Scaler Saving with Joblib
17. Flask Web Application
18. Frontend-Backend Integration
19. Real-time Prediction with Fraud Probability

---

---

# Dataset

> The dataset is excluded from the GitHub repository because the CSV file exceeds GitHub's 100 MB file size limit.

The project uses the Credit Card Fraud Detection dataset containing anonymized transaction features.
The main features include:

- `Time`
- `V1` to `V28`
- `Amount`
- `Class`

Where:

- `Class = 0` → Legitimate Transaction
- `Class = 1` → Fraudulent Transaction

The dataset is highly imbalanced, making accuracy alone unsuitable for evaluating the model.

Therefore, the project primarily focuses on:

- Precision
- Recall
- F1 Score
- ROC-AUC
- Confusion Matrix

---

---

# Models Compared

The following classification models were evaluated:

- Logistic Regression
- Random Forest
- XGBoost (Selected)

XGBoost was selected as the final model because it provided a strong balance between precision and recall while achieving the highest ROC-AUC among the evaluated models.

---

---

# Web Application

The project includes a Flask-based web application for interacting with the trained model.

### Quick Test

Users can select from three predefined transaction samples:

- Sample 1
- Sample 2
- Sample 3

This allows users to test the trained model without manually entering all the anonymized features.

### Advanced Input

An Advanced Input section is also provided for users who understand the dataset features.

Users can manually enter: Time, V1-V28 and Amount

The application then sends the transaction data to the Flask backend for prediction.

---

# Run Locally

Clone the repository:

```bash
git clone https://github.com/ArkaDas007/Credit-Card-Fraud-Detection.git
```

Go into the project folder:

```bash
cd Credit-Card-Fraud-Detection
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run the application:

```bash
python app.py
```

Open your browser:

```
http://127.0.0.1:5000
```

# Live Demo

https://credit-card-fraud-detection-1ihs.onrender.com

---

## 👨‍💻 Author

**Arka Pratim Das**

B.Tech (Information Technology)

Machine Learning & AI Enthusiast
