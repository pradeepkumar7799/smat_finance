import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import pickle

print("Step 1: Loading dataset...")

data = pd.read_csv("crop_data.csv")

print("Step 2: Dataset loaded")
print(data.head())

X = data.drop("label", axis=1)
y = data["label"]

print("Step 3: Training model...")

model = RandomForestClassifier()
model.fit(X, y)

print("Step 4: Saving model...")

pickle.dump(model, open("model.pkl", "wb"))

print("✅ Model trained and saved successfully!")