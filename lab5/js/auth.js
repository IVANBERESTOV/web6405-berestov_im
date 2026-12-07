class AuthData {
    constructor(login, password, agreement) {
        this.login = login;
        this.password = password;
        this.agreement = agreement;
    }

    printFormatted() {
        console.log(`Логин: ${this.login}`);
        console.log(`Пароль: ${this.password}`);
        console.log(`Согласие: ${this.agreement ? "Да" : "Нет"}`);
    }
}

const AUTH_URL = "http://localhost:8888/auth";

const loginForm = document.getElementById("loginForm");
const loginInput = loginForm.elements["login"];
const passwordInput = loginForm.elements["password"];
const agreementInput = loginForm.elements["agreement"];

const loginError = document.getElementById("loginError");
const passwordError = document.getElementById("passwordError");
const agreementError = document.getElementById("agreementError");
const formStatus = document.getElementById("formStatus");

function validateLogin() {
    const value = loginInput.value.trim();
    if (value.length === 0) {
        loginError.textContent = "Введите логин";
        return false;
    }
    if (value.length < 3) {
        loginError.textContent = "Логин должен содержать минимум 3 символа";
        return false;
    }
    loginError.textContent = "";
    return true;
}

function validatePassword() {
    const value = passwordInput.value;
    if (value.length === 0) {
        passwordError.textContent = "Введите пароль";
        return false;
    }
    if (value.length < 6) {
        passwordError.textContent = "Пароль должен содержать минимум 6 символов";
        return false;
    }
    passwordError.textContent = "";
    return true;
}

function validateAgreement() {
    if (!agreementInput.checked) {
        agreementError.textContent = "Необходимо согласие на обработку данных";
        return false;
    }
    agreementError.textContent = "";
    return true;
}

loginInput.addEventListener("input", validateLogin);
passwordInput.addEventListener("input", validatePassword);
agreementInput.addEventListener("change", validateAgreement);

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    formStatus.textContent = "";
    formStatus.classList.remove("form__status_error");

    const isLoginValid = validateLogin();
    const isPasswordValid = validatePassword();
    const isAgreementValid = validateAgreement();

    if (!isLoginValid || !isPasswordValid || !isAgreementValid) {
        return;
    }

    const userAuth = new AuthData(
        loginInput.value.trim(),
        passwordInput.value,
        agreementInput.checked
    );
    userAuth.printFormatted();

    try {
        const response = await fetch(AUTH_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userAuth)
        });

        if (!response.ok) {
            throw new Error(`Ошибка сервера: ${response.status}`);
        }

        formStatus.textContent = "Данные успешно отправлены на сервер";
    } catch (error) {
        formStatus.textContent = `Ошибка отправки: ${error.message}`;
        formStatus.classList.add("form__status_error");
    }
});
