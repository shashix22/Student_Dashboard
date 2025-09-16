"""
Master script to run all data science pipeline scripts in the correct order
"""

import subprocess
import sys
import os

def run_script(script_name):
    """Run a Python script and handle any errors"""
    print(f"\n{'='*50}")
    print(f"RUNNING: {script_name}")
    print(f"{'='*50}")
    
    try:
        result = subprocess.run([sys.executable, script_name], 
                              capture_output=True, text=True, cwd='scripts')
        
        if result.returncode == 0:
            print(result.stdout)
            print(f"✅ {script_name} completed successfully!")
        else:
            print(f"❌ Error running {script_name}:")
            print(result.stderr)
            return False
            
    except Exception as e:
        print(f"❌ Exception running {script_name}: {e}")
        return False
    
    return True

def main():
    """Run all scripts in the correct order"""
    scripts = [
        'generate_student_data.py',
        'ml_model.py', 
        'student_clustering.py',
        'personalized_advice.py'
    ]
    
    print("🚀 Starting Student Performance Dashboard Data Pipeline")
    print(f"Running {len(scripts)} scripts in sequence...")
    
    for i, script in enumerate(scripts, 1):
        print(f"\n📊 Step {i}/{len(scripts)}: {script}")
        
        if not run_script(script):
            print(f"\n❌ Pipeline failed at step {i}: {script}")
            print("Please check the error messages above and fix any issues.")
            return False
    
    print(f"\n🎉 ALL SCRIPTS COMPLETED SUCCESSFULLY!")
    print("\n📁 Generated Files:")
    print("   • student_data.csv - Raw student dataset")
    print("   • analysis_results.json - Statistical analysis")
    print("   • assessment_predictor_model.pkl - ML model")
    print("   • ml_results.json - Model performance metrics")
    print("   • student_data_clustered.csv - Students with learning personas")
    print("   • clustering_results.json - Clustering analysis")
    print("   • personalized_advice.json - AI-generated recommendations")
    
    print("\n✨ Your Student Performance Dashboard is ready!")
    print("All components should now display real data from the ML pipeline.")
    
    return True

if __name__ == "__main__":
    main()
