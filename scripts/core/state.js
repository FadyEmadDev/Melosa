(function (app) {
    "use strict";
    app.state = {
        language: "en"
    };
    app.elements = {
        header: document.querySelector("header"),
        menu: document.querySelector(".mobile-menu"),
        toggle: document.querySelector(".menu-toggle"),
        contactDialog: document.querySelector("#contact-dialog"),
        legalDialog: document.querySelector("#legal-dialog")
    };
})(window.MELOSA);
