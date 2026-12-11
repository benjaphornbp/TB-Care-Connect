/**
 * TB Care Connect — Demo Staff Authentication (Stage A)
 *
 * Educational prototype only. Uses synthetic demo credentials and browser
 * sessionStorage ("tb_care_staff_session") for demonstration purposes.
 * Does NOT provide real authentication or security.
 */

(function (globalScope) {
  "use strict";

  var SESSION_STORAGE_KEY = "tb_care_staff_session";
  var ALLOWED_ROLES = ["pharmacist", "doctor"];

  var DEMO_ACCOUNTS = [
    {
      staff_id: "DEMO-PHARM-01",
      username: "pharmacist",
      password: "tbcare-demo",
      display_name: "Pharm. Malee Demo",
      role: "pharmacist"
    },
    {
      staff_id: "DEMO-DOC-01",
      username: "doctor",
      password: "tbcare-demo",
      display_name: "Dr. Somchai Demo",
      role: "doctor"
    }
  ];

  var lastLoginStatusState = null;

  function isNonEmptyString(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function translateText(key, replacements, fallbackText) {
    if (
      typeof globalScope.TBCareI18n !== "undefined" &&
      typeof globalScope.TBCareI18n.t === "function"
    ) {
      return globalScope.TBCareI18n.t(key, replacements);
    }
    return fallbackText || key;
  }

  function resolveStorage(storageOverride) {
    if (storageOverride) {
      return storageOverride;
    }
    if (typeof globalScope.sessionStorage !== "undefined") {
      return globalScope.sessionStorage;
    }
    return null;
  }

  function redirectTo(url, redirectOverride) {
    if (typeof redirectOverride === "function") {
      redirectOverride(url);
      return;
    }
    if (
      typeof globalScope.location !== "undefined" &&
      typeof globalScope.location.replace === "function"
    ) {
      globalScope.location.replace(url);
    } else if (typeof globalScope.location !== "undefined") {
      globalScope.location.href = url;
    }
  }

  /**
   * Validates synthetic demo credentials against predefined accounts.
   */
  function validateDemoCredentials(username, password, selectedRole) {
    if (isNonEmptyString(selectedRole) && ALLOWED_ROLES.indexOf(selectedRole) === -1) {
      return {
        valid: false,
        error_code: "AUTH_INVALID_ROLE",
        error_message: "Please select a valid demo staff role (Pharmacist or Doctor)."
      };
    }

    if (!isNonEmptyString(username)) {
      return {
        valid: false,
        error_code: "AUTH_MISSING_USERNAME",
        error_message: "Please enter a synthetic demo username."
      };
    }

    if (!isNonEmptyString(password)) {
      return {
        valid: false,
        error_code: "AUTH_MISSING_PASSWORD",
        error_message: "Please enter the synthetic demo password."
      };
    }

    var cleanUser = username.trim().toLowerCase();
    var cleanPass = password.trim();

    for (var i = 0; i < DEMO_ACCOUNTS.length; i += 1) {
      var acct = DEMO_ACCOUNTS[i];
      if (acct.username === cleanUser && acct.password === cleanPass) {
        if (isNonEmptyString(selectedRole) && acct.role !== selectedRole) {
          return {
            valid: false,
            error_code: "AUTH_ROLE_MISMATCH",
            error_message: "The selected role does not match the entered demo username."
          };
        }
        return { valid: true, account: acct };
      }
    }

    return {
      valid: false,
      error_code: "AUTH_INVALID_CREDENTIALS",
      error_message: "Invalid synthetic demo credentials. Please check the demo accounts listed below."
    };
  }

  /**
   * Creates and stores a demo staff session in sessionStorage.
   */
  function createStaffSession(account, storageOverride) {
    var storage = resolveStorage(storageOverride);
    if (!storage || typeof storage.setItem !== "function") {
      return {
        status: "error",
        session: null,
        error_code: "AUTH_STORAGE_UNAVAILABLE",
        error_message: "Browser sessionStorage is not available."
      };
    }

    var sessionData = {
      staff_id: account.staff_id,
      display_name: account.display_name,
      role: account.role,
      login_timestamp: new Date().toISOString()
    };

    try {
      storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionData));
      return {
        status: "success",
        session: sessionData,
        error_code: null,
        error_message: null
      };
    } catch (err) {
      return {
        status: "error",
        session: null,
        error_code: "AUTH_STORAGE_WRITE_ERROR",
        error_message: "Unable to save demo staff session: " + err.message
      };
    }
  }

  /**
   * Reads and validates the current demo staff session from sessionStorage.
   */
  function getStaffSession(storageOverride) {
    var storage = resolveStorage(storageOverride);
    if (!storage || typeof storage.getItem !== "function") {
      return null;
    }

    try {
      var raw = storage.getItem(SESSION_STORAGE_KEY);
      if (!raw) {
        return null;
      }

      var parsed = JSON.parse(raw);
      if (
        !parsed ||
        typeof parsed !== "object" ||
        !isNonEmptyString(parsed.staff_id) ||
        !isNonEmptyString(parsed.display_name) ||
        ALLOWED_ROLES.indexOf(parsed.role) === -1 ||
        !isNonEmptyString(parsed.login_timestamp)
      ) {
        return null;
      }

      return parsed;
    } catch (_err) {
      return null;
    }
  }

  /**
   * Ensures a valid demo staff session exists; otherwise redirects to staff-login.html.
   */
  function requireStaffSession(loginPageUrl, storageOverride, redirectOverride) {
    var session = getStaffSession(storageOverride);
    if (!session) {
      redirectTo(loginPageUrl || "staff-login.html", redirectOverride);
      return false;
    }
    return true;
  }

  /**
   * Logs out the current demo staff session and redirects to staff-login.html.
   */
  function logoutStaff(loginPageUrl, storageOverride, redirectOverride) {
    var storage = resolveStorage(storageOverride);
    if (storage && typeof storage.removeItem === "function") {
      try {
        storage.removeItem(SESSION_STORAGE_KEY);
      } catch (_err) {
        // Ignore storage removal errors and still redirect.
      }
    }
    redirectTo(loginPageUrl || "staff-login.html", redirectOverride);
  }

  /**
   * Validates credentials and creates a session in one step.
   */
  function loginWithDemoCredentials(username, password, selectedRole, storageOverride) {
    var check = validateDemoCredentials(username, password, selectedRole);
    if (!check.valid) {
      return {
        status: "error",
        session: null,
        error_code: check.error_code,
        error_message: check.error_message
      };
    }
    return createStaffSession(check.account, storageOverride);
  }

  function showLoginStatus(statusElement, isSuccess, title, details) {
    if (!statusElement) {
      return;
    }
    statusElement.textContent = "";

    var heading = document.createElement("p");
    var strong = document.createElement("strong");
    strong.textContent = title;
    heading.appendChild(strong);
    statusElement.appendChild(heading);

    if (details) {
      var detailP = document.createElement("p");
      detailP.textContent = details;
      statusElement.appendChild(detailP);
    }

    statusElement.setAttribute("data-status", isSuccess ? "success" : "error");
  }

  function renderLoginStatusFromState(statusElement, state) {
    if (!statusElement || !state) {
      return;
    }

    if (state.type === "error") {
      var detail = state.errorCode
        ? translateText("auth.err." + state.errorCode, null, state.errorMessage)
        : state.errorMessage;
      showLoginStatus(
        statusElement,
        false,
        translateText("auth.login_error_title", null, "Sign-in unsuccessful."),
        detail
      );
      return;
    }

    if (state.type === "success") {
      showLoginStatus(
        statusElement,
        true,
        translateText("auth.login_success_title", null, "Demo session started."),
        translateText(
          "auth.login_success_detail",
          { name: state.displayName },
          "Signed in as " + state.displayName + ". Opening Clinic Dashboard..."
        )
      );
    }
  }

  function renderDashboardStaffBar(session) {
    var nameEl = document.getElementById("staff-display-name");
    var idEl = document.getElementById("staff-id-display");
    var roleEl = document.getElementById("staff-role-badge");

    if (!session) {
      return;
    }

    if (nameEl) {
      nameEl.textContent = session.display_name;
    }
    if (idEl) {
      idEl.textContent = session.staff_id;
    }
    if (roleEl) {
      var roleKey = session.role === "doctor" ? "auth.role_doctor" : "auth.role_pharmacist";
      var roleFallback = session.role === "doctor" ? "Doctor" : "Pharmacist";
      roleEl.textContent = translateText(roleKey, null, roleFallback);
    }
  }

  function initStaffLoginPage() {
    var loginForm = document.getElementById("staff-login-form");
    if (!loginForm) {
      return;
    }

    var roleSelect = document.getElementById("staff-role");
    var usernameInput = document.getElementById("staff-username");
    var passwordInput = document.getElementById("staff-password");
    var statusEl = document.getElementById("login-status");

    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var roleVal = roleSelect ? roleSelect.value : "";
      var userVal = usernameInput ? usernameInput.value : "";
      var passVal = passwordInput ? passwordInput.value : "";

      var result = loginWithDemoCredentials(userVal, passVal, roleVal);
      if (result.status === "success") {
        lastLoginStatusState = {
          type: "success",
          displayName: result.session.display_name
        };
        renderLoginStatusFromState(statusEl, lastLoginStatusState);
        redirectTo("clinic-dashboard.html");
      } else {
        lastLoginStatusState = {
          type: "error",
          errorCode: result.error_code,
          errorMessage: result.error_message
        };
        renderLoginStatusFromState(statusEl, lastLoginStatusState);
      }
    });

    var fillButtons = document.querySelectorAll("[data-demo-fill]");
    for (var i = 0; i < fillButtons.length; i += 1) {
      fillButtons[i].addEventListener("click", function (event) {
        var targetRole = event.currentTarget.getAttribute("data-demo-fill");
        for (var j = 0; j < DEMO_ACCOUNTS.length; j += 1) {
          if (DEMO_ACCOUNTS[j].role === targetRole) {
            if (roleSelect) roleSelect.value = DEMO_ACCOUNTS[j].role;
            if (usernameInput) usernameInput.value = DEMO_ACCOUNTS[j].username;
            if (passwordInput) passwordInput.value = DEMO_ACCOUNTS[j].password;
            lastLoginStatusState = null;
            if (statusEl) {
              statusEl.textContent = "";
              statusEl.removeAttribute("data-status");
            }
            break;
          }
        }
      });
    }

    if (typeof document !== "undefined") {
      document.addEventListener("tbcare:languagechange", function () {
        if (lastLoginStatusState) {
          renderLoginStatusFromState(statusEl, lastLoginStatusState);
        }
      });
    }
  }

  function initDashboardSessionUI() {
    var logoutBtn = document.getElementById("staff-logout-btn");
    var sessionBar = document.getElementById("staff-session-bar");
    if (!sessionBar && !logoutBtn) {
      return;
    }

    var session = getStaffSession();
    renderDashboardStaffBar(session);

    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        logoutStaff("staff-login.html");
      });
    }

    if (typeof document !== "undefined") {
      document.addEventListener("tbcare:languagechange", function () {
        renderDashboardStaffBar(getStaffSession());
      });
    }
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", function () {
      initStaffLoginPage();
      initDashboardSessionUI();
    });
  }

  globalScope.TBCareAuth = {
    SESSION_STORAGE_KEY: SESSION_STORAGE_KEY,
    ALLOWED_ROLES: ALLOWED_ROLES,
    validateDemoCredentials: validateDemoCredentials,
    createStaffSession: createStaffSession,
    getStaffSession: getStaffSession,
    requireStaffSession: requireStaffSession,
    logoutStaff: logoutStaff,
    loginWithDemoCredentials: loginWithDemoCredentials,
    initStaffLoginPage: initStaffLoginPage,
    initDashboardSessionUI: initDashboardSessionUI
  };
})(typeof window !== "undefined" ? window : globalThis);
