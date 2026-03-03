# PROMPT — PHASE 10 : Dimension Technique ERP (Slide 12)

## Contexte
Présenter la profondeur technique ERP pour les encadrants — prouver la rigueur.

## Instructions
Utilise `slide-builder.skill.md` (TYPE: tech-erp).
Charge `data/tech-stack.json#erp_components`.

## Layout
- SECTION_LABEL : "DIMENSION TECHNIQUE ERP"
- TITRE : "Une Architecture Technique Sérieuse"
- Grille 3x2 de composants techniques :

1. 📝 EXTENSION AL
   Badge : [AL] fond sombre code-style
   "Extension native AL — Aucune modification du code source BC. 8+ tables, Codeunits, API Pages."

2. 🗄 TABLES PERSONNALISÉES
   Badge : [DATA MODEL]
   "RDV Header/Line, Resource Calendar, Status Log, AI Data, Client Portal Session"

3. ⚙️ CODEUNITS MÉTIER
   Badge : [BUSINESS LOGIC]
   "Scheduling Engine · Conflict Resolver · Lifecycle Manager · Notification Dispatcher · AI Feeder"

4. 🔌 API PAGES (15)
   Badge : [REST API]
   "15 endpoints OData/REST · OAuth 2.0 · Postman docs · Rate-limited · Versionnés"

5. 📊 ROLE CENTER MANAGER
   Badge : [UI/UX BC]
   "KPIs temps réel · Alertes IA · Prévision 2 semaines · Performance mécaniciens"

6. 🤖 AZURE ML (5 MODÈLES)
   Badge : [AI]
   "Recommandation créneaux · Estimation durée · NLP booking · Forecast demande · Anomaly detection"

## Style technique
- Fond de chaque badge : rgba(26,158,124,0.1), texte SECONDARY, font monospace
- Cartes avec fond CARD_BG
- 1 extrait de code AL illustratif en encart (fond très sombre, texte vert monospace) :
  ```al
  codeunit 50100 "RDV Scheduling Engine"
  {
    procedure CheckAvailability(MechCode: Code[20]; SlotTime: DateTime): Boolean
    begin
      // Vérifie mécanicien + machine + créneau simultanément
      exit(CheckMechanic(MechCode, SlotTime) and
           CheckMachine(SlotTime) and
           not HasConflict(SlotTime));
    end;
  }
  ```

## Output attendu
HTML 1920x1080. Style tech/dev. Code snippet visible. Fond PRIMARY.
