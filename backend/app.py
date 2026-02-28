from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)   # <-- THIS LINE IS IMPORTANT

model = joblib.load("risk_model.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    features = np.array([[
        data["reportsWithin1km"],
        data["avgSeverity"],
        data["nearestDistance"],
        data["isNight"],
        data["reportDensity"]
    ]])

    prediction = model.predict(features)[0]

    return jsonify({"riskLevel": int(prediction)})

if __name__ == "__main__":
    app.run(debug=True)