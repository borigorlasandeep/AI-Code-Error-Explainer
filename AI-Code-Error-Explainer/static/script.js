document.addEventListener('DOMContentLoaded', () => {
    const analyzeBtn = document.getElementById('analyze-btn');
    const codeInput = document.getElementById('code-input');
    const languageSelect = document.getElementById('language');
    const loadingDiv = document.getElementById('loading');
    const resultSection = document.getElementById('result-section');
    const errorMessageDiv = document.getElementById('error-message');
    const errorText = document.getElementById('error-text');
    const copyBtn = document.getElementById('copy-btn');

    // Result elements
    const resErrorType = document.getElementById('res-error-type');
    const resExplanation = document.getElementById('res-explanation');
    const resBeginnerExplanation = document.getElementById('res-beginner-explanation');
    const resCorrectedCode = document.getElementById('res-corrected-code');

    analyzeBtn.addEventListener('click', async () => {
        const code = codeInput.value.trim();
        const language = languageSelect.value;

        if (!code) {
            showError('Please enter some code to analyze.');
            return;
        }

        // Reset UI
        hideError();
        resultSection.classList.add('hidden');
        loadingDiv.classList.remove('hidden');
        analyzeBtn.disabled = true;

        try {
            const response = await fetch('/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ code, language })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to analyze code.');
            }

            // Populate results
            resErrorType.textContent = data.error_type;
            
            // Adjust badge color based on error type
            if (data.error_type.toLowerCase() === 'no error') {
                resErrorType.className = 'badge no-error';
            } else {
                resErrorType.className = 'badge';
            }

            resExplanation.textContent = data.explanation;
            resBeginnerExplanation.textContent = data.beginner_explanation;
            resCorrectedCode.textContent = data.corrected_code;

            // Show results
            loadingDiv.classList.add('hidden');
            resultSection.classList.remove('hidden');

            // Scroll to results
            resultSection.scrollIntoView({ behavior: 'smooth' });

        } catch (error) {
            loadingDiv.classList.add('hidden');
            showError(error.message);
        } finally {
            analyzeBtn.disabled = false;
        }
    });

    // Copy to clipboard functionality
    copyBtn.addEventListener('click', () => {
        const codeToCopy = resCorrectedCode.textContent;
        navigator.clipboard.writeText(codeToCopy).then(() => {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
            copyBtn.classList.add('copied');
            
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.classList.remove('copied');
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('Failed to copy code to clipboard.');
        });
    });

    function showError(message) {
        errorText.textContent = message;
        errorMessageDiv.classList.remove('hidden');
    }

    function hideError() {
        errorMessageDiv.classList.add('hidden');
    }
});
