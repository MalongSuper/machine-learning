# Call every machine learning for this system using scikit-learn and keras libraries
# Supervised Learning (Linear Regression, Logistic Regression, Decision Tree, Random Forest, Support Vector Machine, K-Nearest Neighbors)
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier

# Statistical Learning (Naive Bayes, Gradient Boosting, AdaBoost)
from sklearn.naive_bayes import GaussianNB, MultinomialNB, BernoulliNB, CategoricalNB
from sklearn.ensemble import GradientBoostingClassifier, AdaBoostClassifier, BaggingClassifier

# Unsupervised Learning (K-Means, Hierarchical Clustering, DBSCAN, PCA)
from sklearn.cluster import KMeans, AgglomerativeClustering, DBSCAN
from sklearn.decomposition import PCA

# Neural Networks (MLP, CNN, RNN, LSTM, GRU)
from keras.models import Sequential
from keras.layers import Dense, Conv2D, MaxPooling2D, Flatten, LSTM, GRU, Dropout

# Natural Language Processing (Text Classification, Sentiment Analysis, Named Entity Recognition)
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer


# Call every machine learning for this system using scikit-learn and keras libraries
linear_regression_model = LinearRegression()
logistic_regression_model = LogisticRegression()
decision_tree_model = DecisionTreeClassifier()
random_forest_model = RandomForestClassifier()
support_vector_machine_model = SVC()
k_nearest_neighbors_model = KNeighborsClassifier()

naive_bayes_model = GaussianNB()
multinomial_nb_model = MultinomialNB()
bernoulli_nb_model = BernoulliNB()
categorical_nb_model = CategoricalNB()
gradient_boosting_model = GradientBoostingClassifier()
adaboost_model = AdaBoostClassifier()
bagging_model = BaggingClassifier()

kmeans_model = KMeans()
hierarchical_clustering_model = AgglomerativeClustering()
dbscan_model = DBSCAN()
pca_model = PCA()

mlp_model = Sequential()
mlp_model.add(Dense(units=64, activation='relu', input_dim=100))
mlp_model.add(Dense(units=32, activation='relu'))
mlp_model.add(Dense(units=1, activation='sigmoid')) 

cnn_model = Sequential()
cnn_model.add(Conv2D(filters=32, kernel_size=(3, 3), activation='relu', input_shape=(64, 64, 3)))
cnn_model.add(MaxPooling2D(pool_size=(2, 2)))
cnn_model.add(Flatten())
cnn_model.add(Dense(units=64, activation='relu'))
cnn_model.add(Dense(units=1, activation='sigmoid'))