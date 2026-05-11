import os
import json
# pyrefly: ignore [missing-import]
from flask import Flask, render_template, request, jsonify
import google.generativeai as genai
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Configure Gemini API
# It assumes GEMINI_API_KEY is set in the environment or .env file
genai.configure(api_key=os.environ.get("GEMINI_API_KEY"))

# Use the latest recommended model for general text/code tasks
model = genai.GenerativeModel('gemini-2.5-flash')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/analyze', methods=['POST'])
def analyze_code():
    data = request.json
    if not data or 'code' not in data:
        return jsonify({'error': 'No code provided.'}), 400
    
    code = data.get('code')
    language = data.get('language', 'Python')
    
    prompt = f"""
    You are an expert programming assistant. Analyze the following {language} code for errors.
    Identify any bugs, syntax errors, or logical issues.
    
    Provide your response in strict JSON format with exactly the following keys:
    - "error_type": A short description of the type of error (e.g., "SyntaxError", "IndentationError", "Logical Error", "No Error").
    - "explanation": A detailed, technical explanation of why the error occurred.
    - "corrected_code": The full corrected version of the code. If no error is found, provide the original or slightly optimized code.
    - "beginner_explanation": A simple, easy-to-understand explanation for a beginner programmer.
    
    Do not use markdown code blocks around the JSON output, just return the raw JSON object.

    Code to analyze:
    ```{language}
    {code}
    ```
    """
    
    try:
        response = model.generate_content(prompt)
        text_response = response.text
        
        # In case the model wraps the JSON in markdown blocks like ```json ... ```
        if text_response.startswith('```'):
            text_response = text_response.split('\n', 1)[1]
        if text_response.endswith('```\n'):
            text_response = text_response.rsplit('\n', 2)[0]
        elif text_response.endswith('```'):
            text_response = text_response.rsplit('\n', 1)[0]
            
        # Parse JSON
        result = json.loads(text_response.strip())
        return jsonify(result)
        
    except json.JSONDecodeError:
        return jsonify({
            'error': 'Failed to parse AI response.',
            'raw_response': response.text
        }), 500
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
