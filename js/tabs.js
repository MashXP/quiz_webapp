document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.toggle('on', t === tab));
        document.querySelectorAll('.tab-panel').forEach(p => {
            p.classList.toggle('on', p.id === 'panel-' + tab.dataset.tab);
        });
    });
});