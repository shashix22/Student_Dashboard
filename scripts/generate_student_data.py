import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import json

# Set random seed for reproducibility
np.random.seed(42)

# Generate synthetic student dataset
def generate_student_data(n_students=500):
    """Generate synthetic student data with realistic correlations"""
    
    # Generate base cognitive skills (0-100 scale)
    comprehension = np.random.normal(70, 15, n_students)
    attention = np.random.normal(65, 18, n_students)
    focus = np.random.normal(68, 16, n_students)
    retention = np.random.normal(72, 14, n_students)
    
    # Clip values to realistic ranges
    comprehension = np.clip(comprehension, 20, 100)
    attention = np.clip(attention, 15, 100)
    focus = np.clip(focus, 20, 100)
    retention = np.clip(retention, 25, 100)
    
    # Generate assessment scores with realistic correlations to cognitive skills
    # Higher cognitive skills should generally lead to better assessment scores
    assessment_score = (
        0.3 * comprehension + 
        0.25 * attention + 
        0.2 * focus + 
        0.25 * retention + 
        np.random.normal(0, 8, n_students)  # Add some noise
    )
    assessment_score = np.clip(assessment_score, 0, 100)
    
    # Generate engagement time (minutes) - correlated with attention and focus
    engagement_time = (
        0.4 * attention + 
        0.4 * focus + 
        0.2 * comprehension + 
        np.random.normal(20, 10, n_students)
    )
    engagement_time = np.clip(engagement_time, 5, 120)
    
    first_names = ['Aarav', 'Vivaan', 'Aditya', 'Vihaan', 'Arjun', 'Sai', 'Reyansh', 'Ayaan', 
                   'Krishna', 'Ishaan', 'Shaurya', 'Atharv', 'Advik', 'Pranav', 'Rishabh',
                   'Ananya', 'Diya', 'Priya', 'Kavya', 'Anika', 'Ishika', 'Tara', 'Sara',
                   'Myra', 'Aanya', 'Pari', 'Fatima', 'Riya', 'Kiara', 'Arya']
    last_names = ['Sharma', 'Verma', 'Singh', 'Kumar', 'Gupta', 'Agarwal', 'Jain', 'Bansal',
                  'Patel', 'Shah', 'Mehta', 'Joshi', 'Desai', 'Modi', 'Reddy', 'Nair',
                  'Iyer', 'Menon', 'Pillai', 'Rao', 'Krishnan', 'Srinivasan', 'Bhat']
    classes = ['Math A', 'Math B', 'Science A', 'Science B', 'English A', 'English B', 
               'History A', 'History B', 'Art A', 'Art B']
    
    names = [f"{np.random.choice(first_names)} {np.random.choice(last_names)}" 
             for _ in range(n_students)]
    student_classes = np.random.choice(classes, n_students)
    
    # Create DataFrame
    df = pd.DataFrame({
        'student_id': [f'STU{str(i+1).zfill(4)}' for i in range(n_students)],
        'name': names,
        'class': student_classes,
        'comprehension': np.round(comprehension, 1),
        'attention': np.round(attention, 1),
        'focus': np.round(focus, 1),
        'retention': np.round(retention, 1),
        'assessment_score': np.round(assessment_score, 1),
        'engagement_time': np.round(engagement_time, 1)
    })
    
    return df

# Generate the dataset
print("Generating synthetic student dataset...")
df = generate_student_data(500)

# Basic statistics
print("\n=== DATASET OVERVIEW ===")
print(f"Total students: {len(df)}")
print(f"Classes: {df['class'].nunique()}")
print("\nDataset shape:", df.shape)
print("\nFirst 5 rows:")
print(df.head())

print("\n=== DESCRIPTIVE STATISTICS ===")
numeric_cols = ['comprehension', 'attention', 'focus', 'retention', 'assessment_score', 'engagement_time']
print(df[numeric_cols].describe())

# Correlation analysis
print("\n=== CORRELATION ANALYSIS ===")
correlation_matrix = df[numeric_cols].corr()
print("Correlation with Assessment Score:")
correlations_with_score = correlation_matrix['assessment_score'].sort_values(ascending=False)
print(correlations_with_score)

# Save correlation data for dashboard
correlation_data = {
    'correlations': correlations_with_score.to_dict(),
    'correlation_matrix': correlation_matrix.to_dict()
}

# Class-wise analysis
print("\n=== CLASS-WISE ANALYSIS ===")
class_stats = df.groupby('class')[numeric_cols].mean().round(2)
print("Average scores by class:")
print(class_stats)

# Save dataset and analysis results
df.to_csv('scripts/student_data.csv', index=False)
print(f"\nDataset saved to student_data.csv")

# Save analysis results as JSON for dashboard
analysis_results = {
    'total_students': len(df),
    'total_classes': df['class'].nunique(),
    'avg_assessment_score': float(df['assessment_score'].mean()),
    'avg_comprehension': float(df['comprehension'].mean()),
    'avg_attention': float(df['attention'].mean()),
    'avg_focus': float(df['focus'].mean()),
    'avg_retention': float(df['retention'].mean()),
    'avg_engagement_time': float(df['engagement_time'].mean()),
    'correlations_with_score': correlations_with_score.to_dict(),
    'class_stats': class_stats.to_dict(),
    'top_performers': df.nlargest(10, 'assessment_score')[['student_id', 'name', 'class', 'assessment_score']].to_dict('records'),
    'bottom_performers': df.nsmallest(10, 'assessment_score')[['student_id', 'name', 'class', 'assessment_score']].to_dict('records')
}

with open('scripts/analysis_results.json', 'w') as f:
    json.dump(analysis_results, f, indent=2)

print("Analysis results saved to analysis_results.json")
print("\n=== DATA GENERATION COMPLETE ===")
