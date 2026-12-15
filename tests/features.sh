#!/bin/bash
# Basic function tests per commit era, against the live serve (default http://100.97.137.46:36104).
# Usage: sh tests/features.sh [base-url]
BASE=${1:-http://100.97.137.46:36104}
PASS=0
FAIL=0

check() { # name, js-expression, expected
    local name=$1 expr=$2 want=$3 got
    got=$(agent-browser eval "$expr" 2>/dev/null | tail -1 | sed 's/^"//; s/"$//')
    if [ "$got" = "$want" ]; then
        PASS=$((PASS + 1))
        echo "ok   $name"
    else
        FAIL=$((FAIL + 1))
        echo "FAIL $name (got '$got', want '$want')"
    fi
}

agent-browser open "$BASE/?t=$RANDOM" >/dev/null 2>&1
sleep 1

# ae2b23a paste text / 3f29bab drag-drop
check "paste+drop input" "document.getElementById('universal-input').tagName" "TEXTAREA"
# 71d2e43 file upload
check "upload file input" "!!document.querySelector('input[type=file]')" "true"
# 09998c6 delayed feedback + flagging
check "delayed feedback checkbox" "!!document.getElementById('delayed-feedback-checkbox')" "true"
check "flag button" "!!document.getElementById('flag-btn')" "true"
# 5f94b2c version display
check "version display" "document.getElementById('version-display').textContent.length > 0" "true"
# 8b0a391 footer GitHub link
check "footer GitHub link" "!!document.querySelector('#footer-info a')" "true"
# a3ebe52 GitHub recommended sets
check "recommended sets loaded" "document.querySelectorAll('#recommended-quizzes-container .quiz-btn').length >= 6" "true"
# 77b1a37 LaTeX
check "katex auto-render loaded" "typeof renderMathInElement" "function"
# fe9e4a3 incorrect filter
check "incorrect filter checkbox" "!!document.getElementById('filter-incorrect-checkbox')" "true"
# 0c80ceb shuffle controls
check "shuffle controls" "(!!document.getElementById('shuffle-questions-checkbox') && !!document.getElementById('shuffle-choices-checkbox'))" "true"
# f873f89 auto navigation
check "auto-move checkbox" "!!document.getElementById('auto-move-checkbox')" "true"
# b92f1ab persistent settings
check "settings persist" "(document.getElementById('shuffle-questions-checkbox').click(), localStorage.getItem('quizAppState').includes('shuffleQuestions'))" "true"
# 6751d98 arrow keys (needs a quiz)
agent-browser eval "document.querySelectorAll('#recommended-quizzes-container .quiz-btn')[0].click(); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser eval "document.querySelector('#hot-directory-list-container a').click(); 'ok'" >/dev/null 2>&1
sleep 1
check "arrow down navigates" "(document.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowDown'})), document.getElementById('question-counter').textContent)" "Question 2 / 40"
check "arrow up navigates" "(document.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowUp'})), document.getElementById('question-counter').textContent)" "Question 1 / 40"

# da29c98 natural sorting: directory listings render in natural order (checked visually; no DOM contract to assert)
echo "note natural sort (da29c98) has no DOM contract; verified by eye"
echo "$PASS passed, $FAIL failed"
[ "$FAIL" -eq 0 ]