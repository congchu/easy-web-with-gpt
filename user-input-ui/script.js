// 선택된 값들을 저장할 객체
const selectedValues = {};

// 결과를 표시하는 함수
function showResult(demoId, question, value) {
    const resultElement = document.querySelector(`.result[data-demo="${demoId}"]`);
    if (!resultElement) return;

    if (value && value.trim() !== '') {
        resultElement.classList.remove('hidden');
        resultElement.classList.add('block');
        resultElement.innerHTML = `<span class="font-semibold text-indigo-600">현재 선택:</span> ${value}`;
    } else {
        resultElement.classList.add('hidden');
        resultElement.classList.remove('block');
    }
}

// Radio 버튼 이벤트 처리
document.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', function() {
        const question = this.getAttribute('data-question');
        const value = this.value;
        const demoId = 'usage1-radio';
        selectedValues[demoId] = value;
        showResult(demoId, question, value);
    });
});

// Select 드롭다운 이벤트 처리
document.querySelectorAll('.select-input').forEach(select => {
    select.addEventListener('change', function() {
        const question = this.getAttribute('data-question');
        const value = this.value;
        const demoId = this.getAttribute('data-demo');
        selectedValues[demoId] = value;
        showResult(demoId, question, value);
    });
});

// 버튼형 선택 이벤트 처리
document.querySelectorAll('.choice-button').forEach(button => {
    button.addEventListener('click', function() {
        const question = this.getAttribute('data-question');
        const value = this.getAttribute('data-value');
        const demoId = this.getAttribute('data-demo');
        
        // 같은 그룹의 다른 버튼들 비활성화
        document.querySelectorAll(`.choice-button[data-demo="${demoId}"]`).forEach(btn => {
            btn.classList.remove('active', 'bg-indigo-600', 'text-white', 'border-indigo-600');
            btn.classList.add('bg-white', 'text-gray-800', 'border-gray-300');
        });
        
        // 클릭한 버튼 활성화
        this.classList.add('active', 'bg-indigo-600', 'text-white', 'border-indigo-600');
        this.classList.remove('bg-white', 'text-gray-800', 'border-gray-300');
        
        selectedValues[demoId] = value;
        showResult(demoId, question, value);
    });
});

// Checkbox 이벤트 처리
const checkboxGroups = {};
document.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    const demoId = checkbox.getAttribute('data-demo');
    if (!checkboxGroups[demoId]) {
        checkboxGroups[demoId] = [];
    }
    checkboxGroups[demoId].push(checkbox);
    
    checkbox.addEventListener('change', function() {
        const question = this.getAttribute('data-question');
        const demoId = this.getAttribute('data-demo');
        
        // 같은 그룹의 체크된 값들 수집
        const checkedValues = Array.from(checkboxGroups[demoId])
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        const value = checkedValues.length > 0 ? checkedValues.join(', ') : '';
        selectedValues[demoId] = value;
        showResult(demoId, question, value);
    });
});

// Chip/태그 선택 이벤트 처리
document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', function() {
        const question = this.getAttribute('data-question');
        const value = this.getAttribute('data-value');
        const demoId = this.getAttribute('data-demo');
        
        // 토글 기능
        const isActive = this.classList.contains('active');
        
        if (isActive) {
            this.classList.remove('active', 'bg-indigo-600', 'text-white', 'border-indigo-600');
            this.classList.add('bg-white', 'text-gray-800', 'border-gray-300');
        } else {
            this.classList.add('active', 'bg-indigo-600', 'text-white', 'border-indigo-600');
            this.classList.remove('bg-white', 'text-gray-800', 'border-gray-300');
        }
        
        // 같은 그룹의 활성화된 칩들 수집
        const activeChips = Array.from(document.querySelectorAll(`.chip[data-demo="${demoId}"].active`))
            .map(chip => chip.getAttribute('data-value'));
        
        const valueText = activeChips.length > 0 ? activeChips.join(', ') : '';
        selectedValues[demoId] = valueText;
        showResult(demoId, question, valueText);
    });
});

// Number Input 이벤트 처리
document.querySelectorAll('.number-input').forEach(input => {
    input.addEventListener('input', function() {
        const question = this.getAttribute('data-question');
        const value = this.value ? `${parseInt(this.value).toLocaleString()}원` : '';
        const demoId = this.getAttribute('data-demo');
        selectedValues[demoId] = value;
        showResult(demoId, question, value);
    });
});

// Range Slider 이벤트 처리
document.querySelectorAll('.range-slider').forEach(slider => {
    const demoId = slider.getAttribute('data-demo');
    const valueDisplay = document.querySelector(`.slider-value[data-demo="${demoId}"]`);
    
    slider.addEventListener('input', function() {
        const question = this.getAttribute('data-question');
        const value = parseInt(this.value);
        const formattedValue = value.toLocaleString() + '원';
        
        // 슬라이더 값 표시 업데이트
        if (valueDisplay) {
            valueDisplay.textContent = formattedValue;
        }
        
        selectedValues[demoId] = formattedValue;
        showResult(demoId, question, formattedValue);
    });
});

// Text Input 이벤트 처리
document.querySelectorAll('.text-input').forEach(input => {
    input.addEventListener('input', function() {
        const question = this.getAttribute('data-question');
        const value = this.value;
        const demoId = this.getAttribute('data-demo');
        selectedValues[demoId] = value;
        showResult(demoId, question, value);
    });
});

// Textarea 이벤트 처리
document.querySelectorAll('.textarea-input').forEach(textarea => {
    textarea.addEventListener('input', function() {
        const question = this.getAttribute('data-question');
        const value = this.value;
        const demoId = this.getAttribute('data-demo');
        selectedValues[demoId] = value;
        showResult(demoId, question, value);
    });
});

