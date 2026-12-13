
(() => {

    'use strict';

    // Select all forms having needs-validation class
    const forms = document.querySelectorAll('.needs-validation');

    // Loop through each form
    Array.from(forms).forEach(form => {

        // Add submit event
        form.addEventListener('submit', event => {

            // Check form validity
            if (!form.checkValidity()) {

                event.preventDefault();
                event.stopPropagation();

            }

            // Display validation messages
            form.classList.add('was-validated');

        }, false);

    });

})();
