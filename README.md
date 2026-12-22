# Home Assistant - Home Connect Dashboard

[![Marketplace (ehem. HACS)](https://img.shields.io/badge/Marketplace_%28ehem._HACS%29-Custom-orange.svg)](https://github.com/mbaiti/home-connect-dashboard)

Dieses Dashboard für [Home Assistant](https://www.home-assistant.io/) zeigt Waschmaschine und Spülmaschine mit Home Connect (Bosch, Siemens, Neff, Gaggenau) auf einen Blick. Sie wählen nur Ihre Geräte aus, den Rest baut das Dashboard selbst auf.

*English summary [below](#english).*

![Dashboard im hellen Design](docs/light.png)

![Dashboard im dunklen Design](docs/dark.png)

## Features

*   **Einfache Einrichtung:** Geräte beim Anlegen des Dashboards auswählen, ganz ohne YAML.
*   **Nur Standardkarten:** Keine weiteren Karten nötig; helles und dunkles Design werden automatisch übernommen.
*   **Nur das Wichtige:** Das Dashboard blendet ein, was gerade zählt.

| Situation | Angezeigt wird |
| --- | --- |
| Programm läuft | Fortschritt, Restzeit, Uhrzeit des Endes, Programm, Pausieren, Abbrechen |
| Bereit | Programmauswahl, Programmoptionen, Starten |
| Fernstart aus | Hinweis, ihn am Gerät einzuschalten |
| Störung oder Eingriff nötig | roter Hinweis |
| Salz, Klarspüler, i-Dos oder Pflege fällig | gelber Hinweis |
| Keine Verbindung | ein einzelner Hinweis |

Starten und Abbrechen fragen vorher nach. Der Ein/Aus-Schalter verschwindet, solange ein Programm läuft. Welche Knöpfe und Optionen erscheinen, hängt davon ab, was Ihr Gerät über Home Connect anbietet.

## Installation

### Voraussetzungen

*   Home Assistant **2026.5** oder neuer.
*   Die offizielle Integration [Home Connect](https://www.home-assistant.io/integrations/home_connect/). „Home Connect Alt“ wird nicht unterstützt.
*   Für die empfohlene Installation: der **Marketplace (ehem. HACS)**, seit Home Assistant 2026.11 fester Bestandteil von Home Assistant.

### Methode 1: Installation über den Marketplace (ehem. HACS) (Empfohlen)

1.  Öffnen Sie **Einstellungen** > **Marketplace** (ehem. HACS).
2.  Fügen Sie `https://github.com/mbaiti/home-connect-dashboard` über den Link als benutzerdefiniertes Repository hinzu (Kategorie `Dashboard`).
3.  Installieren Sie das Dashboard und laden Sie anschließend den Browser neu.

> Ältere Home-Assistant-Versionen mit separat installiertem HACS funktionieren genauso über die HACS-Oberfläche.

### Methode 2: Manuelle Installation

1.  Kopieren Sie `dist/home-connect-dashboard.js` in den Ordner `<config>/www/`.
2.  Tragen Sie unter **Einstellungen** > **Dashboards** > **⋮** > **Ressourcen** die URL `/local/home-connect-dashboard.js` als JavaScript-Modul ein.
3.  Laden Sie den Browser neu.

## Konfiguration

1.  Gehen Sie zu **Einstellungen** > **Dashboards** und klicken Sie auf **"Dashboard hinzufügen"**.
2.  Wählen Sie unter „Community-Dashboards“ das **Home Connect Dashboard**.
3.  Wählen Sie Waschmaschine und Spülmaschine aus. Eines der beiden Geräte genügt.

Zum Ändern öffnen Sie das Dashboard und klicken auf den Stift oben rechts.

![Geräteauswahl](docs/editor.png)

### Hinweise zu Salz, Klarspüler und i-Dos einschalten

Home Assistant legt diese Sensoren deaktiviert an. Klicken Sie im Dashboard auf den Gerätenamen und aktivieren Sie dort die gewünschten Sensoren. Administratoren sehen einen Hinweis, solange noch keiner aktiv ist.

### Konfiguration per YAML

```yaml
strategy:
  type: custom:home-connect-dashboard
  washer: GERÄTE-ID
  dishwasher: GERÄTE-ID
  show_options: true
  show_maintenance: true
```

Als einzelne Ansicht in einem bestehenden Dashboard:

```yaml
views:
  - strategy:
      type: custom:home-connect-dashboard
      washer: GERÄTE-ID
```

## English

A ready-made Home Assistant dashboard for one washing machine and one dishwasher connected through the official Home Connect integration. It uses built-in cards only and follows your light or dark theme. Requires Home Assistant 2026.5 or newer.

Install it from the Marketplace ("Add from link") or as a custom HACS repository of type "Dashboard". Then go to Settings → Dashboards → Add dashboard → Home Connect Dashboard and pick your appliances. The interface is available in English and German.

## Haftungsausschluss

Dies ist ein inoffizielles Projekt und steht in keiner Verbindung mit der BSH Hausgeräte GmbH oder Home Connect. Es wird von der Community entwickelt und gewartet.
