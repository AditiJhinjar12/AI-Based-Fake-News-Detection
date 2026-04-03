# AI-Based Fake News Detection System

A professional web application designed to detect misinformation using Natural Language Processing (NLP) and Machine Learning. The backend leverages Python and scikit-learn to classify news as Real or Fake, and calculatess a Trust Score. The frontend offers a sleek, GenZ-styled UI with dark mode and smooth animations.

## Tech Stack
- **Backend:** Python, FastAPI, scikit-learn, NLTK, joblib
- **Frontend:** HTML, CSS (Vanilla with custom styling), JavaScript

## Project Structure
- `/backend/`: Contains the model training script (`model_trainer.py`), the FastAPI application (`app.py`), and dependencies (`requirements.txt`).
- `/frontend/`: Contains the UI components (`index.html`, `style.css`, `script.js`).

## Getting Started

Follow these steps to run the application locally.

### 1. Setup the Backend

1. Open your terminal and navigate to the project directory:
   ```bash
   cd "AI Project Aditi/backend"
   ```

2. (Optional but recommended) Create and activate a Python virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. Install the required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Train the AI Model (This prepares the `.pkl` files required by the server):
   ```bash
   python model_trainer.py
   ```

5. Start the FastAPI Server:
   ```bash
   uvicorn app:app --reload
   ```
   The backend API will now run on `http://127.0.0.1:8000`.

### 2. Run the Frontend

The frontend consists of static files, so you can simply double-click `frontend/index.html` to open it in your browser, or use a tool like Live Server in VS Code for hot-reloading.

### How it Works
1. Paste a news snippet into the input area.
2. Click **Check News**.
3. The frontend sends the text to the backend API.
4. The backend uses the trained TF-IDF Vectorizer and Logistic Regression model to predict the class and probability (Trust Score).
5. The result is returned and animated into the UI.

## Note on Model Data
Currently, `model_trainer.py` uses a tiny dummy dataset to ensure the project runs seamlessly out-of-the-box. To make it a true, highly-accurate AI, you should replace `DUMMY_DATA` with a large `.csv` file (e.g., the standard Fake News datasets available on Kaggle).
