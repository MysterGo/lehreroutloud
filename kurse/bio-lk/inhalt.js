// Inhalte des Klausurbegleiters „Klausur 2 – Das kommt vor“ (Bio LK Q2)
// Aufbau: THEMEN → gruppen → karten. Jede Karte: merksatz, begriffe [[Begriff, Definition]],
// erklaerung (HTML), anim (optional, siehe app.js), denk {op, frage, tipp?, loesung}, buch.
window.KLAUSUR = {
  titel: "Klausur 2 – Das kommt vor",
  untertitel: "Molekulare Grundlagen der Vererbung",
  themen: [
  {
    id: "dna", nr: "1", titel: "DNA", farbe: "t1",
    gruppen: [
    {
      titel: "Bau und Funktion",
      karten: [
      {
        id: "dna-aufbau", titel: "Struktur und molekularer Aufbau",
        merksatz: "Die DNA ist ein Doppelstrang aus Nukleotiden: Zucker-Phosphat-Rückgrat außen, komplementäre Basenpaare (A–T, G–C) innen, die Stränge laufen antiparallel.",
        begriffe: [
          ["Nukleotid", "Baustein der Nukleinsäuren aus Phosphatrest, Zucker (Desoxyribose bzw. Ribose) und einer organischen Base."],
          ["Desoxyribose", "Zucker der DNA mit fünf C-Atomen (1' bis 5'). Am 1'-C sitzt die Base, am 5'-C das Phosphat, am 3'-C eine freie OH-Gruppe. Im Gegensatz zur Ribose fehlt am 2'-C die OH-Gruppe."],
          ["Purin- / Pyrimidinbasen", "Purine (Adenin, Guanin) haben einen Doppelring, Pyrimidine (Thymin, Cytosin, in RNA Uracil) einen Einfachring. Ein Basenpaar besteht immer aus einem Purin und einem Pyrimidin, deshalb ist die Helix überall gleich breit."],
          ["komplementär", "Zwei Basen passen zueinander: A paart mit T (2 Wasserstoffbrücken), G mit C (3 Wasserstoffbrücken). Die Sequenz eines Strangs legt damit den anderen fest."],
          ["antiparallel", "Die beiden Stränge laufen in entgegengesetzter Richtung: Einem 5'-Ende liegt immer ein 3'-Ende gegenüber."],
          ["Zucker-Phosphat-Rückgrat", "Die Nukleotide sind über Phosphodiesterbindungen zwischen dem 3'-C des einen und dem 5'-C des nächsten Zuckers verknüpft."],
          ["Doppelhelix", "Räumliche Struktur der DNA nach Watson und Crick: zwei Stränge winden sich wie eine Wendeltreppe um eine Achse, etwa 10 Basenpaare pro Windung."],
          ["Chargaff-Regel", "In doppelsträngiger DNA ist der Anteil von A gleich dem von T und der von G gleich dem von C. Das Verhältnis (A+T) : (G+C) ist artspezifisch."]
        ],
        erklaerung: "<p>Die DNA (Desoxyribonukleinsäure) speichert die Erbinformation in ihrer <b>Basensequenz</b>. Jedes Nukleotid besteht aus Phosphat, Desoxyribose und einer der Basen A, T, G oder C. Die Nukleotide eines Strangs hängen über das Zucker-Phosphat-Rückgrat zusammen, sodass jeder Strang ein <b>5'-Ende</b> (Phosphat) und ein <b>3'-Ende</b> (OH-Gruppe) hat.</p><p>Zwei Stränge lagern sich über Wasserstoffbrücken zwischen komplementären Basen zusammen. Weil G–C drei und A–T nur zwei Brücken bildet, ist GC-reiche DNA stabiler und trennt sich erst bei höherer Temperatur. Der Doppelstrang verdreht sich zur Doppelhelix.</p><p><b>DNA vs. RNA:</b> RNA enthält Ribose statt Desoxyribose und Uracil statt Thymin. Sie ist meist einsträngig und deutlich kürzer.</p>",
        anim: "helix",
        denk: {
          op: "Berechnen und begründen",
          frage: "Eine doppelsträngige DNA enthält 18 % Adenin. Gib die Anteile von Thymin, Guanin und Cytosin an. Zusatz: Diese DNA und eine zweite mit 32 % Adenin werden erhitzt. Welche trennt sich früher in Einzelstränge?",
          loesung: "<p>Thymin = 18 % (komplementär zu A). Für G und C bleiben 100 − 36 = 64 %, also <b>G = C = 32 %</b>.</p><p>Die zweite DNA hat A = T = 32 % und nur G = C = 18 %. Sie hat weniger G–C-Paare mit drei Wasserstoffbrücken und schmilzt deshalb <b>früher</b>.</p>"
        },
        buch: "S. 340/341"
      },
      {
        id: "dna-verpackung", titel: "Verpackungsstufen",
        merksatz: "Rund 2 m DNA passen in einen Zellkern von etwa 10 µm, weil sie mit Histonen stufenweise bis zum Chromosom verpackt wird.",
        begriffe: [
          ["Histone", "Basische Proteine, um die sich die DNA wickelt. Je acht Histone bilden ein Oktamer."],
          ["Nukleosom", "Ein Histon-Oktamer mit der darum gewickelten DNA (knapp zwei Windungen). Kleinste Verpackungseinheit."],
          ["Perlenschnur (Nukleofilament)", "Viele Nukleosomen hintereinander, verbunden durch Linker-DNA, etwa 11 nm dick."],
          ["30-nm-Faser (Chromatinfibrille)", "Die Perlenschnur ist zu einer dickeren Faser aufgewickelt."],
          ["Schleifendomänen", "Die Faser bildet Schleifen, die an einem Proteingerüst befestigt sind."],
          ["Chromatin", "Gesamtheit aus DNA und den daran gebundenen Proteinen im Zellkern."],
          ["Chromosom", "Höchste Verpackungsstufe. Sichtbar ist es nur während der Zellteilung (Metaphase-Chromosom)."]
        ],
        erklaerung: "<p>Ausgestreckt wäre die DNA einer menschlichen Zelle rund 2 m lang. Damit sie in den Zellkern passt, wird sie in mehreren Stufen verdichtet: <b>Doppelhelix → Nukleosomen (Perlenschnur) → 30-nm-Faser → Schleifendomänen → gefaltete Schleifen → Chromosom</b>.</p><p><b>Vorteile:</b> platzsparend, geordnet, die DNA ist vor Schäden geschützt und lässt sich bei der Teilung sauber verteilen.<br><b>Nachteil:</b> Dicht gepackte DNA ist für Enzyme schlecht zugänglich und kann nicht abgelesen werden. Die Zelle nutzt genau das zur <b>Genregulation</b>: Gene in locker gepackten Bereichen sind aktiv, stark kondensierte bleiben stumm.</p><p>Prokaryoten haben keine Histone. Ihre ringförmige DNA liegt frei im Cytoplasma (Nucleoid).</p>",
        anim: "verpackung",
        denk: {
          op: "Erläutern",
          frage: "Erläutere, warum Gene in stark kondensierten Chromatinbereichen kaum abgelesen werden, und welchen Nutzen die Zelle daraus zieht.",
          loesung: "<p>Damit ein Gen transkribiert wird, muss die RNA-Polymerase an den Promotor binden und die DNA öffnen. In stark kondensiertem Chromatin ist die DNA eng um Histone gewickelt und mehrfach gefaltet, die Bindestellen sind also <b>nicht zugänglich</b>.</p><p>Die Zelle kann so ganze Bereiche gezielt <b>abschalten</b>. Jede Zelle enthält zwar alle Gene, nutzt aber nur die, die sie gerade braucht (z. B. Leberzelle vs. Nervenzelle).</p>"
        },
        buch: "Kondensation der DNA (OneNote)"
      },
      {
        id: "dna-skizze", titel: "Skizze anfertigen können",
        merksatz: "Eine gute DNA-Skizze zeigt zwei antiparallele Stränge mit 5'/3'-Enden, das Zucker-Phosphat-Rückgrat außen, komplementäre Basenpaare innen und die Wasserstoffbrücken (2 bei A–T, 3 bei G–C).",
        begriffe: [
          ["Strickleitermodell", "Vereinfachte, „aufgedrehte“ Darstellung der DNA: Holme = Zucker-Phosphat-Rückgrat, Sprossen = Basenpaare."],
          ["Leserichtung", "Wird immer von 5' nach 3' angegeben. Am Pfeil an jedem Strang muss die Richtung erkennbar sein."],
          ["Nukleotid einkreisen", "Ein Nukleotid umfasst genau ein Phosphat, einen Zucker und eine Base desselben Strangs, nicht das Basenpaar."]
        ],
        erklaerung: "<p>In der Klausur kann verlangt werden, einen DNA-Abschnitt zu zeichnen oder eine Abbildung zu beschriften. Achte auf diese <b>Checkliste</b>:</p><ul><li>Zwei Stränge, einer mit 5' oben, der andere mit 3' oben (antiparallel).</li><li>Fünfeck = Desoxyribose, Kreis = Phosphat, Basen innen.</li><li>Nur A–T und G–C, mit 2 bzw. 3 Strichen für die Wasserstoffbrücken.</li><li>Das Phosphat verbindet das 3'-C eines Zuckers mit dem 5'-C des nächsten.</li><li>Beschriftung: Nukleotid, Basenpaar, Zucker-Phosphat-Rückgrat, 5'/3'-Enden.</li></ul>",
        anim: "skizze",
        denk: {
          op: "Zeichnen",
          frage: "Zeichne auf Papier zwei Basenpaare (A–T und G–C) als Strickleiter. Kennzeichne die 5'- und 3'-Enden, die Wasserstoffbrücken und kreise ein Nukleotid ein. Vergleiche danach mit der Musterskizze oben.",
          loesung: "<p>Prüfe: Stehen 5' und 3' an beiden Strängen gegenläufig? Hat A–T zwei und G–C drei Striche? Umfasst dein Kreis Phosphat, Zucker und Base <b>eines</b> Strangs? Dann passt deine Skizze.</p>"
        },
        buch: "S. 340/341, AB „Bau der DNA“"
      }]
    },
    {
      titel: "Replikation der DNA",
      karten: [
      {
        id: "rep-meselson", titel: "Meselson & Stahl Experiment",
        merksatz: "Meselson und Stahl zeigten mit schwerem und leichtem Stickstoff, dass die DNA semikonservativ repliziert wird: Jeder neue Doppelstrang besteht aus einem alten und einem neuen Strang.",
        begriffe: [
          ["semikonservativ", "Jeder Tochterdoppelstrang enthält einen Elternstrang und einen neu synthetisierten Strang."],
          ["konservativ", "Hypothese: Der Elterndoppelstrang bleibt ganz erhalten, die Kopie ist komplett neu."],
          ["dispersiv", "Hypothese: Alte und neue Abschnitte sind in beiden Strängen gemischt verteilt."],
          ["¹⁵N / ¹⁴N", "Schwerer und leichter Stickstoff-Isotop. Bakterien bauen ihn in die Basen der DNA ein, so lässt sich alte von neuer DNA unterscheiden (Markierung, „Tracer“)."],
          ["Dichtegradientenzentrifugation", "Trennt Moleküle nach ihrer Dichte: schwere DNA sinkt weiter nach unten, leichte bleibt weiter oben. Jede Dichte bildet eine Bande."]
        ],
        erklaerung: "<p><b>Aufbau:</b> E. coli wächst viele Generationen auf ¹⁵N, die gesamte DNA ist „schwer“. Dann kommen die Bakterien auf ein Medium mit ¹⁴N. Nach jeder Teilung wird DNA entnommen und zentrifugiert.</p><p><b>Ergebnis:</b> Nach der 1. Teilung gibt es nur <b>eine mittlere Bande</b>. Das widerlegt das konservative Modell, das eine schwere und eine leichte Bande erwarten lässt. Nach der 2. Teilung gibt es <b>eine mittlere und eine leichte Bande</b>. Das widerlegt das dispersive Modell, nach dem es weiterhin nur eine Bande geben dürfte.</p><p><b>Deutung:</b> Nur das semikonservative Modell erklärt beide Ergebnisse. Es ist auch das „eleganteste“: Jeder alte Strang dient direkt als Vorlage (Matrize), und Fehler im neuen Strang lassen sich am alten erkennen.</p>",
        anim: "meselson",
        denk: {
          op: "Vorhersagen und begründen",
          frage: "Welche Banden erwartest du nach der 3. Teilung im ¹⁴N-Medium, und in welchem Verhältnis?",
          loesung: "<p>Nach drei Teilungen gibt es 8 Doppelstränge. Nur 2 davon enthalten noch einen der beiden ursprünglichen ¹⁵N-Stränge (mittlere Bande), 6 sind rein ¹⁴N (leichte Bande).</p><p>Also: <b>mittlere Bande : leichte Bande = 1 : 3</b>. Eine schwere Bande gibt es nicht mehr.</p>"
        },
        buch: "AB Meselson und Stahl, OneNote „Replikationsmodelle“"
      },
      {
        id: "rep-ablauf", titel: "Grundablauf",
        merksatz: "Bei der Replikation wird die Doppelhelix geöffnet, jeder Einzelstrang dient als Matrize, und DNA-Polymerasen bauen komplementäre Nukleotide immer in 5'→3'-Richtung an.",
        begriffe: [
          ["Replikation", "Identische Verdopplung der DNA vor jeder Zellteilung."],
          ["Replikationsursprung", "Startpunkt der Replikation. Eukaryotische Chromosomen haben viele davon (beim Menschen bis zu etwa 20 000), meist A-T-reich."],
          ["Replikationsgabel", "Y-förmige Stelle, an der die Doppelhelix gerade geöffnet wird. Von jedem Startpunkt laufen zwei Gabeln in entgegengesetzte Richtungen."],
          ["Matrize", "Der Einzelstrang, der als Vorlage für den neuen komplementären Strang dient."],
          ["Primer", "Kurzes RNA-Stück (ca. 10 Nukleotide), das die Primase setzt. Die DNA-Polymerase braucht sein freies 3'-OH-Ende als Startpunkt."]
        ],
        erklaerung: "<ol><li><b>Entwinden und Öffnen:</b> Die Topoisomerase entspannt die Helix, die Helicase trennt die Wasserstoffbrücken unter ATP-Verbrauch. Es entsteht die Replikationsgabel.</li><li><b>Stabilisieren:</b> SSB-Proteine halten die Einzelstränge auseinander.</li><li><b>Starten:</b> Die Primase setzt einen RNA-Primer.</li><li><b>Verlängern:</b> Die DNA-Polymerase III hängt komplementäre Nukleotide an das freie 3'-Ende. Sie liest die Matrize 3'→5' und synthetisiert 5'→3'.</li><li><b>Aufräumen:</b> Die DNA-Polymerase I ersetzt die RNA-Primer durch DNA, die Ligase schließt die letzten Lücken im Rückgrat.</li></ol><p>Die DNA-Polymerase liest ihre Arbeit Korrektur. Falsch eingebaute Nukleotide werden meist sofort ersetzt.</p>",
        anim: "gabel",
        denk: {
          op: "Erklären",
          frage: "Erkläre, warum Replikationsstartpunkte bevorzugt in A-T-reichen Bereichen liegen.",
          loesung: "<p>A–T-Paare sind nur über <b>zwei</b> Wasserstoffbrücken verbunden, G–C-Paare über drei. In A-T-reichen Bereichen lassen sich die Stränge deshalb mit weniger Energie trennen. Die Replikation kann dort leichter starten.</p>"
        },
        buch: "S. 346/347"
      },
      {
        id: "rep-enzyme", titel: "Beteiligte Enzyme",
        merksatz: "Sechs Enzyme arbeiten im Multienzymkomplex zusammen: Topoisomerase, Helicase, SSB-Proteine, Primase, DNA-Polymerase (III und I) und Ligase.",
        begriffe: [
          ["Topoisomerase", "Entspiralisiert die DNA vor der Gabel und verhindert, dass sich Spannung aufbaut."],
          ["Helicase", "Trennt die Wasserstoffbrücken zwischen den Basenpaaren (ATP-abhängig) und öffnet so die Doppelhelix."],
          ["SSB-Proteine", "Single-strand binding proteins: stabilisieren die Einzelstränge, damit sie sich nicht wieder zusammenlagern."],
          ["Primase", "Eine RNA-Polymerase, die kurze RNA-Primer als Startpunkt für die DNA-Polymerase synthetisiert."],
          ["DNA-Polymerase III", "Verknüpft freie Nukleotide komplementär zur Matrize, nur in 5'→3'-Richtung und nur an ein vorhandenes 3'-OH-Ende."],
          ["DNA-Polymerase I", "Entfernt die RNA-Primer und ersetzt sie durch DNA-Nukleotide."],
          ["Ligase", "Verbindet die letzten Lücken im Zucker-Phosphat-Rückgrat, z. B. zwischen Okazaki-Fragmenten (ATP-abhängig)."]
        ],
        erklaerung: "<p>Merke dir die Enzyme in der Reihenfolge, in der sie an der Gabel gebraucht werden: <b>Entspannen – Öffnen – Stabilisieren – Starten – Verlängern – Ersetzen – Verbinden</b>.</p><p>Das Ganze läuft als Multienzymkomplex ab. Ein Gleitklammerprotein hält die Polymerase an der DNA, damit sie nicht abfällt.</p>",
        anim: "enzyme",
        denk: {
          op: "Ableiten",
          frage: "Was wäre, wenn … die Ligase durch eine Mutation nicht mehr funktioniert? Welcher Strang ist stärker betroffen, und warum?",
          loesung: "<p>Ohne Ligase bleiben Lücken im Zucker-Phosphat-Rückgrat. Am <b>Folgestrang</b> gibt es viele solcher Lücken, nämlich zwischen allen Okazaki-Fragmenten. Er bleibt in Bruchstücken. Der Leitstrang ist kaum betroffen, weil er durchgehend synthetisiert wird.</p>"
        },
        buch: "S. 346/347, Tabelle A1"
      },
      {
        id: "rep-okazaki", titel: "Okazaki-Fragmente und Folgestrang",
        merksatz: "Weil die Stränge antiparallel sind und die Polymerase nur 5'→3' arbeitet, wird der Leitstrang kontinuierlich, der Folgestrang diskontinuierlich in Okazaki-Fragmenten synthetisiert.",
        begriffe: [
          ["Leitstrang", "Neuer Strang, der in Richtung der wandernden Gabel wächst. Er braucht nur einen Primer und wird kontinuierlich synthetisiert."],
          ["Folgestrang", "Neuer Strang, der entgegen der Gabelrichtung wachsen müsste. Er wird stückweise (diskontinuierlich) synthetisiert."],
          ["Okazaki-Fragmente", "Kurze DNA-Stücke (ca. 100–200 Nukleotide bei Eukaryoten) am Folgestrang, jedes mit eigenem Primer. Später werden die Primer ersetzt und die Fragmente durch Ligase verbunden."],
          ["Schleifenbildung", "Die Matrize des Folgestrangs bildet eine Schleife, damit beide Polymerasen im Komplex in dieselbe Richtung arbeiten können."],
          ["Telomere", "Wiederholungssequenzen an den Chromosomenenden. Weil der letzte Primer nicht ersetzt werden kann, wird die DNA bei jeder Replikation etwas kürzer. Telomere puffern diesen Verlust ab."]
        ],
        erklaerung: "<p>Die Gabel öffnet die DNA in eine Richtung. Am Leitstrang kann die Polymerase einfach hinterherlaufen, weil sie dort in 5'→3'-Richtung baut.</p><p>Am anderen Strang würde 5'→3' bedeuten: <b>weg von der Gabel</b>. Deshalb setzt die Primase immer wieder neue Primer, sobald die Gabel ein Stück weiter ist. Die Polymerase baut jeweils ein kurzes Stück, bis sie auf das vorige Fragment trifft. Danach ersetzt DNA-Polymerase I die Primer, und die Ligase verbindet die Fragmente.</p>",
        anim: "okazaki",
        denk: {
          op: "Erläutern",
          frage: "Erläutere mit den Begriffen antiparallel und 5'→3', warum mindestens einer der beiden neuen Stränge diskontinuierlich synthetisiert werden muss.",
          loesung: "<p>Die beiden Matrizenstränge laufen <b>antiparallel</b>. Die Polymerase kann nur in <b>5'→3'-Richtung</b> synthetisieren. Am einen Strang zeigt diese Richtung zur Gabel hin (kontinuierlich möglich), am anderen von ihr weg. Dort kann immer nur ein Stück gebaut werden, wenn die Gabel neue Matrize freigelegt hat. So entstehen die Okazaki-Fragmente.</p>"
        },
        buch: "S. 346/347"
      }]
    }]
  },
  {
    id: "gen", nr: "2", titel: "Genexpression", farbe: "t3",
    gruppen: [
    {
      titel: "Der genetische Code",
      karten: [
      {
        id: "code", titel: "Eigenschaften des genetischen Codes",
        merksatz: "Drei Basen der mRNA (ein Codon) codieren eine Aminosäure. Der Code ist triplett, kommafrei, nicht überlappend, eindeutig, redundant und nahezu universell.",
        begriffe: [
          ["Gen", "DNA-Abschnitt, dessen Information in ein RNA-Molekül umgeschrieben wird und meist für ein Polypeptid codiert („Ein Gen – ein Polypeptid“, Beadle & Tatum)."],
          ["Codon (Basentriplett)", "Drei aufeinanderfolgende Basen der mRNA, die für eine Aminosäure oder ein Stoppsignal stehen."],
          ["Triplett-Code", "4³ = 64 mögliche Codons reichen für 20 Aminosäuren. Mit zwei Basen gäbe es nur 4² = 16."],
          ["kommafrei", "Die Codons folgen lückenlos aufeinander, ohne Trennzeichen."],
          ["nicht überlappend", "Jede Base gehört zu genau einem Codon."],
          ["eindeutig", "Jedes Codon codiert genau eine Aminosäure."],
          ["redundant (degeneriert)", "Die meisten Aminosäuren haben mehrere Codons, die sich meist in der 3. Base unterscheiden."],
          ["universell", "Fast alle Lebewesen nutzen denselben Code. Deshalb können z. B. Bakterien menschliches Insulin herstellen."],
          ["Start- und Stoppcodons", "AUG startet die Translation und codiert Methionin. UAA, UAG und UGA beenden sie."],
          ["Leseraster", "Die Einteilung der Sequenz in Dreiergruppen ab dem Startcodon. Fehlt eine Base, verschiebt sich das ganze Raster."]
        ],
        erklaerung: "<p>Die Codesonne wird <b>von innen (5') nach außen (3')</b> gelesen: innerer Ring = 1. Base, mittlerer = 2. Base, äußerer = 3. Base. Sie gilt für die <b>mRNA</b>, nicht für die DNA.</p><p>Die Redundanz macht den Code robust: Eine Mutation in der 3. Base ändert oft nichts an der Aminosäure (stille Mutation).</p><p>Wichtig: <b>DNA und genetischer Code sind nicht dasselbe.</b> Die DNA ist der Informationsspeicher, der genetische Code ist die Übersetzungsregel von Codons in Aminosäuren.</p>",
        anim: "codesonne",
        denk: {
          op: "Übersetzen und erläutern",
          frage: "Übersetze die mRNA 5'-AUG GCU UGG AAA UAG-3'. Lösche danach die erste Base nach dem Startcodon (das G von GCU) und übersetze erneut ab AUG. Erläutere die Folge.",
          loesung: "<p>Original: <b>Met – Ala – Trp – Lys – Stopp</b>.</p><p>Ohne das G: AUG CUU GGA AAU AG… → <b>Met – Leu – Gly – Asn – …</b> Ab der Deletion verschiebt sich das Leseraster. Alle folgenden Aminosäuren sind falsch, und das Stoppcodon wird nicht mehr erkannt. Es entsteht ein funktionsloses Protein (Rastermutation), wie beim Satz „VORDERRNAISTDIEDNA“.</p>"
        },
        buch: "S. 358"
      }]
    },
    {
      titel: "Proteinbiosynthese",
      karten: [
      {
        id: "transkription", titel: "Ablauf und Enzyme der Transkription",
        merksatz: "Bei der Transkription liest die RNA-Polymerase den codogenen Strang 3'→5' und baut eine komplementäre mRNA in 5'→3'-Richtung, vom Promotor bis zum Terminator.",
        begriffe: [
          ["Transkription", "Umschreiben der Information eines Gens in eine mRNA. Erster Schritt der Proteinbiosynthese."],
          ["RNA-Polymerase", "Enzym, das die DNA selbst öffnet und komplementäre RNA-Nukleotide verknüpft. Es braucht weder Helicase noch Primer."],
          ["Promotor", "DNA-Sequenz vor dem Gen, an die die RNA-Polymerase bindet. Sie legt Startpunkt und abzulesenden Strang fest. Promotoren sind A-T-reich, bei Eukaryoten z. B. mit TATA-Box."],
          ["Terminator", "DNA-Sequenz am Ende des Gens, an der die Transkription stoppt."],
          ["codogener Strang", "Matrizenstrang, der abgelesen wird (3'→5'). Die mRNA ist zu ihm komplementär."],
          ["nicht-codogener Strang", "Der andere Strang. Seine Sequenz entspricht der mRNA, nur mit T statt U."],
          ["Initiation, Elongation, Termination", "Die drei Phasen: Binden am Promotor, Verlängern der mRNA, Ablösen am Terminator."],
          ["Operator / Repressor", "Bei Prokaryoten: Ein Repressor kann am Operator binden und die Polymerase blockieren. So wird die Transkription an den Bedarf angepasst."]
        ],
        erklaerung: "<ol><li><b>Initiation:</b> Die RNA-Polymerase bindet am Promotor und entwindet die DNA auf 10–20 Basenpaaren.</li><li><b>Elongation:</b> Sie wandert am codogenen Strang entlang (3'→5'), lagert komplementäre RNA-Nukleotide an (A–U, T–A, G–C, C–G) und verknüpft sie 5'→3'. Hinter ihr schließt sich die Doppelhelix wieder.</li><li><b>Termination:</b> Am Terminator löst sich die Polymerase, die mRNA wird freigesetzt.</li></ol><p><b>Warum eine Kopie?</b> Die DNA bleibt geschützt im Kern, von einem Gen können viele mRNAs und damit viele Proteine parallel entstehen, und nur benötigte Gene werden genutzt.</p><table class='vgl'><tr><th></th><th>Transkription</th><th>Replikation</th></tr><tr><td>Enzym</td><td>RNA-Polymerase</td><td>DNA-Polymerase (+ Helicase, Primase …)</td></tr><tr><td>Produkt</td><td>einsträngige mRNA, ein Gen</td><td>doppelsträngige DNA, gesamtes Genom</td></tr><tr><td>Start</td><td>Promotor, kein Primer</td><td>Replikationsursprung + Primer</td></tr><tr><td>Richtung</td><td>5'→3', ein Strang wird gelesen</td><td>5'→3', beide Stränge</td></tr><tr><td>Tempo</td><td>ca. 40 Nukleotide/s</td><td>ca. 1000 Nukleotide/s</td></tr></table>",
        anim: "transkription",
        denk: {
          op: "Ableiten",
          frage: "Leite die mRNA ab, die an diesem codogenen Strang gebildet wird: 3'-TAC ATG CGT TGG CAG TCA CC-5'",
          tipp: "Komplementär und antiparallel schreiben: Die mRNA beginnt am 5'-Ende gegenüber dem 3'-Ende des codogenen Strangs.",
          loesung: "<p><b>5'-AUG UAC GCA ACC GUC AGU GG-3'</b></p><p>Häufiger Fehler: nur T gegen U tauschen. Das gilt nur für den <i>nicht-codogenen</i> Strang. Am codogenen Strang muss man komplementär umschreiben.</p>"
        },
        buch: "S. 352/353"
      },
      {
        id: "trna", titel: "tRNA als Adaptermolekül",
        merksatz: "Die tRNA verbindet die Sprache der Nukleinsäuren mit der der Proteine: Mit dem Anticodon erkennt sie das Codon der mRNA, an ihrem 3'-Ende trägt sie die passende Aminosäure.",
        begriffe: [
          ["tRNA (transfer-RNA)", "Kurze RNA (ca. 80 Nukleotide), die Aminosäuren zum Ribosom bringt. Sie entsteht durch Transkription."],
          ["Kleeblattstruktur / L-Form", "Durch komplementäre Abschnitte bildet die tRNA Doppelstrangbereiche und Schleifen: zweidimensional ein Kleeblatt, räumlich eine L-Form."],
          ["Anticodon", "Drei ungepaarte Basen an einer Schleife der tRNA, komplementär zum Codon der mRNA."],
          ["Aminosäurebindestelle", "Am 3'-Ende der tRNA (Sequenz CCA). Hier wird die passende Aminosäure gebunden."],
          ["Aminoacyl-tRNA-Synthetase", "Enzym, das eine tRNA mit „ihrer“ Aminosäure belädt. Es hat zwei spezifische Bindestellen (Aminosäure und tRNA, Schlüssel-Schloss-Prinzip) und verbraucht ATP (ATP → AMP + 2 P). Es gibt 20 verschiedene, eine pro Aminosäure."],
          ["Wobble-Hypothese", "Die 3. Base des Codons paart nicht streng. Eine tRNA kann so mehrere Codons erkennen, z. B. mit Inosin (I), das mit U, C und A paart."]
        ],
        erklaerung: "<p>Die mRNA kann Aminosäuren nicht direkt „erkennen“. Die tRNA ist deshalb ein <b>Adapter</b>: Das Anticodon paart mit dem Codon, und die richtige Aminosäure hängt am anderen Ende.</p><p>Ob die Aminosäure stimmt, entscheidet allein die <b>Aminoacyl-tRNA-Synthetase</b> beim Beladen. Das Ribosom prüft später nur noch Codon gegen Anticodon.</p><p>Rechnerisch bräuchte man 61 tRNAs (64 Codons minus 3 Stopp). Durch die Wobble-Paarung an der 3. Base genügen <b>rund 45</b>. Das ist ein Kompromiss aus Geschwindigkeit und Sicherheit, denn die ersten beiden Basen paaren weiterhin streng.</p>",
        anim: "trna",
        denk: {
          op: "Erläutern",
          frage: "Erläutere, warum man in Zellen etwa 45 verschiedene tRNA-Sorten findet und nicht 61, aber trotzdem 20 Aminoacyl-tRNA-Synthetasen.",
          loesung: "<p>61 Codons codieren Aminosäuren. Wegen der <b>Wobble-Paarung</b> an der 3. Codonbase kann eine tRNA mehrere Codons derselben Aminosäure lesen (z. B. Anticodon mit Inosin). Daher reichen ca. 45 tRNAs.</p><p>Die Synthetasen erkennen dagegen die <b>Aminosäure</b>. Für jede der 20 Aminosäuren gibt es eine, die alle zugehörigen tRNAs belädt.</p>"
        },
        buch: "S. 354"
      },
      {
        id: "translation", titel: "Ablauf der Translation",
        merksatz: "Bei der Translation übersetzt das Ribosom die mRNA Codon für Codon in eine Aminosäurekette: Initiation am AUG, Elongation über A-, P- und E-Stelle, Termination am Stoppcodon.",
        begriffe: [
          ["Translation", "Übersetzung der Basensequenz der mRNA in die Aminosäuresequenz eines Polypeptids, im Cytoplasma an den Ribosomen."],
          ["Ribosom", "Komplex aus rRNA und Proteinen mit kleiner und großer Untereinheit. Die rRNA katalysiert die Peptidbindung (Ribozym)."],
          ["A-Stelle", "Aminoacyl-Stelle: Hier lagert sich die nächste beladene tRNA an."],
          ["P-Stelle", "Peptidyl-Stelle: Hier sitzt die tRNA mit der wachsenden Kette."],
          ["E-Stelle", "Exit-Stelle: Die entladene tRNA verlässt hier das Ribosom."],
          ["Release-Faktor", "Protein, das am Stoppcodon in die A-Stelle bindet und die Freisetzung des Polypeptids auslöst."],
          ["posttranslationale Modifikation", "Veränderung nach der Translation, z. B. Abspalten des Start-Methionins, Anhängen von Zucker- oder Phosphatgruppen, Faltung in die Raumstruktur."],
          ["Polysom", "Mehrere Ribosomen gleichzeitig auf einer mRNA. So entstehen in kurzer Zeit viele Proteine."]
        ],
        erklaerung: "<ol><li><b>Initiation:</b> Die kleine Untereinheit bindet an die mRNA und sucht das Startcodon AUG. Die Start-tRNA mit Methionin paart dort, dann lagert sich die große Untereinheit an. Die Start-tRNA sitzt in der P-Stelle.</li><li><b>Elongation:</b> Eine beladene tRNA mit passendem Anticodon besetzt die A-Stelle. Die rRNA knüpft eine <b>Peptidbindung</b>: Die Kette wandert von der tRNA in P auf die Aminosäure in A. Das Ribosom rückt ein Codon in 3'-Richtung weiter (GTP-Verbrauch). Die leere tRNA gelangt in die E-Stelle und verlässt das Ribosom.</li><li><b>Termination:</b> Erreicht ein Stoppcodon (UAA, UAG, UGA) die A-Stelle, gibt es keine passende tRNA. Ein Release-Faktor bindet, das Polypeptid wird frei, und das Ribosom zerfällt in seine Untereinheiten.</li></ol><p>Danach faltet sich das Polypeptid und wird oft noch verändert (posttranslationale Modifikation), bevor es funktionsfähig ist.</p>",
        anim: "translation",
        denk: {
          op: "Ableiten",
          frage: "Durch eine Mutation wird im Gen aus dem Codon UGG (Trp) in der Mitte der mRNA das Codon UAG. Leite die Folgen für das Protein ab.",
          loesung: "<p>UAG ist ein <b>Stoppcodon</b>. Wenn es die A-Stelle erreicht, bindet ein Release-Faktor, und die Translation bricht ab. Es entsteht ein <b>verkürztes Polypeptid</b>, das meist nicht funktionsfähig ist (Nonsense-Mutation).</p>"
        },
        buch: "S. 356/357"
      }]
    },
    {
      titel: "Proteinbiosynthese bei Prokaryoten",
      karten: [
      {
        id: "prokaryoten", titel: "Gleichzeitige Transkription und Translation",
        merksatz: "Prokaryoten haben keinen Zellkern. Deshalb beginnt die Translation schon, während die mRNA noch transkribiert wird. Das macht ihre Proteinbiosynthese sehr schnell.",
        begriffe: [
          ["Prokaryoten", "Lebewesen ohne Zellkern und ohne membranumhüllte Organellen, z. B. Bakterien."],
          ["Nucleoid", "Bereich im Cytoplasma, in dem die ringförmige Bakterien-DNA frei liegt."],
          ["gekoppelte Transkription und Translation", "Ribosomen setzen sich an das 5'-Ende der mRNA, während am 3'-Ende noch transkribiert wird."],
          ["polycistronische mRNA / Operon", "Mehrere Strukturgene hinter einem Promotor werden zusammen in eine mRNA umgeschrieben, z. B. die Gene für den Laktoseabbau."],
          ["70S-Ribosom", "Ribosom der Prokaryoten (Untereinheiten 30S und 50S). Eukaryoten haben 80S-Ribosomen (40S und 60S)."],
          ["fMet", "Formyl-Methionin, die erste Aminosäure bei Prokaryoten."]
        ],
        erklaerung: "<p>Weil keine Kernhülle Transkription und Translation trennt, laufen beide <b>im selben Raum und gleichzeitig</b> ab. Mehrere Ribosomen können hintereinander auf derselben mRNA arbeiten.</p><p>Die mRNA wird <b>nicht prozessiert</b> (keine Kappe, kein Poly-A-Schwanz, keine Introns) und nach wenigen Minuten abgebaut.</p><p><b>Fazit:</b> Die PBS der Prokaryoten ist auf Schnelligkeit ausgelegt. Bakterien teilen sich teils alle 20–30 Minuten und müssen schnell auf neue Bedingungen reagieren.</p>",
        anim: "prokaryot",
        denk: {
          op: "Begründen",
          frage: "Begründe, warum eine kurzlebige, ungeschützte mRNA für ein Bakterium eher ein Vorteil als ein Nachteil ist.",
          loesung: "<p>Bakterien leben in schnell wechselnden Umgebungen. Wird eine mRNA rasch abgebaut, hört die Proteinproduktion auf, sobald das Gen nicht mehr transkribiert wird. So kann das Bakterium seine Proteine <b>schnell an den aktuellen Bedarf anpassen</b> und spart Energie und Bausteine.</p>"
        },
        buch: "S. 360/361, Info-Tabelle Pro/Eu"
      }]
    },
    {
      titel: "Proteinbiosynthese bei Eukaryoten",
      karten: [
      {
        id: "capping", titel: "Capping und Polyadenylierung",
        merksatz: "Bei Eukaryoten entsteht zuerst eine prä-mRNA. Sie bekommt am 5'-Ende eine Kappe und am 3'-Ende einen Poly-A-Schwanz. Beide schützen vor Abbau und sind Voraussetzung für den Export und die Translation.",
        begriffe: [
          ["prä-mRNA", "Unreifes Primärtranskript im Zellkern, das noch Introns enthält und noch nicht modifiziert ist."],
          ["Prozessierung (Reifung)", "Umbau der prä-mRNA zur reifen mRNA im Zellkern: Capping, Polyadenylierung, Spleißen."],
          ["5'-Cap (Kappe)", "Ein chemisch verändertes Guanin-Nukleotid (methyliert), das schon während der Transkription an das 5'-Ende angehängt wird. Die kleine Ribosomen-Untereinheit erkennt die mRNA daran."],
          ["Poly-A-Schwanz", "50–200 Adenin-Nukleotide am 3'-Ende. Ein Enzym erkennt das Signal AAUAAA, schneidet dahinter und hängt die A an."],
          ["Exonukleasen", "Enzyme, die RNA vom Ende her abbauen. Kappe und Poly-A-Schwanz schützen davor."],
          ["Kernexport", "Nur fertig prozessierte mRNA darf durch die Kernporen ins Cytoplasma. Unvollständige mRNA bleibt im Kern und wird abgebaut."]
        ],
        erklaerung: "<p>Kappe und Poly-A-Schwanz haben drei Aufgaben:</p><ul><li><b>Schutz:</b> Sie verhindern den Abbau durch Exonukleasen. Die mRNA lebt deshalb Stunden bis Tage statt Minuten.</li><li><b>Signal:</b> Nur so markierte mRNA wird aus dem Kern exportiert.</li><li><b>Start:</b> Über die Kappe findet die kleine Ribosomen-Untereinheit die mRNA und sucht dann das erste AUG.</li></ul><p>Danach ist die mRNA aber noch nicht fertig: Sie bleibt im Kern, denn als Nächstes werden die Introns herausgespleißt. Weiter geht es beim Punkt <a href='#karte-spleissen'>Spleißen</a>.</p>",
        anim: "capping",
        denk: {
          op: "Hypothese aufstellen",
          frage: "Stelle eine Hypothese auf, was mit einer eukaryotischen mRNA passiert, die keine Kappe erhalten hat.",
          loesung: "<p>Ohne Kappe ist das 5'-Ende ungeschützt. Die mRNA wird wahrscheinlich <b>nicht aus dem Kern exportiert</b> oder im Cytoplasma von Exonukleasen <b>schnell abgebaut</b>. Außerdem kann die kleine Ribosomen-Untereinheit sie schlecht erkennen. Es entsteht also kaum oder gar kein Protein.</p>"
        },
        buch: "S. 360/361"
      },
      {
        id: "spleissen", titel: "Spleißen (Introns und Exons)",
        merksatz: "Ein eukaryotisches Gen besteht aus Exons (codierend) und Introns (nicht codierend). Beim Spleißen schneidet das Spleißosom die Introns aus der prä-mRNA heraus und verknüpft die Exons zur reifen mRNA.",
        begriffe: [
          ["Exon", "Abschnitt eines Gens, der in der reifen mRNA erhalten bleibt (exprimierte Sequenz)."],
          ["Intron", "Nicht codierender Abschnitt zwischen Exons (intervenierende Sequenz, 50–3000 Nukleotide), wird beim Spleißen entfernt."],
          ["Mosaikgen", "Eukaryotisches Gen, in dem Exons und Introns abwechseln. Prokaryotische Gene sind dagegen durchgehend codierend."],
          ["Spleißen", "Entfernen der Introns und Verknüpfen der Exons zur reifen mRNA, im Zellkern (engl. splice = verbinden)."],
          ["Spleißosom", "RNA-Protein-Komplex, der die Spleißstellen an den Intron-Grenzen erkennt und die Introns herausschneidet."],
          ["reife mRNA", "Fertig prozessierte mRNA: Kappe, nur Exons, Poly-A-Schwanz. Erst sie wird durch die Kernporen ins Cytoplasma exportiert."]
        ],
        erklaerung: "<p>Nach Capping und Polyadenylierung enthält die prä-mRNA noch alle <b>Introns</b>. Das <b>Spleißosom</b> erkennt die Grenzen zwischen Exon und Intron, schneidet die Introns heraus und verknüpft die <b>Exons</b> in der richtigen Reihenfolge. Erst diese reife mRNA verlässt den Zellkern.</p><p>Ein eukaryotisches Gen ist deshalb oft viel länger als seine reife mRNA: Im Durchschnitt hat ein Gen etwa 27 000 Basenpaare, die reife mRNA nur ca. 1200 Nukleotide.</p><p>Introns sind nicht nutzlos. Sie ermöglichen <b>alternatives Spleißen</b> (nächster Punkt), sind an der <b>Genregulation</b> beteiligt und senken das Risiko, dass beim Crossing-over Gene zerstört werden. Mutationen an den Spleißstellen können über fehlerhaftes Spleißen Krankheiten auslösen.</p><table class='vgl'><tr><th></th><th>Prokaryoten</th><th>Eukaryoten</th></tr><tr><td>DNA</td><td>frei im Cytoplasma (Nucleoid)</td><td>im Zellkern, mit Histonen</td></tr><tr><td>Transkription / Translation</td><td>gleichzeitig, gleicher Raum</td><td>getrennt: Kern / Cytoplasma</td></tr><tr><td>Gene</td><td>ohne Introns, oft mehrere pro Promotor</td><td>Exons + Introns, ein Gen pro Promotor</td></tr><tr><td>Prozessierung</td><td>keine</td><td>Kappe, Poly-A, Spleißen</td></tr><tr><td>mRNA-Lebensdauer</td><td>Minuten</td><td>Stunden bis Tage</td></tr><tr><td>Ribosomen</td><td>70S</td><td>80S</td></tr><tr><td>Erste Aminosäure</td><td>fMet</td><td>Met</td></tr><tr><td>Ein Gen – mehrere Proteine</td><td>nein</td><td>ja (alternatives Spleißen)</td></tr></table>",
        anim: "spleissen",
        denk: {
          op: "Erklären",
          frage: "Ein menschliches Gen wird in ein Bakterium eingebaut. Die Bakterien bilden zwar Protein, aber es funktioniert nicht. Erkläre den Befund.",
          loesung: "<p>Das menschliche Gen enthält <b>Introns</b>. Bakterien haben kein Spleißosom und können die Introns nicht entfernen. Die Introns werden mit übersetzt, die Aminosäuresequenz ist falsch (oft mit vorzeitigem Stoppcodon). Deshalb verwendet die Gentechnik für Bakterien eine intronfreie Version des Gens (cDNA).</p>"
        },
        buch: "S. 360–363"
      },
      {
        id: "alternativ", titel: "Alternatives Spleißen",
        merksatz: "Beim alternativen Spleißen werden die Exons einer prä-mRNA unterschiedlich kombiniert. So entstehen aus einem Gen verschiedene reife mRNAs und damit verschiedene Proteine.",
        begriffe: [
          ["alternatives Spleißen", "Unterschiedliche Kombination der Exons einer prä-mRNA; einzelne Exons können mit herausgeschnitten werden. Betrifft beim Menschen ca. 95 % der Gene."],
          ["Proteinvarianten (Isoformen)", "Verschiedene Proteine, die durch alternatives Spleißen aus demselben Gen entstehen."],
          ["Ein-Gen-ein-Polypeptid", "Alte Hypothese: Jedes Gen codiert genau ein Polypeptid. Durch alternatives Spleißen gilt sie bei Eukaryoten so nicht mehr."]
        ],
        erklaerung: "<p>Je nach Zelltyp oder Situation entscheidet die Zelle, welche Exons in die reife mRNA kommen. Ein Exon kann also wie ein Intron mit herausgeschnitten werden. Die Reihenfolge der Exons bleibt dabei immer gleich.</p><p>So entstehen aus einem Gen mehrere Proteinvarianten. Mit nur ca. 20 000 Genen kann der Mensch so geschätzt mehrere 100 000 verschiedene Proteine herstellen. Das spart Platz im Genom und macht die Zelle flexibel.</p>",
        anim: "altspleissen",
        denk: {
          op: "Erklären",
          frage: "Ein Gen besteht aus den Exons 1, 2, 3 und 4. Wie viele verschiedene reife mRNAs sind möglich, wenn Exon 1 und Exon 4 immer enthalten sein müssen? Erkläre, was das für die Zahl der Proteine bedeutet.",
          loesung: "<p>Exon 2 und Exon 3 können jeweils drin sein oder fehlen: 1-2-3-4, 1-2-4, 1-3-4, 1-4. Das sind <b>4 verschiedene reife mRNAs</b>.</p><p>Aus einem einzigen Gen können also bis zu vier verschiedene Polypeptide entstehen. So erklärt sich, warum der Mensch viel mehr Proteine als Gene hat.</p>"
        },
        buch: "S. 360/361"
      }]
    }]
  }],

  // Mini-Check: 10 kurze Fragen, je [Frage, [Antworten], Index richtig, Karten-ID, Erklärung]
  check: [
    ["Welche Basen sind durch drei Wasserstoffbrücken verbunden?", ["A und T", "G und C", "A und U", "G und T"], 1, "dna-aufbau", "G–C bildet drei, A–T nur zwei Wasserstoffbrücken."],
    ["Was ist ein Nukleosom?", ["Ein Abschnitt der mRNA", "DNA um ein Histon-Oktamer gewickelt", "Ein Teil des Ribosoms", "Ein Enzym der Replikation"], 1, "dna-verpackung", "Ein Nukleosom ist die kleinste Verpackungseinheit: DNA um acht Histone."],
    ["Was zeigte Meselson-Stahl nach der 1. Teilung?", ["eine schwere und eine leichte Bande", "nur eine mittlere Bande", "nur eine leichte Bande", "drei Banden"], 1, "rep-meselson", "Eine mittlere Bande widerlegt das konservative Modell."],
    ["Welches Enzym setzt die RNA-Primer?", ["Helicase", "Ligase", "Primase", "Topoisomerase"], 2, "rep-enzyme", "Die Primase ist eine RNA-Polymerase und setzt die Startstücke."],
    ["Warum gibt es Okazaki-Fragmente?", ["Weil die DNA zu lang ist", "Weil die Polymerase nur 5'→3' synthetisiert und die Stränge antiparallel sind", "Weil die Helicase zu langsam ist", "Weil Introns entfernt werden"], 1, "rep-okazaki", "Am Folgestrang zeigt 5'→3' von der Gabel weg, also wird stückweise gebaut."],
    ["Was bedeutet „redundant“ beim genetischen Code?", ["Ein Codon steht für mehrere Aminosäuren", "Mehrere Codons stehen für dieselbe Aminosäure", "Codons überlappen", "Alle Lebewesen nutzen ihn"], 1, "code", "Die meisten Aminosäuren haben mehrere Codons."],
    ["In welche Richtung liest die RNA-Polymerase den codogenen Strang?", ["5'→3'", "3'→5'", "in beide Richtungen", "vom Terminator zum Promotor"], 1, "transkription", "Sie liest 3'→5' und baut die mRNA 5'→3'."],
    ["Wer sorgt dafür, dass eine tRNA die richtige Aminosäure trägt?", ["das Ribosom", "die Aminoacyl-tRNA-Synthetase", "die RNA-Polymerase", "der Release-Faktor"], 1, "trna", "Die Synthetase belädt jede tRNA mit „ihrer“ Aminosäure."],
    ["An welcher Stelle des Ribosoms lagert sich eine neue beladene tRNA an?", ["E-Stelle", "P-Stelle", "A-Stelle", "am Promotor"], 2, "translation", "Neue tRNAs kommen an die A-Stelle."],
    ["Was passiert beim Spleißen?", ["Exons werden entfernt", "Introns werden entfernt und Exons verknüpft", "Die Kappe wird angehängt", "Die DNA wird verdoppelt"], 1, "spleissen", "Das Spleißosom schneidet die Introns heraus."]
  ]
};
