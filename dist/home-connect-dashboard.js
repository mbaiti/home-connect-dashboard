/**
 * Home Connect Dashboard
 * Dashboard strategy for Home Assistant: one washing machine, one dishwasher,
 * built only from cards that ship with Home Assistant.
 *
 * License: MIT
 */
const VERSION = "0.1.0";
const TYPE = "home-connect-dashboard";
const PLATFORM = "home_connect";

/* ------------------------------------------------------------------ */
/* Texts                                                               */
/* ------------------------------------------------------------------ */

const TEXTS = {
  de: {
    title: "Waschen & Spülen",
    washer: "Waschmaschine",
    dishwasher: "Spülmaschine",
    status: "Status",
    offline: "Nicht mit Home Connect verbunden",
    needs_attention: "Bitte am Gerät nachsehen",
    progress: "Fortschritt",
    remaining: "Fertig",
    ready_at: "Fertig um",
    running_program: "Laufendes Programm",
    program: "Programm",
    start: "Programm starten",
    start_confirm: "Gewähltes Programm jetzt starten?",
    remote_hint: "Fernstart am Gerät einschalten",
    pause: "Pausieren",
    resume: "Fortsetzen",
    stop: "Abbrechen",
    stop_confirm: "Laufendes Programm wirklich abbrechen?",
    options: "Programmoptionen",
    device: "Gerät",
    door: "Tür",
    power: "Ein/Aus",
    child_lock: "Kindersicherung",
    program_aborted: "Programm wurde abgebrochen",
    program_blocked_salt_lack: "Gesperrt: Salz fehlt",
    salt_lack: "Salz nachfüllen",
    salt_nearly_empty: "Salz geht zur Neige",
    rinse_aid_lack: "Klarspüler nachfüllen",
    rinse_aid_nearly_empty: "Klarspüler geht zur Neige",
    machine_care_reminder: "Maschinenpflege fällig",
    machine_care_and_filter_cleaning_reminder: "Maschinenpflege und Filterreinigung fällig",
    machine_care_and_low_maintenance_filter_cleaning_reminder: "Maschinenpflege und Filterreinigung fällig",
    smart_filter_cleaning_reminder: "Filter reinigen",
    poor_i_dos_1_fill_level: "i-Dos 1 nachfüllen",
    poor_i_dos_2_fill_level: "i-Dos 2 nachfüllen",
    reminders_washer: "i-Dos",
    reminders_dishwasher: "Salz, Klarspüler und Pflege",
    maintenance_off:
      "**Hinweise zu {topics} sind noch aus.** Home Assistant legt diese Sensoren deaktiviert an. [Gerät öffnen]({url}) und die gewünschten Sensoren aktivieren.",
    not_configured:
      "## Noch kein Gerät ausgewählt\nDashboard bearbeiten (Stift oben rechts) und Waschmaschine oder Spülmaschine auswählen.",
    device_missing:
      "**{name}:** Das ausgewählte Gerät gibt es in Home Assistant nicht mehr. Bitte im Dashboard neu auswählen.",
    no_status:
      "**{name}:** Der Sensor „Betriebszustand“ fehlt oder ist deaktiviert. Ohne ihn kann das Dashboard nicht erkennen, was das Gerät gerade macht. [Gerät öffnen]({url})",
    editor_intro: "Wähle die Geräte aus, die das Dashboard zeigen soll. Eines genügt.",
    editor_none:
      "Keine Waschmaschine oder Spülmaschine gefunden. Richte zuerst die Integration „Home Connect“ ein.",
    editor_unsure:
      "Der Gerätetyp ließ sich nicht erkennen, deshalb stehen alle Home-Connect-Geräte zur Auswahl.",
    show_options: "Programmoptionen anzeigen (z. B. Temperatur, Schleudern)",
    show_maintenance: "Hinweise zu Salz, Klarspüler, i-Dos und Pflege anzeigen",
    none: "– keine –",
  },
  en: {
    title: "Laundry & dishes",
    washer: "Washing machine",
    dishwasher: "Dishwasher",
    status: "Status",
    offline: "Not connected to Home Connect",
    needs_attention: "Please check the appliance",
    progress: "Progress",
    remaining: "Done",
    ready_at: "Done at",
    running_program: "Running program",
    program: "Program",
    start: "Start program",
    start_confirm: "Start the selected program now?",
    remote_hint: "Turn on remote start on the appliance",
    pause: "Pause",
    resume: "Resume",
    stop: "Cancel",
    stop_confirm: "Really cancel the running program?",
    options: "Program options",
    device: "Appliance",
    door: "Door",
    power: "Power",
    child_lock: "Child lock",
    program_aborted: "Program was aborted",
    program_blocked_salt_lack: "Blocked: out of salt",
    salt_lack: "Refill salt",
    salt_nearly_empty: "Salt is running low",
    rinse_aid_lack: "Refill rinse aid",
    rinse_aid_nearly_empty: "Rinse aid is running low",
    machine_care_reminder: "Machine care due",
    machine_care_and_filter_cleaning_reminder: "Machine care and filter cleaning due",
    machine_care_and_low_maintenance_filter_cleaning_reminder: "Machine care and filter cleaning due",
    smart_filter_cleaning_reminder: "Clean the filter",
    poor_i_dos_1_fill_level: "Refill i-Dos 1",
    poor_i_dos_2_fill_level: "Refill i-Dos 2",
    reminders_washer: "i-Dos",
    reminders_dishwasher: "salt, rinse aid and care",
    maintenance_off:
      "**Reminders for {topics} are still off.** Home Assistant adds these sensors as disabled. [Open the device]({url}) and enable the ones you want.",
    not_configured:
      "## No appliance selected yet\nEdit the dashboard (pencil, top right) and select a washing machine or dishwasher.",
    device_missing:
      "**{name}:** The selected device no longer exists in Home Assistant. Please select it again in the dashboard.",
    no_status:
      "**{name}:** The “Operation state” sensor is missing or disabled. Without it the dashboard cannot tell what the appliance is doing. [Open the device]({url})",
    editor_intro: "Select the appliances to show on the dashboard. One is enough.",
    editor_none:
      "No washing machine or dishwasher found. Set up the Home Connect integration first.",
    editor_unsure:
      "The appliance type could not be detected, so all Home Connect devices are listed.",
    show_options: "Show program options (e.g. temperature, spin speed)",
    show_maintenance: "Show reminders for salt, rinse aid, i-Dos and care",
    none: "– none –",
  },
};

const translator = (hass) => {
  const lang = String(hass?.locale?.language || hass?.language || "en").split("-")[0];
  const texts = TEXTS[lang] || TEXTS.en;
  return (key, vars = {}) =>
    Object.entries(vars).reduce(
      (text, [name, value]) => text.replaceAll(`{${name}}`, value),
      texts[key] ?? TEXTS.en[key] ?? key
    );
};

/* ------------------------------------------------------------------ */
/* Appliance knowledge (translation keys of the core integration)      */
/* ------------------------------------------------------------------ */

const APPLIANCES = {
  washer: {
    icon: "mdi:washing-machine",
    // Only washers and washer-dryers own this entity, even while it is disabled.
    fingerprint: "poor_i_dos_1_fill_level",
    alerts: [
      ["program_aborted", "mdi:alert-circle", "red"],
      ["poor_i_dos_1_fill_level", "mdi:cup-water", "amber"],
      ["poor_i_dos_2_fill_level", "mdi:cup-water", "amber"],
    ],
    maintenance: ["poor_i_dos_1_fill_level", "poor_i_dos_2_fill_level"],
    options: [
      "washer_temperature",
      "spin_speed",
      "vario_perfect",
      "rinse_plus",
      "auto_stain",
      "drying_target",
      "i_dos1_active",
      "i_dos2_active",
      "intensive_plus",
      "less_ironing",
      "mini_load",
      "prewash",
      "rinse_hold",
      "soaking",
      "water_plus",
      "silent_mode",
    ],
  },
  dishwasher: {
    icon: "mdi:dishwasher",
    fingerprint: "salt_lack",
    alerts: [
      ["program_blocked_salt_lack", "mdi:shaker-outline", "red"],
      ["program_aborted", "mdi:alert-circle", "red"],
      ["salt_lack", "mdi:shaker-outline", "amber"],
      ["salt_nearly_empty", "mdi:shaker-outline", "amber"],
      ["rinse_aid_lack", "mdi:water-plus", "amber"],
      ["rinse_aid_nearly_empty", "mdi:water-plus", "amber"],
      ["machine_care_reminder", "mdi:spray-bottle", "amber"],
      ["machine_care_and_filter_cleaning_reminder", "mdi:spray-bottle", "amber"],
      ["machine_care_and_low_maintenance_filter_cleaning_reminder", "mdi:spray-bottle", "amber"],
      ["smart_filter_cleaning_reminder", "mdi:filter", "amber"],
    ],
    maintenance: [
      "salt_lack",
      "salt_nearly_empty",
      "rinse_aid_lack",
      "rinse_aid_nearly_empty",
      "machine_care_reminder",
    ],
    options: [
      "half_load",
      "vario_speed_plus",
      "intensiv_zone",
      "hygiene_plus",
      "extra_dry",
      "brilliance_dry",
      "eco_dry",
      "zeolite_dry",
      "silence_on_demand",
    ],
  },
};

const ROLES = Object.keys(APPLIANCES);
const RUNNING = ["run", "pause"];
const ACTIVE = ["delayedstart", "run", "pause"];
const NO_VALUE = ["unavailable", "unknown"];

/* ------------------------------------------------------------------ */
/* Building the dashboard                                              */
/* ------------------------------------------------------------------ */

const is = (entity, state) => ({ condition: "state", entity, state });
const isNot = (entity, state) => ({ condition: "state", entity, state_not: state });
const any = (...conditions) => ({ condition: "or", conditions });

const NONE = { action: "none" };
const FULL = { columns: 12 };
const HALF = { columns: 6 };

/** Finds entities by meaning instead of by entity ID, so renaming is harmless. */
const entityFinder = (hass, deviceId) => {
  const entries = Object.values(hass.entities || {}).filter(
    (entry) => entry.device_id === deviceId && entry.platform === PLATFORM
  );
  const find = (domain, key, { includeHidden = false } = {}) =>
    entries.find(
      (entry) =>
        entry.entity_id.startsWith(`${domain}.`) &&
        entry.translation_key === key &&
        (includeHidden || !entry.hidden)
    )?.entity_id;
  // The connection sensor has no translation key, only a device class.
  const connection = entries.find(
    (entry) =>
      entry.entity_id.startsWith("binary_sensor.") &&
      !entry.translation_key &&
      hass.states[entry.entity_id]?.attributes.device_class === "connectivity"
  )?.entity_id;
  return { find, connection };
};

const deviceName = (device) => device?.name_by_user || device?.name;

const buildSection = (hass, role, deviceId, config, t) => {
  const { icon, alerts, maintenance, options } = APPLIANCES[role];
  const device = hass.devices?.[deviceId];
  const name = deviceName(device) || t(role);
  const url = `/config/devices/device/${deviceId}`;

  const heading = {
    type: "heading",
    heading: name,
    heading_style: "title",
    icon,
  };
  const section = (cards) => ({ type: "grid", cards });
  const note = (content, extra = {}) => ({
    type: "markdown",
    content,
    grid_options: FULL,
    ...extra,
  });

  if (!device) {
    return section([heading, note(t("device_missing", { name: t(role) }))]);
  }

  heading.tap_action = { action: "navigate", navigation_path: url };

  const { find, connection } = entityFinder(hass, deviceId);
  const state = find("sensor", "operation_state", { includeHidden: true });
  if (!state) {
    return section([heading, note(t("no_status", { name, url }))]);
  }

  const remoteStart = find("binary_sensor", "remote_start", { includeHidden: true });
  const progress = find("sensor", "program_progress");
  const finish = find("sensor", "program_finish_time");
  const activeProgram = find("select", "active_program");
  const selectedProgram = find("select", "selected_program");
  const door = find("sensor", "door");
  const power = find("switch", "power");
  const childLock = find("switch", "child_lock");
  const pause = find("button", "pause_program");
  const resume = find("button", "resume_program");
  const stop = find("button", "stop_program");

  const cards = [heading];
  const tile = (entity, label, rest = {}) => {
    if (entity) {
      cards.push({ type: "tile", entity, name: label, grid_options: HALF, ...rest });
    }
  };
  const perform = (action, target, data, confirmText) => {
    const tap = { action: "perform-action", perform_action: action };
    if (target) tap.target = target;
    if (data) tap.data = data;
    if (confirmText) tap.confirmation = { text: confirmText };
    return { tap_action: tap, icon_tap_action: tap, hold_action: NONE };
  };

  // 1. What is it doing?
  tile(connection, t("offline"), {
    icon: "mdi:cloud-off-outline",
    color: "red",
    hide_state: true,
    grid_options: FULL,
    visibility: [is(connection, "off")],
  });
  tile(state, t("status"), {
    icon,
    grid_options: FULL,
    visibility: [isNot(state, ["actionrequired", "error", "unavailable"])],
  });
  if (!connection) {
    tile(state, t("offline"), {
      icon: "mdi:cloud-off-outline",
      hide_state: true,
      grid_options: FULL,
      visibility: [is(state, "unavailable")],
    });
  }
  tile(state, t("needs_attention"), {
    icon: "mdi:alert-circle",
    color: "red",
    grid_options: FULL,
    visibility: [is(state, ["actionrequired", "error"])],
  });
  if (config.show_maintenance !== false) {
    for (const [key, alertIcon, color] of alerts) {
      const entity = find("sensor", key);
      if (!entity) continue;
      tile(entity, t(key), {
        icon: alertIcon,
        color,
        hide_state: true,
        grid_options: FULL,
        visibility: [is(entity, ["present", "confirmed"])],
      });
    }
  }

  // 2. When is it done?
  tile(progress, t("progress"), {
    color: "primary",
    grid_options: FULL,
    features: [{ type: "bar-gauge", min: 0, max: 100 }],
    visibility: [is(state, RUNNING), isNot(progress, NO_VALUE)],
  });
  tile(finish, t("remaining"), {
    icon: "mdi:timer-sand",
    visibility: [is(state, ACTIVE), isNot(finish, NO_VALUE)],
  });
  tile(finish, t("ready_at"), {
    icon: "mdi:clock-check-outline",
    time_format: "time",
    visibility: [is(state, ACTIVE), isNot(finish, NO_VALUE)],
  });
  // Choosing another option here would start it at once, so this tile only shows.
  tile(activeProgram, t("running_program"), {
    icon: "mdi:playlist-play",
    grid_options: FULL,
    tap_action: NONE,
    icon_tap_action: NONE,
    hold_action: NONE,
    visibility: [is(state, ACTIVE), isNot(activeProgram, NO_VALUE)],
  });
  tile(pause, t("pause"), {
    icon: "mdi:pause",
    hide_state: true,
    ...perform("button.press", { entity_id: pause }),
    visibility: [is(state, "run"), isNot(pause, "unavailable")],
  });
  tile(resume, t("resume"), {
    icon: "mdi:play",
    hide_state: true,
    ...perform("button.press", { entity_id: resume }),
    visibility: [is(state, "pause"), isNot(resume, "unavailable")],
  });
  tile(stop, t("stop"), {
    icon: "mdi:stop",
    color: "red",
    hide_state: true,
    ...perform("button.press", { entity_id: stop }, undefined, t("stop_confirm")),
    visibility: [is(state, ACTIVE), isNot(stop, "unavailable")],
  });

  // 3. Prepare and start the next program
  tile(selectedProgram, t("program"), {
    icon: "mdi:playlist-check",
    hide_state: true, // the dropdown already shows it
    grid_options: FULL,
    features: [{ type: "select-options" }],
    visibility: [is(state, "ready"), isNot(selectedProgram, "unavailable")],
  });
  if (selectedProgram) {
    const canStart = [is(state, "ready"), isNot(selectedProgram, NO_VALUE)];
    if (remoteStart) canStart.push(is(remoteStart, "on"));
    tile(selectedProgram, t("start"), {
      icon: "mdi:play",
      color: "green",
      hide_state: true,
      grid_options: FULL,
      ...perform(
        "home_connect.start_selected_program",
        undefined,
        { device_id: deviceId },
        t("start_confirm")
      ),
      visibility: canStart,
    });
  }
  tile(remoteStart, t("remote_hint"), {
    icon: "mdi:remote-off",
    hide_state: true,
    grid_options: FULL,
    visibility: [is(state, "ready"), is(remoteStart, "off")],
  });

  if (config.show_options !== false) {
    const found = options
      .map((key) => find("select", key) || find("switch", key))
      .filter(Boolean);
    if (found.length) {
      cards.push({
        type: "heading",
        heading: t("options"),
        heading_style: "subtitle",
        visibility: [
          is(state, "ready"),
          any(...found.map((entity) => isNot(entity, NO_VALUE))),
        ],
      });
      for (const entity of found) {
        const isSelect = entity.startsWith("select.");
        cards.push({
          type: "tile",
          entity,
          // The integration already ships translated option names.
          name: { type: "entity" },
          grid_options: isSelect ? FULL : HALF,
          ...(isSelect ? { hide_state: true, features: [{ type: "select-options" }] } : {}),
          visibility: [is(state, "ready"), isNot(entity, NO_VALUE)],
        });
      }
    }
  }

  // 4. The appliance itself
  if (door || power || childLock) {
    cards.push({
      type: "heading",
      heading: t("device"),
      heading_style: "subtitle",
      visibility: [isNot(state, "unavailable")],
    });
    tile(door, t("door"), { visibility: [isNot(door, "unavailable")] });
    // Hidden while a program is active: switching off would interrupt it.
    tile(power, t("power"), { icon: "mdi:power", visibility: [isNot(state, [...ACTIVE, "unavailable"])] });
    tile(childLock, t("child_lock"), {
      icon: "mdi:account-lock",
      visibility: [isNot(childLock, "unavailable")],
    });
  }

  if (
    config.show_maintenance !== false &&
    hass.user?.is_admin &&
    !maintenance.some((key) => find("sensor", key, { includeHidden: true }))
  ) {
    cards.push(note(t("maintenance_off", { url, topics: t(`reminders_${role}`) })));
  }

  return section(cards);
};

const buildView = (config, hass) => {
  const t = translator(hass);
  const chosen = ROLES.filter((role) => config[role]);
  return {
    title: t("title"),
    path: "home-connect",
    icon: "mdi:washing-machine",
    type: "sections",
    max_columns: Math.max(chosen.length, 1),
    sections: chosen.length
      ? chosen.map((role) => buildSection(hass, role, config[role], config, t))
      : [
          {
            type: "grid",
            cards: [{ type: "markdown", content: t("not_configured"), grid_options: FULL }],
          },
        ],
  };
};

/* ------------------------------------------------------------------ */
/* Strategies                                                          */
/* ------------------------------------------------------------------ */

class HomeConnectDashboardStrategy extends HTMLElement {
  static registryDependencies = ["entities", "devices"];

  static configRequired = true;

  static getCreateSuggestions(hass) {
    return { title: translator(hass)("title"), icon: "mdi:washing-machine" };
  }

  static getConfigElement() {
    return document.createElement(`${TYPE}-editor`);
  }

  static async generate(config, hass) {
    return { views: [buildView(config, hass)] };
  }
}

/** Same content as a single view, for use inside an existing dashboard. */
class HomeConnectViewStrategy extends HTMLElement {
  static registryDependencies = ["entities", "devices"];

  static async generate(config, hass) {
    return buildView(config, hass);
  }
}

/* ------------------------------------------------------------------ */
/* Editor                                                              */
/* ------------------------------------------------------------------ */

/** Lists Home Connect devices per role; reads disabled entities as well. */
const findAppliances = async (hass) => {
  const registry = await hass.callWS({ type: "config/entity_registry/list" });
  const result = { washer: [], dishwasher: [], all: [] };
  const seen = new Set();
  const option = (id) => ({ value: id, label: deviceName(hass.devices[id]) || id });
  for (const entry of registry) {
    if (entry.platform !== PLATFORM || !hass.devices[entry.device_id]) continue;
    if (!seen.has(entry.device_id)) {
      seen.add(entry.device_id);
      result.all.push(option(entry.device_id));
    }
    const role = ROLES.find((key) => APPLIANCES[key].fingerprint === entry.translation_key);
    if (role) result[role].push(option(entry.device_id));
  }
  return result;
};

/** Home Assistant loads its form element on demand; ask for it, but never wait forever. */
const loadForm = async () => {
  if (customElements.get("ha-form")) return true;
  try {
    const helpers = await window.loadCardHelpers?.();
    if (helpers) {
      await helpers.createCardElement({ type: "tile", entity: "sun.sun" });
      await customElements.whenDefined("hui-tile-card");
      await customElements.get("hui-tile-card").getConfigElement();
    }
  } catch (_err) {
    // The plain fallback below still works.
  }
  return Promise.race([
    customElements.whenDefined("ha-form").then(() => true),
    new Promise((resolve) => setTimeout(() => resolve(false), 1500)),
  ]);
};

class HomeConnectDashboardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._loading) {
      this._loading = true;
      this._load();
    }
    if (this._form) this._form.hass = hass;
  }

  async _load() {
    const [hasForm, appliances] = await Promise.all([
      loadForm(),
      findAppliances(this._hass).catch(() => ({ washer: [], dishwasher: [], all: [] })),
    ]);
    this._hasForm = hasForm;
    this._appliances = appliances;
    this._build();
  }

  get _data() {
    return { show_options: true, show_maintenance: true, ...this._config };
  }

  /** Detected devices, or every device if none could be detected at all. */
  _choices(role) {
    const { all } = this._appliances;
    const unsure = !this._appliances.washer.length && !this._appliances.dishwasher.length;
    const choices = unsure ? all : this._appliances[role];
    const current = this._config?.[role];
    // Never drop a saved selection just because it was not detected.
    if (current && !choices.some((choice) => choice.value === current)) {
      return [
        ...choices,
        { value: current, label: deviceName(this._hass.devices[current]) || current },
      ];
    }
    return choices;
  }

  _build() {
    const t = translator(this._hass);
    const { washer, dishwasher, all } = this._appliances;
    this.replaceChildren();

    const intro = document.createElement("p");
    intro.style.cssText = "margin: 0 0 16px; color: var(--secondary-text-color);";
    intro.textContent = !all.length
      ? t("editor_none")
      : washer.length || dishwasher.length
        ? t("editor_intro")
        : `${t("editor_intro")} ${t("editor_unsure")}`;
    this.append(intro);

    if (this._hasForm) {
      this._form = document.createElement("ha-form");
      this._form.hass = this._hass;
      this._form.schema = [
        ...ROLES.map((role) => ({
          name: role,
          selector: { select: { mode: "dropdown", options: this._choices(role) } },
        })),
        { name: "show_options", selector: { boolean: {} } },
        { name: "show_maintenance", selector: { boolean: {} } },
      ];
      this._form.computeLabel = (field) => t(field.name);
      this._form.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        this._changed(ev.detail.value);
      });
      this.append(this._form);
    } else {
      this._fields = this._buildPlainFields(t);
    }
    this._update();
  }

  _buildPlainFields(t) {
    const fields = {};
    const row = (key, control, inline) => {
      const label = document.createElement("label");
      label.style.cssText = inline
        ? "display: flex; gap: 8px; align-items: center; margin-bottom: 16px;"
        : "display: grid; gap: 4px; margin-bottom: 16px;";
      label.append(...(inline ? [control, t(key)] : [t(key), control]));
      this.append(label);
      fields[key] = control;
    };
    for (const role of ROLES) {
      const select = document.createElement("select");
      select.style.cssText =
        "font: inherit; padding: 12px; color: var(--primary-text-color); background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 8px;";
      select.append(
        new Option(t("none"), ""),
        ...this._choices(role).map(({ value, label }) => new Option(label, value))
      );
      select.addEventListener("change", () =>
        this._changed({ ...this._data, [role]: select.value })
      );
      row(role, select, false);
    }
    for (const key of ["show_options", "show_maintenance"]) {
      const box = document.createElement("input");
      box.type = "checkbox";
      box.addEventListener("change", () => this._changed({ ...this._data, [key]: box.checked }));
      row(key, box, true);
    }
    return fields;
  }

  _update() {
    if (!this._config) return;
    if (this._form) this._form.data = this._data;
    if (this._fields) {
      for (const role of ROLES) this._fields[role].value = this._config[role] || "";
      this._fields.show_options.checked = this._data.show_options;
      this._fields.show_maintenance.checked = this._data.show_maintenance;
    }
  }

  _changed(value) {
    const config = { ...value };
    // Keep the saved configuration small: drop empty and default values.
    for (const role of ROLES) if (!config[role]) delete config[role];
    if (config.show_options !== false) delete config.show_options;
    if (config.show_maintenance !== false) delete config.show_maintenance;
    this._config = config;
    this._update();
    this.dispatchEvent(
      new CustomEvent("config-changed", { bubbles: true, composed: true, detail: { config } })
    );
  }
}

/* ------------------------------------------------------------------ */
/* Registration                                                        */
/* ------------------------------------------------------------------ */

const define = (tag, element) => {
  if (!customElements.get(tag)) customElements.define(tag, element);
};
define(`${TYPE}-editor`, HomeConnectDashboardEditor);
define(`ll-strategy-dashboard-${TYPE}`, HomeConnectDashboardStrategy);
define(`ll-strategy-view-${TYPE}`, HomeConnectViewStrategy);

window.customStrategies = window.customStrategies || [];
if (!window.customStrategies.some((entry) => entry.type === TYPE)) {
  window.customStrategies.push({
    type: TYPE,
    strategyType: "dashboard",
    name: "Home Connect Dashboard",
    description: String(navigator.language).startsWith("de")
      ? "Waschmaschine und Spülmaschine auf einen Blick."
      : "Washing machine and dishwasher at a glance.",
    documentationURL: "https://github.com/mbaiti/home-connect-dashboard",
  });
}

console.info(`Home Connect Dashboard ${VERSION}`);
