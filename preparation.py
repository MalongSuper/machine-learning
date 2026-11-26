# The user upload dataset, processing with pandas, and save the processed dataset to a new file.
# Used for the machine learning model training and evaluation.
import pandas as pd

# Load the dataset
def load_dataset(file_path):
    try:
        dataset = pd.read_csv(file_path)
        return dataset
    except Exception as e:
        print(f"Error loading dataset: {e}")
        return None


# Show basic information about the dataset
def show_dataset_info(dataset):
    try:
        print("Dataset Information:")
        print(dataset.info())
        print("\nDataset Description:")
        print(dataset.describe())
        print("\nMissing Values:")
        print(dataset.isnull().sum())
    except Exception as e:
        print(f"Error showing dataset info: {e}")

# Mark the target variable in the dataset
def mark_target_variable(dataset, target_column):
    try:
        if target_column in dataset.columns:
            X = dataset.drop(columns=[target_column])
            y = dataset[target_column]
            return X, y
        else:
            print(f"Target column '{target_column}' not found in the dataset.")
            return None, None
    except Exception as e:
        print(f"Error marking target variable: {e}")
        return None, None