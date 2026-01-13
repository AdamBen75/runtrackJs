document.addEventListener('DOMContentLoaded', function () {
    function checkEmail(input, error) {
        const value = input.value.trim();
        if (!value || !value.includes('@')) {
            error.textContent = 'Email invalide';
        } else {
            error.textContent = '';
        }
    }

    function checkNotEmpty(input, error, message) {
        if (!input.value || input.value.trim().length < 2) {
            error.textContent = message;
        } else {
            error.textContent = '';
        }
    }

    function checkPassword(input, error) {
        if (!input.value || input.value.length < 6) {
            error.textContent = 'Mot de passe trop court';
        } else {
            error.textContent = '';
        }
    }

    const nomEl = document.getElementById('nom');
    if (nomEl) {
        nomEl.addEventListener('input', function () {
            checkNotEmpty(this, document.getElementById('error-nom'), 'Nom invalide');
        });

        document.getElementById('prenom').addEventListener('input', function () {
            checkNotEmpty(this, document.getElementById('error-prenom'), 'Prénom invalide');
        });

        document.getElementById('email').addEventListener('input', function () {
            checkEmail(this, document.getElementById('error-email'));
        });

        document.getElementById('password').addEventListener('input', function () {
            checkPassword(this, document.getElementById('error-password'));
        });

        document.getElementById('adresse').addEventListener('input', function () {
            checkNotEmpty(this, document.getElementById('error-adresse'), 'Adresse invalide');
        });

        document.getElementById('cp').addEventListener('input', function () {
            const err = document.getElementById('error-cp');
            if (!/^[0-9]{5}$/.test(this.value)) {
                err.textContent = 'Code postal invalide';
            } else {
                err.textContent = '';
            }
        });

        document.getElementById('inscription-form').addEventListener('submit', function (e) {
            // Prevent default for demo; real app should submit to server
            e.preventDefault();
            // Trigger validations
            checkNotEmpty(nomEl, document.getElementById('error-nom'), 'Nom invalide');
            checkNotEmpty(document.getElementById('prenom'), document.getElementById('error-prenom'), 'Prénom invalide');
            checkEmail(document.getElementById('email'), document.getElementById('error-email'));
            checkPassword(document.getElementById('password'), document.getElementById('error-password'));
            checkNotEmpty(document.getElementById('adresse'), document.getElementById('error-adresse'), 'Adresse invalide');
            if (!/^[0-9]{5}$/.test(document.getElementById('cp').value)) {
                document.getElementById('error-cp').textContent = 'Code postal invalide';
            }
        });
    }

    const loginEmail = document.getElementById('login-email');
    if (loginEmail) {
        loginEmail.addEventListener('input', function () {
            checkEmail(this, document.getElementById('error-login-email'));
        });

        document.getElementById('login-password').addEventListener('input', function () {
            checkPassword(this, document.getElementById('error-login-password'));
        });

        document.getElementById('connexion-form').addEventListener('submit', function (e) {
            e.preventDefault();
            checkEmail(document.getElementById('login-email'), document.getElementById('error-login-email'));
            checkPassword(document.getElementById('login-password'), document.getElementById('error-login-password'));
        });
    }
});
