const questions = {
    kyotouniv: [
        {"question": "学部生の女性比率は何%？", "answer": "22.8%", "choices":["12.8%", "22.8%", "32.8%", "42.8%"], shuffleChoices: false},
        {"question": "大学院生の女性比率は何%?", "answer": "29.0%", "choices":["9.0%", "19.0%", "29.0%", "39.0%"], shuffleChoices: false},
        {"question": "外国人教員・研究員比率は何%?", "answer": "13.6%", "choices":["13.6%", "23.6%", "33.6%", "43.6%"], shuffleChoices: false},
        {"question": "海外渡航学生数は年間何人？", "answer": "2,613人", "choices":["613人", "1,613人", "2,613人", "3,613人"], shuffleChoices: false},
        {"question": "全授業科目のうち外国語による授業科目数は何%?", "answer": "10.4%", "choices":[ "10.4%", "20.4%", "30.4%", "40.4%"], shuffleChoices: false},
        {"question": "大学院卒業者の就職先として一番人数は多いのはどの分野？", "answer": "製造業", "choices":["製造業", "学術研究・専門サービス", "情報通信業", "金融業・保険業"], shuffleChoices: false},
        {"question": "授業料免除を受けている学生の割合はどのくらい？", "answer": "6人に1人", "choices":["3人に1人", "6人に1人", "9人に1人", "12人に1人"], shuffleChoices: false},
        {"question": "教員の女性比率は何%？", "answer": "19.2%", "choices":["9.2%", "19.2%", "29.2%", "39.2%"], shuffleChoices: false},
        {"question": "職員のうち、掛長級以上の管理職における女性比率は何%？", "answer": "20.8%", "choices":["1.8%", "10.8%", "20.8%", "30.8%"], shuffleChoices: false},
        {"question": "海外渡航研究者数は年間何人？", "answer": "7,044人", "choices":["1,044人", "3,044人", "5,044人", "7,044人"], shuffleChoices: false},
        {"question": "国際共著論文数は何本？", "answer": "2,769本", "choices":["769本", "1,769本", "2,769本", "3,769本"], shuffleChoices: false},
        {"question": "京都大学の知的財産実施許諾等収入額は年間どのくらい？", "answer": "18億円", "choices":["1億円", "6億円", "12億円", "18億円"], shuffleChoices: false},
        {"question": "京都大学の発明届出件数は年間何件？", "answer": "482件", "choices":["182件", "282件", "382件", "482件"], shuffleChoices: false},
        {"question": "京都大学の共同研究受入額は年間どのくらい？", "answer": "90億円", "choices":["30億円", "50億円", "70億円", "90億円"], shuffleChoices: false},
        {"question": "京都大学のTop10%ジャーナル掲載論文率は何%?", "answer": "16.2%", "choices":["6.2%", "16.2%", "26.2%", "36.2%"], shuffleChoices: false}
    ],
    theme2: [
        {"question": "教員の女性比率は何%？", "answer": "19.2%", "choices":["9.2%", "19.2%", "29.2%", "39.2%"], shuffleChoices: false},
        {"question": "職員のうち、掛長級以上の管理職における女性比率は何%？", "answer": "20.80%", "choices":["1.8%", "10.8%", "20.8%", "30.8%"], shuffleChoices: false},
        {"question": "海外渡航研究者数は年間何人？", "answer": "7,044人", "choices":["1,044人", "3,044人", "5,044人", "7,044人"], shuffleChoices: false},
        {"question": "国際共著論文数は何本？", "answer": "2,769本", "choices":["769本", "1,769本", "2,769本", "3,769本"], shuffleChoices: false},
        {"question": "京都大学の知的財産実施許諾等収入額は年間どのくらい？", "answer": "18億円", "choices":["1億円", "6億円", "12億円", "18億円"], shuffleChoices: false},
        {"question": "京都大学の発明届出件数は年間何件？", "answer": "482件", "choices":["182件", "282件", "382件", "482件"], shuffleChoices: false},
        {"question": "京都大学の共同研究受入額は年間どのくらい？", "answer": "90億円", "choices":["30億円", "50億円", "70億円", "90億円"], shuffleChoices: false},
        {"question": "京都大学のTop10%ジャーナル掲載論文率は何%?", "answer": "16.2%", "choices":["6.2%", "16.2%", "26.2%", "36.2%"], shuffleChoices: false}
    ]
};

// プログラム中のフラグ
const isLanguageSelectionEnabled = false; // trueにすると表示、falseにすると非表示

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];
let currentLanguage = 'kyotouniv';
// ユーザーの回答履歴を保持する配列
let userAnswers = [];
// 回答履歴の詳細を保存する配列
let answerHistory = [];

// 画像のURLをローカルファイル名に変更
const imageUrls = {
    kyotouniv: './image/image1.jpg',
    theme2: './image/image2.jpg'
};

const startButton = document.getElementById('start-button');
const restartButton = document.getElementById('restart-button');
const backButton = document.getElementById('back-button');
const startScreen = document.getElementById('game-start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const questionNumber = document.getElementById('question-number');
const choiceButtons = document.querySelectorAll('.choice-button');
const scoreDisplay = document.getElementById('score-display');
const currentScoreDisplay = document.getElementById('current-score-display');
const langSelectStart = document.getElementById('language-select-start');
const langSelectEnd = document.getElementById('language-select-end');
const answerHistoryContainer = document.getElementById('answer-history-container');
const explanationTextStart = document.getElementById('explanation-text-start');
const explanationTextEnd = document.getElementById('explanation-text-end');
const imageStart = document.getElementById('image-start');
const imageEnd = document.getElementById('image-end');
const trendFocusButton = document.getElementById('trend-focus-button');
const langLabelStart = document.getElementById('language-label-start');
const langLabelEnd = document.getElementById('language-label-end');

function updateExplanationText(selectElement, targetElement) {
    const selectedValue = selectElement.value;
    if (selectedValue === 'kyotouniv') {
        targetElement.textContent = 'このクイズは、データから見た京大の「いま」を発信する小冊子「TREND FOCUS」から出題しています。';
    } else if (selectedValue === 'theme2') {
        targetElement.textContent = 'TREND FOCUSとは京大の情報を掲載した小冊子です。';
    }
}
    
function updateImage(selectElement, targetImageElement) {
    const selectedValue = selectElement.value;
    if (imageUrls[selectedValue]) {
        targetImageElement.src = imageUrls[selectedValue];
        targetImageElement.style.display = 'block';
    } else {
        targetImageElement.style.display = 'none';
    }
}

function startGame() {
    // フラグに応じてクイズの種類を決定
    if (isLanguageSelectionEnabled) {
        currentLanguage = langSelectStart.value;
    } else {
        currentLanguage = 'kyotouniv'; // フラグがfalseなら'kyotouniv'に固定
    }
    const allQuestions = questions[currentLanguage];
    shuffledQuestions = allQuestions.sort(() => Math.random() - 0.5).slice(0, 5);
    
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    answerHistory = []; // ゲーム開始時に履歴をリセット

    // GA4トラッキングタグ読み込みチェック
    if (typeof gtag === 'function') {
        gtag('event', 'sign_in', { 'send_to': 'G-ZGKYLENQCY' });
        console.warn("GA4トラッキングタグ読み込み。");
        gtag('event', 'quiz_start', {
            'quiz_type': currentLanguage,
            'quiz_id': 'kyoto_univ_quiz_v1'
        });
    } else {
        console.warn("GA4トラッキングタグがまだ読み込まれていません。");
        // オプション: 遅延させて再試行
        setTimeout(() => {
            if (typeof gtag === 'function') {
                gtag('event', 'quiz_start', {
                    'quiz_type': currentLanguage,
                    'quiz_id': 'kyoto_univ_quiz_v1'
                });
            }
        }, 500);
    }
    
    startScreen.style.display = 'none';
    resultScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    backButton.style.display = 'none';
                            
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex >= 5) {
        showResult();
        return;
    }

    // すべてのボタンのスタイルをリセットする
    choiceButtons.forEach(button => {
        button.style.backgroundColor = '#e9ecef';
        button.style.color = '#343a40';
        button.style.border = '2px solid #ced4da';
        button.style.boxShadow = '0 4px 0 0 #adb5bd';
    });

    // 1問目以外では「戻る」ボタンを表示
    if (currentQuestionIndex > 0) {
        backButton.style.display = 'block';
    } else {
        backButton.style.display = 'none';
    }

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionNumber.textContent = `第${currentQuestionIndex + 1}問`;
    questionText.textContent = currentQuestion.question;

    let displayedChoices;
    // shuffleChoicesプロパティをチェックして、選択肢をシャッフルするか決定
    if (currentQuestion.shuffleChoices === true) {
        // シャッフルする場合
        displayedChoices = currentQuestion.choices.sort(() => Math.random() - 0.5);
    } else {
        // シャッフルしない場合（元の順番を維持）
        displayedChoices = currentQuestion.choices;
    }

    // 選択肢が空白の場合はボタンを非表示にし、上詰めにする
    choiceButtons.forEach((button, index) => {
        const choiceText = displayedChoices[index];
        if (choiceText !== '') {
            button.textContent = choiceText;
            button.onclick = () => checkAnswer(button, currentQuestion.answer);
            button.style.display = 'block'; // ボタンを表示
        } else {
            button.style.display = 'none'; // ボタンを非表示
        }
    });
}

function checkAnswer(selectedButton, correctAnswer) {
    // 選択されたボタンの色を一時的に変更
    selectedButton.style.backgroundColor = '#4b6cb7';
    selectedButton.style.color = '#fff';
    selectedButton.style.boxShadow = '0 6px 0 0 #3b5a9b';

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const isCorrect = selectedButton.textContent === correctAnswer;
    
    // 回答を履歴に保存
    userAnswers[currentQuestionIndex] = selectedButton.textContent;
    answerHistory[currentQuestionIndex] = {
        question: currentQuestion.question,
        userAnswer: selectedButton.textContent,
        correctAnswer: currentQuestion.answer,
        isCorrect: isCorrect
    };

    // 他のボタンのクリックイベントを一時的に無効化
    choiceButtons.forEach(button => {
        button.onclick = null;
    });

    // 1秒後に次の問題を表示する
    setTimeout(() => {
        currentQuestionIndex++;
        showQuestion();
    }, 500);
}

function showResult() {
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    answerHistoryContainer.innerHTML = '';

    // デバイスごとの余白を動的に適用
    setScreenStyles();

    // スコアを最終計算して表示
    recalculateScore();
    let message = '';
    if (score === 0) {
        message = 'もっと頑張りましょう';
    } else if (score === 1) {
        message = '残念！！！';
    } else if (score === 2) {
        message = 'まだまだこれからです！';
    } else if (score === 3) {
        message = 'よくできました。';
    } else if (score === 4) {
        message = 'もう少し！？';
    } else if (score === 5) {
        message = 'スゴイ!';
        // 紙吹雪を実行
        runConfetti();
    }
    
    scoreDisplay.innerHTML = `
        あなたのスコアは ${score} / 5 点でした！
        <br>
        <span style="font-size: 1.2em; font-weight: bold;">${message}</span>
    `;
    
    const link = document.getElementById('score-link');
    link.href = `https://docs.google.com/forms/d/e/1FAIpQLSfQaen7xEY4ZjT4ru-nLS1WXReJfN_BqjP9qqqx8l5Vvp0TPw/viewform?usp=pp_url&entry.490285499=${score}`;

    langSelectEnd.value = currentLanguage;
    
    // 回答履歴の表を生成して表示
    let historyHTML = '<h3>回答履歴</h3>';
    historyHTML += '<table class="answer-history-table">';
    historyHTML += '<thead><tr><th>問題</th><th>あなたの回答</th><th>正解</th></tr></thead>';
    historyHTML += '<tbody>';
    
    answerHistory.forEach((history, index) => {
        const rowClass = history.isCorrect ? 'correct' : 'incorrect';
        historyHTML += `<tr class="${rowClass}">`;
        historyHTML += `<td>${history.question}</td>`;
        historyHTML += `<td>${history.userAnswer}</td>`;
        historyHTML += `<td>${history.correctAnswer}</td>`;
        historyHTML += '</tr>';
    });
    
    historyHTML += '</tbody></table>';
    answerHistoryContainer.innerHTML = historyHTML;
}

function restartGame() {
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.style.marginBottom = '';
    quizContainer.style.backgroundColor = '#ffffff'; // 背景色をリセット
    
    const widthDisplay = document.getElementById('width-display');
    if (widthDisplay) {
        widthDisplay.textContent = ''; // 画面幅表示をクリア
    }

    // フラグに応じてクイズの種類を決定
    if (isLanguageSelectionEnabled) {
        currentLanguage = langSelectEnd.value;
    } else {
        currentLanguage = 'kyotouniv'; // フラグがfalseなら'kyotouniv'に固定
    }
    const allQuestions = questions[currentLanguage];
    shuffledQuestions = allQuestions.sort(() => Math.random() - 0.5).slice(0, 5);
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    answerHistory = []; // リスタート時にも履歴をリセット
    resultScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    
    // デバイスごとの余白を動的に適用
    setScreenStyles();

    showQuestion();
}

// デバイスごとの余白を動的に適用
function setScreenStyles() {
    const quizContainer = document.getElementById('quiz-container');
    const widthDisplay = document.getElementById('width-display'); // 新しい要素を取得
    const currentWidth = window.innerWidth;
    
    if (currentWidth <= 480) {
        quizContainer.style.marginBottom = '100px';
    } else if (currentWidth <= 768) {
        quizContainer.style.marginBottom = '50px';
    } else {
        quizContainer.style.marginBottom = '0px';
    }

    // 画面幅を表示
    // widthDisplay.textContent = `現在の画面幅: ${currentWidth}px`;
}

    
function recalculateScore() {
    score = 0;
    userAnswers.forEach((answer, index) => {
        if (answer === shuffledQuestions[index].answer) {
            score++;
        }
    });
}

function goBack() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        userAnswers.pop();
        answerHistory.pop();
        showQuestion();
    }
}

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', restartGame);
backButton.addEventListener('click', goBack);

// 新しく追加したTREND FOCUSボタンのクリックイベント
trendFocusButton.addEventListener('click', () => {
    window.open('https://my.ebook5.net/kyoto-u/trend-focus/', '_blank');
});

// ページ読み込み時に初期の説明文を表示
document.addEventListener('DOMContentLoaded', () => {
    // フラグの状態に応じて選択リストの表示を制御
    if (isLanguageSelectionEnabled) {
        langLabelStart.classList.remove('hidden');
        langSelectStart.classList.remove('hidden');
        updateExplanationText(langSelectStart, explanationTextStart);
        updateImage(langSelectStart, imageStart);
        
        langLabelEnd.classList.remove('hidden');
        langSelectEnd.classList.remove('hidden');
    } else {
        langLabelStart.classList.add('hidden');
        langSelectStart.classList.add('hidden');
        explanationTextStart.textContent = 'このクイズは、データから見た京大の「いま」を発信する小冊子「TREND FOCUS」から出題しています。';
        imageStart.src = imageUrls['kyotouniv'];
        imageStart.style.display = 'block';
        
        langLabelEnd.classList.add('hidden');
        langSelectEnd.classList.add('hidden');
    }


    // デバイスごとの余白を動的に適用
    setScreenStyles();
});
    
// 選択肢が変更された際に説明文を更新
langSelectStart.addEventListener('change', () => {
    updateExplanationText(langSelectStart, explanationTextStart);
    updateImage(langSelectStart, imageStart);
});
    
langSelectEnd.addEventListener('change', () => {
    updateExplanationText(langSelectEnd, explanationTextEnd);
    updateImage(langSelectEnd, imageEnd);
});
    
// 紙吹雪アニメーションの関数を追加
function runConfetti() {
    const container = document.getElementById("quiz-container");
    const rect = container.getBoundingClientRect();
    
    const count = 150;
    const defaults = {
        origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
        confetti(Object.assign({}, defaults, opts, {
            particleCount: Math.floor(count * particleRatio)
        }));
    }

    fire(0.25, {
        spread: 26,
        startVelocity: 55,
    });
    fire(0.2, {
        spread: 60,
    });
    fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
    });
    fire(0.1, {
        spread: 120,
        startVelocity: 25,
        decay: 0.92,
        scalar: 1.2
    });
    fire(0.1, {
        spread: 120,
        startVelocity: 45,
    });
}