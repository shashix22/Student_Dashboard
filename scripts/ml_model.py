import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
from sklearn.preprocessing import StandardScaler
import joblib
import json

# Load the generated dataset
print("Loading student dataset...")
df = pd.read_csv('scripts/student_data.csv')

# Prepare features and target
feature_cols = ['comprehension', 'attention', 'focus', 'retention', 'engagement_time']
X = df[feature_cols]
y = df['assessment_score']

print(f"Features: {feature_cols}")
print(f"Target: assessment_score")
print(f"Dataset shape: {X.shape}")

# Split the data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

print(f"\nTraining set: {X_train.shape}")
print(f"Test set: {X_test.shape}")

# Train Random Forest model
print("\n=== TRAINING RANDOM FOREST MODEL ===")
rf_model = RandomForestRegressor(n_estimators=100, random_state=42)
rf_model.fit(X_train, y_train)

# Make predictions
rf_train_pred = rf_model.predict(X_train)
rf_test_pred = rf_model.predict(X_test)

# Evaluate Random Forest
rf_train_r2 = r2_score(y_train, rf_train_pred)
rf_test_r2 = r2_score(y_test, rf_test_pred)
rf_train_rmse = np.sqrt(mean_squared_error(y_train, rf_train_pred))
rf_test_rmse = np.sqrt(mean_squared_error(y_test, rf_test_pred))
rf_test_mae = mean_absolute_error(y_test, rf_test_pred)

print(f"Random Forest Results:")
print(f"Training R²: {rf_train_r2:.4f}")
print(f"Test R²: {rf_test_r2:.4f}")
print(f"Training RMSE: {rf_train_rmse:.4f}")
print(f"Test RMSE: {rf_test_rmse:.4f}")
print(f"Test MAE: {rf_test_mae:.4f}")

# Feature importance
feature_importance = pd.DataFrame({
    'feature': feature_cols,
    'importance': rf_model.feature_importances_
}).sort_values('importance', ascending=False)

print(f"\nFeature Importance:")
print(feature_importance)

# Train Linear Regression for comparison
print("\n=== TRAINING LINEAR REGRESSION MODEL ===")
lr_model = LinearRegression()
lr_model.fit(X_train, y_train)

lr_train_pred = lr_model.predict(X_train)
lr_test_pred = lr_model.predict(X_test)

lr_train_r2 = r2_score(y_train, lr_train_pred)
lr_test_r2 = r2_score(y_test, lr_test_pred)
lr_train_rmse = np.sqrt(mean_squared_error(y_train, lr_train_pred))
lr_test_rmse = np.sqrt(mean_squared_error(y_test, lr_test_pred))
lr_test_mae = mean_absolute_error(y_test, lr_test_pred)

print(f"Linear Regression Results:")
print(f"Training R²: {lr_train_r2:.4f}")
print(f"Test R²: {lr_test_r2:.4f}")
print(f"Training RMSE: {lr_train_rmse:.4f}")
print(f"Test RMSE: {lr_test_rmse:.4f}")
print(f"Test MAE: {lr_test_mae:.4f}")

# Save the best model (Random Forest)
joblib.dump(rf_model, 'scripts/assessment_predictor_model.pkl')
print(f"\nRandom Forest model saved to assessment_predictor_model.pkl")

sample_students = df.sample(20, random_state=42)
sample_predictions = rf_model.predict(sample_students[feature_cols])
sample_students_with_pred = sample_students.copy()
sample_students_with_pred['predicted_score'] = sample_predictions
sample_students_with_pred['prediction_error'] = abs(sample_students_with_pred['assessment_score'] - sample_predictions)

def generate_advice_for_student(student_row):
    """Generate personalized advice based on student's weakest cognitive skills"""
    skills = {
        'comprehension': student_row['comprehension'],
        'attention': student_row['attention'], 
        'focus': student_row['focus'],
        'retention': student_row['retention'],
        'engagement_time': student_row['engagement_time']
    }
    
    # Find two weakest skills
    sorted_skills = sorted(skills.items(), key=lambda x: x[1])
    weakest_skills = sorted_skills[:2]
    
    advice_map = {
        'comprehension': [
            "Break down complex concepts into smaller, digestible parts",
            "Use visual aids and diagrams to support understanding", 
            "Practice active reading with summarization techniques",
            "Engage in peer teaching to reinforce comprehension"
        ],
        'attention': [
            "Use the Pomodoro Technique: 25-minute focused sessions",
            "Eliminate distractions in your study environment",
            "Practice mindfulness meditation to improve focus",
            "Take regular breaks to maintain attention span"
        ],
        'focus': [
            "Create a dedicated, distraction-free study space",
            "Use website blockers during study time", 
            "Practice deep breathing exercises before studying",
            "Start with shorter study sessions and gradually increase"
        ],
        'retention': [
            "Use spaced repetition apps like Anki or Quizlet",
            "Create flashcards for key concepts and facts",
            "Practice retrieval with self-testing",
            "Use the method of loci (memory palace technique)"
        ],
        'engagement_time': [
            "Start with 15-minute study blocks and gradually increase",
            "Use gamification apps to make learning more engaging",
            "Find study partners for accountability", 
            "Set small, achievable daily goals"
        ]
    }
    
    advice = []
    for skill, score in weakest_skills:
        skill_advice = np.random.choice(advice_map[skill], 2, replace=False)
        advice.extend(skill_advice)
    
    return advice

# Add personalized advice to sample students
sample_students_with_pred['personalized_advice'] = sample_students_with_pred.apply(
    generate_advice_for_student, axis=1
)

# Save ML results
ml_results = {
    'model_performance': {
        'random_forest': {
            'test_r2': float(rf_test_r2),
            'test_rmse': float(rf_test_rmse),
            'test_mae': float(rf_test_mae),
            'train_r2': float(rf_train_r2)
        },
        'linear_regression': {
            'test_r2': float(lr_test_r2),
            'test_rmse': float(lr_test_rmse),
            'test_mae': float(lr_test_mae),
            'train_r2': float(lr_train_r2)
        }
    },
    'feature_importance': feature_importance.to_dict('records'),
    'sample_predictions': sample_students_with_pred[['student_id', 'name', 'assessment_score', 'predicted_score', 'prediction_error', 'personalized_advice']].to_dict('records'),
    'model_insights': {
        'best_model': 'Random Forest',
        'key_predictors': feature_importance.head(3)['feature'].tolist(),
        'prediction_accuracy': f"±{rf_test_mae:.1f} points on average",
        'advice_generated': f"Personalized recommendations for {len(sample_students_with_pred)} students"
    }
}

with open('scripts/ml_results.json', 'w') as f:
    json.dump(ml_results, f, indent=2)

print("ML results saved to ml_results.json")
print("\n=== ML MODEL TRAINING COMPLETE ===")
