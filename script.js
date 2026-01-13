document.getElementById("form").addEventListener("submit", function (event) {
    event.preventDefault();

    let data = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value,
        passwordConfirm: document.getElementById("passwordConfirm").value,
        age: Number(document.getElementById("age").value),
        agreement: document.getElementById("agreement").checked
    };

    let errors = validateForm(data);
    showErrors(errors);
});

function validateForm(data) {
    let errors = [];

    // Проверка имени
    if (!data.name) {
        errors.push("Имя не заполнено");
    } else if (data.name.length < 2 || data.name.length > 20) {
        errors.push("Имя должно быть от 2 до 20 символов");
    } else {
        for (let i = 0; i < data.name.length; i++) {
            let char = data.name[i];
            if (char >= "0" && char <= "9") {
                errors.push("Имя не должно содержать цифры");
                break;
            }
        }
    }

    // Проверка email
    if (!data.email || data.email.startsWith("@") || !data.email.includes("@") || !data.email.includes(".") || data.email.indexOf(".") < data.email.indexOf("@")) {
        errors.push("Некорректный email");
    }

    // Проверка пароля
    if (!data.password || data.password.length < 6) {
        errors.push("Пароль слишком короткий");
    } else {
        let hasDigit = false, hasUpper = false;
        for (let i = 0; i < data.password.length; i++) {
            let c = data.password[i];
            if (c >= "0" && c <= "9") hasDigit = true;
            if (c >= "A" && c <= "Z") hasUpper = true;
        }
        if (!hasDigit) errors.push("Пароль должен содержать цифру");
        if (!hasUpper) errors.push("Пароль должен содержать заглавную букву");
    }

    // Проверка подтверждения пароля
    if (data.password !== data.passwordConfirm) {
        errors.push("Пароли не совпадают");
    }

    // Проверка возраста
    if (data.age < 18 || data.age > 100 || isNaN(data.age)) {
        errors.push("Доступ только с 18 лет");
    }

    // Проверка согласия
    if (!data.agreement) {
        errors.push("Необходимо согласие с правилами");
    }

    return errors;
}

function showErrors(errors) {
    let errorList = document.getElementById("errors");
    errorList.innerHTML = "";

    if (errors.length === 0) {
        alert("Форма заполнена правильно!");
    } else {
        for (let i = 0; i < errors.length; i++) {
            let li = document.createElement("li");
            li.textContent = errors[i];
            errorList.appendChild(li);
        }
    }
}