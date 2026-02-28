import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib

# -----------------------------
# STEP 1: Create Sample Dataset
# -----------------------------

data = {
    "reportsWithin1km": [0,1,3,5,2,0,4,6,1,3],
    "avgSeverity": [0,2,4,5,3,0,4,5,1,3],
    "nearestDistance": [1000,800,300,100,500,1200,200,50,900,400],
    "isNight": [0,1,1,1,0,0,1,1,0,1],
    "reportDensity": [0,2,5,8,3,0,6,9,1,4],
    "riskLevel": [0,1,2,2,1,0,2,2,0,1]
}

df = pd.DataFrame(data)

# -----------------------------
# STEP 2: Split Data
# -----------------------------

X = df.drop("riskLevel", axis=1)
y = df["riskLevel"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# -----------------------------
# STEP 3: Train Model
# -----------------------------

model = RandomForestClassifier()
model.fit(X_train, y_train)

# -----------------------------
# STEP 4: Save Model
# -----------------------------

joblib.dump(model, "risk_model.pkl")

print("Model trained and saved!")