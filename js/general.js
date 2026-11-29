$('.abstract-extender').click(function() {
    var id = this.id.replace('abstract-','');
    if ($('#arrow-' + id).hasClass('fa-caret-right')) {
        $('#arrow-' + id).removeClass('fa-caret-right');
        $('#arrow-' + id).addClass('fa-caret-down');
        document.getElementById('abstract-text-' + id).style.display = 'block';
    }
    else {
        $('#arrow-' + id).removeClass('fa-caret-down');
        $('#arrow-' + id).addClass('fa-caret-right');
        document.getElementById('abstract-text-' + id).style.display = 'none';
    }

});

(function() {
    var list = document.getElementById('publication-list');
    var toggle = document.getElementById('toggle-publications');
    if (!list || !toggle) {
        return;
    }
    var label = document.getElementById('publications-view-label');
    var total = list.querySelectorAll('.publication').length;

    function render() {
        var onlySelected = list.classList.contains('only-selected');
        toggle.textContent = onlySelected ? 'All publications (' + total + ')' : 'Show selected only';
        toggle.setAttribute('aria-expanded', onlySelected ? 'false' : 'true');
        label.textContent = onlySelected ? 'Selected publications.' : 'All publications, newest first.';
    }

    toggle.addEventListener('click', function() {
        var collapsing = !list.classList.contains('only-selected');
        list.classList.toggle('only-selected');
        render();
        if (collapsing) {
            document.getElementById('publications').scrollIntoView();
        }
    });

    render();
})();