# AI Code Error Explainer using Gemini API

A full-stack web application that allows users to paste broken code, analyzes it using the Google Gemini AI API, and provides a clear, beginner-friendly explanation along with the corrected code.

## Features

- 🧠 **AI-Powered Analysis**: Uses Google's Gemini 1.5 Pro to detect and explain bugs.
- 🎯 **Dual Explanations**: Provides both a technical explanation and a beginner-friendly analogy.
- 💻 **Multiple Languages**: Support for Python, JavaScript, Java, and C++.
- 🎨 **Modern Dark UI**: Premium, responsive user interface with neon accents and smooth animations.
- 📋 **One-Click Copy**: Easily copy the corrected code back to your clipboard.

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript, FontAwesome
- **Backend**: Python, Flask
- **AI Integration**: Google Generative AI (`google-generativeai`)
- **Environment Management**: `python-dotenv`

## Installation Steps

1. **Clone the repository** (or download the source code):
   ```bash
   git clone <repository_url>
   cd AI-Code-Error-Explainer
   ```

2. **Create a virtual environment (optional but recommended)**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up your environment variables**:
   - Create a file named `.env` in the root directory.
   - Add your Google Gemini API key:
     ```
     GEMINI_API_KEY=your_actual_api_key_here
     ```
     *(You can get a free API key from Google AI Studio)*

5. **Run the application**:
   ```bash
   python app.py
   ```

6. **Open your browser**:
   Navigate to `http://127.0.0.1:5000/`

## Screenshots

*(Add screenshots of your application here by saving images into the `screenshots/` folder and linking them below)*

- **Main Interface**: `![Main UI](screenshots/main.png)`
- **Results View**: `![Results](screenshots/results.png)`

## Future Improvements

- Add syntax highlighting to the code output block.
- Add text-to-speech (voice explanation) feature for accessibility.
- Support file uploads for analyzing whole scripts.
- Implement user accounts to save past errors and solutions.
