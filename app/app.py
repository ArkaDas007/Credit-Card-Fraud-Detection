from flask import Flask, render_template, jsonify, request
import numpy as np
import joblib, os

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

model = joblib.load(
    os.path.join(BASE_DIR, "models", "xgb_fraud_model.pkl")
)
scaler = joblib.load(
    os.path.join(BASE_DIR, "models", "scaler.pkl")
)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods = ["POST"])
def predict():
    try:
        data = request.get_json()

        features = [
            "Time",
            "V1", "V2", "V3", "V4", "V5", "V6", "V7",
            "V8", "V9", "V10", "V11", "V12", "V13", "V14",
            "V15", "V16", "V17", "V18", "V19", "V20", "V21",
            "V22", "V23", "V24", "V25", "V26", "V27", "V28",
            "Amount"
        ]

        input_data = [float(data[feature]) for feature in features]

        input_array = np.array(input_data).reshape(1, -1)       #convert to numpy array
        scaled_data = scaler.transform(input_array)

        fraud_prob = model.predict_proba(scaled_data)[0][1]

        threshold = 0.50

        if fraud_prob >= threshold:
            prediction = "Fraudalent Transaction"
        else:
            prediction = "Legitimate Transaction"

        return jsonify({
            "prediction": prediction,
            "fraud_prob": round(float(fraud_prob) * 100, 2)
        })
    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 400

if __name__ == "__main__":
    app.run(debug = True)