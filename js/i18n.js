const supportedLanguages = ["es", "en", "ja"];
const defaultLanguage = "en";

let currentLanguage = null;
let translations = {};

function getNestedValue(object, path) {
    return path.split(".").reduce((value, key) => value?.[key], object);
}

async function loadLanguage(language) {
    if (!supportedLanguages.includes(language)) {
        language = defaultLanguage;
    }

    try {
        const response = await fetch(`./locales/${language}.json`);

        if (!response.ok) {
            throw new Error(`Could not load language: ${language}`);
        }

        translations = await response.json();
        currentLanguage = language;

        applyTranslations();
        updateLanguageSelector();

        localStorage.setItem("language", language);

        window.dispatchEvent(
            new CustomEvent("languageChanged", {
                detail: { language }
            })
        );

    } catch (error) {
        console.error("i18n error:", error);

        if (language !== defaultLanguage) {
            await loadLanguage(defaultLanguage);
        }
    }
}

function translate(key) {
    return getNestedValue(translations, key) ?? key;
}

function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        const translation = translate(key);

        if (translation !== key) {
            element.textContent = translation;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const key = element.dataset.i18nPlaceholder;
        const translation = translate(key);

        if (translation !== key) {
            element.placeholder = translation;
        }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
        const key = element.dataset.i18nTitle;
        const translation = translate(key);

        if (translation !== key) {
            element.title = translation;
        }
    });

    document.documentElement.lang = currentLanguage;
}

function updateLanguageSelector() {
    document.querySelectorAll("[data-language-button]").forEach((button) => {
        button.textContent = currentLanguage === "ja"
            ? "日本語 ▾"
            : `${currentLanguage.toUpperCase()} ▾`;
    });

    document.querySelectorAll("[data-language-option]").forEach((option) => {
        const language = option.dataset.languageOption;

        option.classList.toggle(
            "active-language",
            language === currentLanguage
        );
    });
}

function setupLanguageSelectors() {
    document.querySelectorAll("[data-language-selector]").forEach((selector) => {
        const button = selector.querySelector("[data-language-button]");
        const options = selector.querySelector("[data-language-options]");

        if (!button || !options) {
            return;
        }

        button.addEventListener("click", (event) => {
            event.stopPropagation();
            options.classList.toggle("language-options-open");
        });

        options.querySelectorAll("[data-language-option]").forEach((option) => {
            option.addEventListener("click", async () => {
                const language = option.dataset.languageOption;

                await loadLanguage(language);
                options.classList.remove("language-options-open");
            });
        });
    });

    document.addEventListener("click", () => {
        document.querySelectorAll("[data-language-options]").forEach((options) => {
            options.classList.remove("language-options-open");
        });
    });
}

function detectInitialLanguage() {
    const savedLanguage = localStorage.getItem("language");

    if (supportedLanguages.includes(savedLanguage)) {
        return savedLanguage;
    }

    const browserLanguage = navigator.language?.toLowerCase() ?? "";

    if (browserLanguage.startsWith("es")) {
        return "es";
    }

    if (browserLanguage.startsWith("ja")) {
        return "ja";
    }

    return "en";
}

async function initI18n() {
    setupLanguageSelectors();

    const language = detectInitialLanguage();

    await loadLanguage(language);
}

window.I18N = {
    loadLanguage,
    translate,
    getLanguage: () => currentLanguage
};

document.addEventListener("DOMContentLoaded", initI18n);


window.addEventListener("languageChanged", () => {
    const decryptionText = document.getElementById("decryptionText");

    if (decryptionText) {
        decryptionText.textContent =
            I18N.translate("decryption.finalMessage");
    }
});