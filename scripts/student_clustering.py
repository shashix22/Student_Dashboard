import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt
import json

# Load the dataset
print("Loading student dataset for clustering...")
df = pd.read_csv('scripts/student_data.csv')

# Prepare features for clustering
cluster_features = ['comprehension', 'attention', 'focus', 'retention', 'engagement_time']
X_cluster = df[cluster_features]

print(f"Clustering features: {cluster_features}")
print(f"Dataset shape: {X_cluster.shape}")

# Standardize features for clustering
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X_cluster)

# Determine optimal number of clusters using elbow method
print("\n=== DETERMINING OPTIMAL CLUSTERS ===")
inertias = []
k_range = range(2, 11)

for k in k_range:
    kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
    kmeans.fit(X_scaled)
    inertias.append(kmeans.inertia_)

# Choose k=4 for interpretable learning personas
optimal_k = 4
print(f"Using k={optimal_k} clusters for learning personas")

# Perform clustering
kmeans = KMeans(n_clusters=optimal_k, random_state=42, n_init=10)
cluster_labels = kmeans.fit_predict(X_scaled)

# Add cluster labels to dataframe
df_clustered = df.copy()
df_clustered['cluster'] = cluster_labels

# Analyze clusters
print(f"\n=== CLUSTER ANALYSIS ===")
cluster_stats = df_clustered.groupby('cluster')[cluster_features + ['assessment_score']].mean().round(2)
cluster_counts = df_clustered['cluster'].value_counts().sort_index()

print("Cluster sizes:")
print(cluster_counts)
print("\nCluster characteristics (average values):")
print(cluster_stats)

# Define learning personas based on cluster characteristics
def define_personas(cluster_stats):
    personas = {}
    
    for cluster_id in cluster_stats.index:
        stats = cluster_stats.loc[cluster_id]
        
        # Analyze characteristics
        high_comprehension = stats['comprehension'] > 70
        high_attention = stats['attention'] > 65
        high_focus = stats['focus'] > 68
        high_retention = stats['retention'] > 72
        high_engagement = stats['engagement_time'] > 60
        high_performance = stats['assessment_score'] > 70
        
        # Define persona based on strengths and weaknesses
        if high_performance and high_comprehension and high_attention:
            persona = {
                'name': 'High Achiever',
                'description': 'Excels across all cognitive skills with strong performance',
                'strengths': ['Comprehension', 'Attention', 'Overall Performance'],
                'recommendations': ['Advanced challenges', 'Peer mentoring opportunities', 'Independent projects']
            }
        elif high_comprehension and high_retention but not high_attention:
            persona = {
                'name': 'Deep Thinker',
                'description': 'Strong comprehension and retention but may struggle with sustained attention',
                'strengths': ['Comprehension', 'Retention'],
                'recommendations': ['Break tasks into shorter segments', 'Use visual aids', 'Provide quiet study environments']
            }
        elif high_attention and high_engagement but not high_comprehension:
            persona = {
                'name': 'Engaged Learner',
                'description': 'Highly engaged and attentive but may need support with complex concepts',
                'strengths': ['Attention', 'Engagement'],
                'recommendations': ['Scaffolded learning', 'Hands-on activities', 'Collaborative learning']
            }
        else:
            persona = {
                'name': 'Developing Learner',
                'description': 'Shows potential but needs support across multiple areas',
                'strengths': ['Growth mindset'],
                'recommendations': ['Personalized support', 'Skill-building exercises', 'Regular check-ins']
            }
        
        personas[cluster_id] = persona
    
    return personas

personas = define_personas(cluster_stats)

print(f"\n=== LEARNING PERSONAS ===")
for cluster_id, persona in personas.items():
    count = cluster_counts[cluster_id]
    print(f"\nCluster {cluster_id}: {persona['name']} ({count} students)")
    print(f"Description: {persona['description']}")
    print(f"Strengths: {', '.join(persona['strengths'])}")
    print(f"Recommendations: {', '.join(persona['recommendations'])}")

# Get sample students for each cluster
cluster_samples = {}
for cluster_id in range(optimal_k):
    cluster_students = df_clustered[df_clustered['cluster'] == cluster_id]
    sample_students = cluster_students.sample(min(5, len(cluster_students)), random_state=42)
    cluster_samples[cluster_id] = sample_students[['student_id', 'name', 'class'] + cluster_features + ['assessment_score']].to_dict('records')

# Save clustering results
clustering_results = {
    'optimal_clusters': optimal_k,
    'cluster_counts': cluster_counts.to_dict(),
    'cluster_stats': cluster_stats.to_dict(),
    'personas': personas,
    'cluster_samples': cluster_samples,
    'clustering_insights': {
        'total_students_clustered': len(df_clustered),
        'most_common_persona': personas[cluster_counts.idxmax()]['name'],
        'persona_distribution': {personas[k]['name']: int(v) for k, v in cluster_counts.items()}
    }
}

with open('scripts/clustering_results.json', 'w') as f:
    json.dump(clustering_results, f, indent=2)

# Save clustered dataset
df_clustered.to_csv('scripts/student_data_clustered.csv', index=False)

print(f"\nClustering results saved to clustering_results.json")
print(f"Clustered dataset saved to student_data_clustered.csv")
print("\n=== STUDENT CLUSTERING COMPLETE ===")
