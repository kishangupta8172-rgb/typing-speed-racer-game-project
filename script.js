
        const words = [
            "#include<stdio.h>", "int main()", "brown", "print()", "const", "over", "a*b", "return0;", "pack", "if:", "box", "[2,4,5,6]","scanf()", "a%b", "statement;", "#include<stdio.h", "/n", "/t", "%d", "voidmain()", "jump", "spherical", "pyramid", "a=a+b", "console.log", "<div>", "<button>", "div{}", "<h>", "<p>", "<img>", "margin ;", "orbit", "*{}", "back-ground color:", "margin 0px;", "padding 30%;", "text-align:center;", "console.log()", "molecule", "getelementname", "struct*node", "malloc()", "<svg>", "<div>", "import()", "#include<conio.h>", "print()", "for i in range n", "/n", "/t", "a=b", "algorithm", "b=c", "c=a", "a/b", "5/6", "(a+b+c)/3", "a*b", "a-b", "&a", "getch()", "dashboard", "analytics", "visualization", "chart", "graph", "metric", "dimension", "segment", "filter", "report", "export", "import", "synchronize", "backup", "restore", "version", "control", "repository", "branch", "merge", "commit", "deploy", "production", "staging", "testing", "automation"
        ]
        const GAME_DURATION = 60; 

      
        const wpmEl = document.getElementById('wpm');
        const timerEl = document.getElementById('timer');
        const wordListEl = document.getElementById('word-list');
        const typingInput = document.getElementById('typing-input');
        const gameOverModal = document.getElementById('game-over-modal');
        const restartBtn = document.getElementById('restart-btn');
        const finalWpmEl = document.getElementById('final-wpm');
        const finalAccuracyEl = document.getElementById('final-accuracy');
        const wrongWordsListEl = document.getElementById('wrong-words-list');
        const remainingWordsContainer = document.getElementById('remaining-words-container');
        const remainingWordsListEl = document.getElementById('remaining-words-list');
        const carEl = document.getElementById('car');
        const roadEl = document.getElementById('road');
     
        const generatePracticeBtn = document.getElementById('generate-practice-btn');
        const practiceSentencesContainer = document.getElementById('practice-sentences-container');
        const practiceSentencesLoader = document.getElementById('practice-sentences-loader');
        const practiceSentencesContent = document.getElementById('practice-sentences-content');


        let gameWords = [];
        let currentWordIndex = 0;
        let typedChars = 0;
        let correctChars = 0;
        let incorrectWords = [];
        let timerInterval;
        let gameStarted = false;
        let timeLeft = GAME_DURATION;

       

        function initGame() {
           
            gameWords = words.sort(() => Math.random() - 0.5);
            currentWordIndex = 0;
            typedChars = 0;
            correctChars = 0;
            incorrectWords = [];
            gameStarted = false;
            timeLeft = GAME_DURATION;

         
            wordListEl.innerHTML = '';
            gameWords.forEach((word, index) => {
                const wordSpan = document.createElement('span');
                wordSpan.innerText = word;
                wordSpan.classList.add('word');
                wordSpan.id = `word-${index}`;
                wordListEl.appendChild(wordSpan);
            });

            typingInput.value = '';
            typingInput.disabled = false;
            typingInput.focus();
            
            wpmEl.textContent = '0';
            timerEl.textContent = `${GAME_DURATION}s`;
            gameOverModal.classList.add('hidden');
            roadEl.classList.remove('fast-animation');
            roadEl.classList.add('slow-animation');

           
            generatePracticeBtn.classList.add('hidden');
            practiceSentencesContainer.classList.add('hidden');

            updateActiveWord();
            updateCarPosition();
        }

        function startGame() {
            if (gameStarted) return;
            gameStarted = true;
            roadEl.classList.add('fast-animation');
            roadEl.classList.remove('slow-animation');

            timerInterval = setInterval(() => {
                timeLeft--;
                timerEl.textContent = `${timeLeft}s`;
                updateWPM();
                if (timeLeft <= 0) {
                    endGame();
                }
            }, 1000);
        }

        function endGame() {
            clearInterval(timerInterval);
            gameStarted = false;
            typingInput.disabled = true;
            roadEl.classList.remove('fast-animation');
            roadEl.classList.add('slow-animation');

            const totalWordsTyped = currentWordIndex;
            const correctWords = totalWordsTyped - incorrectWords.length;
            const accuracy = totalWordsTyped > 0 ? Math.round((correctWords / totalWordsTyped) * 100) : 0;
            
            finalWpmEl.textContent = wpmEl.textContent;
            finalAccuracyEl.textContent = `${accuracy}%`;

           
            if (incorrectWords.length > 0) {
                wrongWordsListEl.innerHTML = incorrectWords.map(w => `<span>${w}</span>`).join('');
                generatePracticeBtn.classList.remove('hidden');
            } else {
                wrongWordsListEl.innerHTML = '<span>None, great job!</span>';
                generatePracticeBtn.classList.add('hidden'); 
            }
            practiceSentencesContainer.classList.add('hidden');
            practiceSentencesContent.innerHTML = '';
            
            const remainingWords = gameWords.slice(currentWordIndex);
            if(remainingWords.length > 0) {
                remainingWordsContainer.style.display = 'block';
                remainingWordsListEl.innerHTML = remainingWords.map(w => `<span>${w}</span>`).join('');
            } else {
                remainingWordsContainer.style.display = 'none';
            }

            gameOverModal.classList.remove('hidden');
        }

        function updateWPM() {
            const timeElapsed = GAME_DURATION - timeLeft;
            if (timeElapsed === 0) return;
            const wpm = Math.round((correctChars / 5) / (timeElapsed / 60));
            wpmEl.textContent = wpm;
        }

        function updateActiveWord() {
            document.querySelectorAll('.word').forEach((wordSpan, index) => {
                wordSpan.classList.remove('active');
                if (index === currentWordIndex) {
                    wordSpan.classList.add('active');
                }
            });
            slideWordList();
        }

        function slideWordList() {
            const activeWordEl = document.getElementById(`word-${currentWordIndex}`);
            const firstWordEl = document.getElementById('word-0');
            if (!activeWordEl || !firstWordEl) return;

            const initialOffset = firstWordEl.offsetLeft;
            const currentOffset = activeWordEl.offsetLeft;
            const translation = currentOffset - initialOffset;
            
            wordListEl.style.transform = `translateX(-${translation}px)`;
        }

        function updateCarPosition() {
            const progress = currentWordIndex / gameWords.length;
            const scale = 1 + progress * 1.5; 
            const translateY = progress * 20; 
            
            carEl.style.transform = `scale(${scale}) translateY(-${translateY}%)`;
        }


        async function generatePracticeSentences() {
            if (incorrectWords.length === 0) return;

          
            practiceSentencesContainer.classList.remove('hidden');
            practiceSentencesLoader.classList.remove('hidden');
            practiceSentencesContent.innerHTML = '';
            generatePracticeBtn.disabled = true;
            generatePracticeBtn.textContent = '✨ Generating...';

            const systemPrompt = "You are a creative writing assistant. The user will provide a list of English words they struggle to type. Create 2-3 short, simple, and memorable sentences that include these words to help them practice. Make the sentences fun, positive, and easy to type. Do not use markdown or special formatting. Just return the sentences as plain text, with each sentence on a new line.";
            const userQuery = `The words I need to practice are: ${incorrectWords.join(', ')}.`;
            const apiKey = ""; 
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

            const payload = {
                contents: [{ parts: [{ text: userQuery }] }],
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                },
            };

            try {
                const response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    throw new Error(`API call failed with status: ${response.status}`);
                }

                const result = await response.json();
                const candidate = result.candidates?.[0];

                if (candidate && candidate.content?.parts?.[0]?.text) {
                    const text = candidate.content.parts[0].text;
                    practiceSentencesContent.innerHTML = text.split('\n').filter(line => line.length > 0).map(line => `<p class="p-1">${line}</p>`).join('');
                } else {
                    practiceSentencesContent.textContent = 'Could not generate sentences. Please try again.';
                }

            } catch (error) {
                console.error("Error generating practice sentences:", error);
                practiceSentencesContent.textContent = 'An error occurred. Please check the console and try again later.';
            } finally {
                
                practiceSentencesLoader.classList.add('hidden');
                generatePracticeBtn.disabled = false;
                generatePracticeBtn.textContent = '✨ Regenerate Sentences';
            }
        }


       

        typingInput.addEventListener('input', () => {
            if (!gameStarted && timeLeft > 0) {
                startGame();
            }

            const currentWord = gameWords[currentWordIndex];
            const typedValue = typingInput.value;

           
            if (typedValue.endsWith(' ')) {
                const typedWord = typedValue.trim();
                const wordSpan = document.getElementById(`word-${currentWordIndex}`);
                
                typedChars += typedWord.length + 1; 

                if (typedWord === currentWord) {
                    wordSpan.classList.add('correct');
                    correctChars += currentWord.length + 1; 
                } else {
                    wordSpan.classList.add('incorrect');
                    if (!incorrectWords.includes(currentWord)) {
                        incorrectWords.push(currentWord);
                    }
                }

                currentWordIndex++;

                if (currentWordIndex >= gameWords.length) {
                    endGame();
                    return;
                }

                updateActiveWord();
                updateCarPosition();
                typingInput.value = '';
                typingInput.classList.remove('incorrect-input');
            } else {
         
                if (currentWord.startsWith(typedValue)) {
                    typingInput.classList.remove('incorrect-input');
                } else {
                    typingInput.classList.add('incorrect-input');
                }
            }
        });

        restartBtn.addEventListener('click', initGame);
        generatePracticeBtn.addEventListener('click', generatePracticeSentences);


       
        window.addEventListener('load', initGame);
        window.addEventListener('resize', slideWordList);
function updateCarPosition() {
    const progress = currentWordIndex / gameWords.length;
    const scale = 1 + progress * 1.3;
    const lift = progress * 15;

    
    carEl.style.transform = `scale(${scale}) translateY(-${lift}%)`;
}

    