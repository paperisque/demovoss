# assets/img — Fotos für „Fünf Disziplinen“

Die Leistungs-Sektion (`#leistungen`) hat einen Umschalter **SVG / Foto**.
- **SVG** = die gezeichneten Gold-Linien (fertig, im Markup, brauchen nichts).
- **Foto** = echte, behandelte Aufnahmen. **Diese Dateien hier.**

## So aktivierst du die Foto-Variante

Lege fünf Bilder mit genau diesen Namen ab:

```
assets/img/service-01.jpg   — Premium-Fahrzeuge
assets/img/service-02.jpg   — Hochsicherheitstresore
assets/img/service-03.jpg   — Komplexe Schließsysteme
assets/img/service-04.jpg   — Schlüsselverlust
assets/img/service-05.jpg   — Schlüssel & Codes
```

Mehr ist nicht nötig: Beim Klick auf **„Foto“** werden sie geladen (lazy),
auf 4:3 zugeschnitten und automatisch in die Gold/Schwarz-Palette getönt
(Filter sitzt in `css/styles.css → .service__photo`). Fehlt eine Datei,
bleibt der Platzhalter „FOTO 0X“ stehen — kein kaputtes Bild.

- Format: **JPG**, möglichst **4:3** (z. B. 1600×1200), Motiv mittig.
- Kein Logo/Text im Bild, kein grelles Rot — der Tonungs-Filter erwartet
  neutrale, eher dunkle Vorlagen.

## Bild-Idee (gilt für SVG und Foto)

Kein Close-up bis zur Unkenntlichkeit — **der Zielbereich** am Objekt,
aber das Objekt bleibt **erkennbar**:

| Nr | Objekt erkennbar als | Kadriert auf den Zielbereich |
|----|----------------------|------------------------------|
| 01 | Flanke eines Oberklassewagens | Türgriff + Schließzylinder |
| 02 | Front eines Tresors | Zahlenrad + Speichengriff |
| 03 | (Panzer-)Tür | Profilzylinder im Schloss, Riegel ausgefahren |
| 04 | Schloss/Rosette | Schlüsselloch + abgebrochener/fehlender Schlüssel |
| 05 | moderner Funkschlüssel | Transponderschlüssel neben Codekarte |

## Bilder finden — Suchbegriffe (Stock) + KI-Prompts

> Queries und Prompts sind **englisch** — so liefern Stock-Seiten und Bild-
> modelle die besten Treffer.

### Auswahl-Kriterien (für alle 5 gleich — damit es als Serie wirkt)

- **Dunkel & low-key.** Tiefer Hintergrund, ein warmes Streiflicht. Die Seite
  legt ohnehin Gold-Tonung + Korn drüber → **nicht vorab einfärben**, neutral/
  dunkel reicht. Helle, bunte oder flach ausgeleuchtete Bilder meiden.
- **Objekt erkennbar, aber auf den Zielbereich kadriert** — kein Extrem-Makro.
- **Keine Menschen, keine Gesichter/Hände, kein Text/Logo, kein Rot.**
- **Keine erkennbaren Marken-Embleme** (Auto-Logos etc.) — rechtlich sauberer.
- Quer-Format, ~**4:3**, Motiv mittig.

### Wo suchen

- Kostenlos, kommerziell nutzbar: **Unsplash**, **Pexels**, **Pixabay**.
- Bezahlt, größere Auswahl: **Adobe Stock**, **Shutterstock**, **iStock**.
- Generieren: **Midjourney**, **DALL·E**, **Flux**, **Stable Diffusion**.

### Stock-Suchbegriffe (je 3–4 Varianten kombinieren)

1. **service-01 · Premium-Fahrzeuge**
   `luxury car door handle close up dark` · `car door handle chrome detail moody`
   · `premium car door lock cylinder` · `sports car door detail black background`
2. **service-02 · Hochsicherheitstresore**
   `safe combination dial close up` · `vault dial spoke handle dark` ·
   `bank vault door detail moody` · `steel safe lock mechanism`
3. **service-03 · Komplexe Schließsysteme**
   `euro profile cylinder lock detail` · `high security door lock` ·
   `deadbolt strike plate dark` · `armored door lock close up`
4. **service-04 · Schlüsselverlust**
   `old keyhole close up dark` · `key in door lock moody` ·
   `broken key in lock` · `brass lock escutcheon low light`
5. **service-05 · Schlüssel & Codes**
   `car key fob dark surface` · `transponder car key close up` ·
   `key and key card locksmith` · `car remote key black background`

### KI-Prompts (copy-paste)

**Stil-Präfix für alle** (vorn dranhängen):
`dark cinematic product photography, near-black background #0a0a0c, single warm
gold key light #c8a44d, deep shadows, shallow depth of field, fine film grain,
premium, discreet, quiet, German precision, ultra detailed`

**Negativ-Prompt für alle:**
`people, faces, hands, text, words, logos, brand badges, watermark, bright red,
clutter, flat lighting, cartoon, illustration, oversaturated`

1. **service-01** — `the door of a luxury car, framed on the chrome door handle
   and key cylinder, the car flank still recognizable, brushed metal and deep
   black paint, warm gold rim light from upper left`
2. **service-02** — `the front of a high-security safe, framed on the combination
   dial and the three-spoke steel handle, heavy machined door recognizable, warm
   gold light grazing the metal, subtle reflections`
3. **service-03** — `an armored door edge, framed on a high-security euro-profile
   cylinder lock with the deadbolt extended into the strike plate, precise
   machined steel, warm gold rim light`
4. **service-04** — `a brass-and-steel door lock escutcheon with a keyhole, a
   single key resting at the keyway, mood of a lost or forgotten key, restrained
   and quiet, warm gold light`
5. **service-05** — `a modern transponder car key fob next to a code/key card on
   a dark workshop surface, the key fob with emergency blade recognizable, warm
   gold accent light, shallow depth of field`

Format anhängen: bei Midjourney `--ar 4:3`, sonst „aspect ratio 4:3, landscape“.
