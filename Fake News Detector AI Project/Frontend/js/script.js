document.addEventListener('DOMContentLoaded', () => {
    const newsInput = document.getElementById('newsInput');
    const charCount = document.getElementById('charCount');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const btnText = analyzeBtn.querySelector('.btn-text');
    const loader = analyzeBtn.querySelector('.loader');
    const resultSection = document.getElementById('resultSection');
    const toast = document.getElementById('errorToast');
    const toastMessage = document.getElementById('errorMessage');

    // Character counter
    newsInput.addEventListener('input', () => {
        const length = newsInput.value.length;
        charCount.textContent = length;
        
        if (length > 0) {
            analyzeBtn.style.transform = 'translateY(-1px)';
            analyzeBtn.style.boxShadow = '0 12px 20px -3px rgba(79, 70, 229, 0.25)';
            setTimeout(() => {
                analyzeBtn.style.transform = '';
                analyzeBtn.style.boxShadow = '';
            }, 150);
        }
    });

    analyzeBtn.addEventListener('click', async () => {
        const text = newsInput.value.trim();

        if (text.length < 10) {
            showToast('Please enter at least a short sentence to analyze.', 'error');
            return;
        }

        setLoadingState(true);
        resultSection.classList.add('hidden');

        try {
            // Absolute URL to coordinate with backend from standalone file
            const response = await fetch('http://127.0.0.1:5000/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to analyze text');
            }

            renderResults(data);

        } catch (error) {
            console.error('Analysis error:', error);
            showToast('Cannot connect to AI Backend. Ensure the Python server is running.', 'error');
        } finally {
            setLoadingState(false);
        }
    });

    function setLoadingState(isLoading) {
        if (isLoading) {
            analyzeBtn.disabled = true;
            btnText.classList.add('hidden');
            loader.classList.remove('hidden');
        } else {
            analyzeBtn.disabled = false;
            btnText.classList.remove('hidden');
            loader.classList.add('hidden');
        }
    }

    function renderResults(data) {
        const isReal = data.prediction === 'Real';
        const trustScore = data.trust_score;
        const explanation = data.explanation;

        let gradientColor;
        let icon;
        
        if (isReal) {
            gradientColor = 'linear-gradient(90deg, #34d399, #10b981)';
            icon = `<svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;
        } else {
            gradientColor = 'linear-gradient(90deg, #f87171, #ef4444)';
            icon = `<svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>`;
        }

        resultSection.innerHTML = `
            <div class="result-card">
                <div class="result-badge ${isReal ? 'real' : 'fake'}">
                    ${icon}
                    ${data.prediction} News
                </div>
                
                <div class="score-container">
                    <div class="score-header">
                        <span>Credibility Score</span>
                        <span>${trustScore}%</span>
                    </div>
                    <div class="score-track">
                        <div class="score-fill" style="width: 0%; background: ${gradientColor};"></div>
                    </div>
                </div>
                
                <p class="explanation">${explanation}</p>
            </div>
        `;

        resultSection.classList.remove('hidden');

        setTimeout(() => {
            const fill = resultSection.querySelector('.score-fill');
            if (fill) fill.style.width = `${trustScore}%`;
        }, 50);

        setTimeout(() => {
            resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }

    function showToast(message, type = '') {
        toastMessage.textContent = message;
        
        if (type === 'error') {
            toast.classList.add('error');
        } else {
            toast.classList.remove('error');
        }

        toast.classList.remove('hidden');
        void toast.offsetWidth;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.classList.add('hidden'), 300);
        }, 4000);
    }
});
