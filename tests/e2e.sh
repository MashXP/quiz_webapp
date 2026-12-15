#!/bin/bash
# E2E smoke tests against the live serve (default http://100.97.137.46:36104).
# Usage: sh tests/e2e.sh [base-url]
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

# chooser (pre-redesign + redesign features)
check "chooser lists sets" "document.querySelectorAll('#recommended-quizzes-container .quiz-btn').length >= 6" "true"
check "dock hidden on chooser" "getComputedStyle(document.getElementById('view-dock')).display" "none"
check "rail width desktop" "getComputedStyle(document.getElementById('vertical-progress-bar')).width" "64px"
check "tabs switch" "(document.querySelector('[data-tab=upload]').click(), document.getElementById('panel-upload').classList.contains('on') && !document.getElementById('panel-recommended').classList.contains('on'))" "true"
check "master-detail hint" "document.querySelector('.rec-empty-hint').textContent.length > 0" "true"
check "version link" "document.getElementById('version-display').textContent.startsWith('v1.3')" "true"

# quiz flow
agent-browser eval "document.querySelectorAll('#recommended-quizzes-container .quiz-btn')[0].click(); 'ok'" >/dev/null 2>&1
sleep 1
check "set fills contents" "document.querySelectorAll('#hot-directory-list-container a').length >= 5" "true"
agent-browser eval "document.querySelector('#hot-directory-list-container a').click(); 'ok'" >/dev/null 2>&1
sleep 1
check "quiz starts" "document.getElementById('question-text').textContent.length > 0" "true"
check "answer reveals next" "(document.querySelectorAll('.option-btn')[0].click(), !document.getElementById('next-btn').classList.contains('hide'))" "true"
check "down advances" "(document.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowDown'})), document.getElementById('question-counter').textContent)" "Question 2 / 40"
check "up goes back" "(document.dispatchEvent(new KeyboardEvent('keydown', {key: 'ArrowUp'})), document.getElementById('question-counter').textContent)" "Question 1 / 40"
check "flag hidden immediate" "document.getElementById('flag-btn').classList.contains('hide')" "true"
check "esc homes" "(document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape'})), getComputedStyle(document.getElementById('view-dock')).display)" "none"

# delayed mode: flag visible at quiz start
agent-browser eval "document.getElementById('delayed-feedback-checkbox').click(); document.querySelectorAll('#recommended-quizzes-container .quiz-btn')[0].click(); 'ok'" >/dev/null 2>&1
sleep 1
agent-browser eval "document.querySelector('#hot-directory-list-container a').click(); 'ok'" >/dev/null 2>&1
sleep 1
check "delayed shows flag" "!document.getElementById('flag-btn').classList.contains('hide')" "true"
check "F flags in delayed" "(document.dispatchEvent(new KeyboardEvent('keydown', {key: 'f'})), document.getElementById('flag-btn').innerHTML.includes('fill=\"currentColor\"'))" "true"

# run to the end
agent-browser eval "for (let i=0;i<40;i++){ const o=document.querySelector('.option-btn'); if(o) o.click(); const n=document.getElementById('next-btn'); if(n && !n.disabled) n.click(); } 'done'" >/dev/null 2>&1
sleep 1

check "results shown" "!document.getElementById('results-container').classList.contains('hide')" "true"
check "dock fixed" "getComputedStyle(document.getElementById('results-dock')).position" "fixed"
check "dock hint under buttons" "document.getElementById('dock-hints').textContent" "R redo · Esc home"
check "quiz hint hidden on results" "document.getElementById('keybind-hints').classList.contains('hide')" "true"
agent-browser eval "document.dispatchEvent(new KeyboardEvent('keydown', {key: 'r'})); 'ok'" >/dev/null 2>&1
sleep 1
check "R redoes" "document.getElementById('question-counter').textContent" "Question 1 / 40"

echo "$PASS passed, $FAIL failed"
[ "$FAIL" -eq 0 ]