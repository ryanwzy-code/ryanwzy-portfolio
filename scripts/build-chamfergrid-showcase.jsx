(function () {
  function addChamferCard(comp, w, h, chamfer, roundness, fillColor, strokeColor, strokeW) {
    var layer = comp.layers.addShape();
    var contents = layer.property("ADBE Root Vectors Group");
    var grp = contents.addProperty("ADBE Vector Group");
    var vec = grp.property("ADBE Vectors Group");
    var p = vec.addProperty("ADBE Vector Shape - Group");
    var hw = w / 2, hh = h / 2, ch = Math.min(chamfer, hw * 0.45, hh * 0.45);
    var myShape = new Shape();
    myShape.vertices = [
      [-hw + ch, -hh], [hw - ch, -hh],
      [hw, -hh + ch], [hw, hh - ch],
      [hw - ch, hh], [-hw + ch, hh],
      [-hw, hh - ch], [-hw, -hh + ch]
    ];
    myShape.closed = true;
    p.property("ADBE Vector Shape").setValue(myShape);
    if (roundness > 0) {
      var rc = vec.addProperty("ADBE Vector Filter - RC");
      rc.property("ADBE Vector RoundCorner Radius").setValue(roundness);
    }
    var fill = vec.addProperty("ADBE Vector Graphic - Fill");
    fill.property("ADBE Vector Fill Color").setValue(fillColor);
    var stroke = vec.addProperty("ADBE Vector Graphic - Stroke");
    stroke.property("ADBE Vector Stroke Color").setValue(strokeColor);
    stroke.property("ADBE Vector Stroke Width").setValue(strokeW);
    return layer;
  }

  function addLabel(comp, txt, startT, endT) {
    var t = comp.layers.addText(txt);
    var td = t.property("Source Text").value;
    td.fontSize = 36;
    td.fillColor = [0.76, 0.96, 0.24];
    td.justification = ParagraphJustification.CENTER_JUSTIFY;
    t.property("Source Text").setValue(td);
    t.property("Position").setValue([960, 118]);
    t.inPoint = startT;
    t.outPoint = endT;
    return t;
  }

  app.beginSuppressDialogs();
  try {
    var proj = app.newProject();
    var W = 1920, H = 1080, FPS = 30, DUR = 6.0;
    var comp = proj.items.addComp("demo_chamfergrid", W, H, 1.0, DUR, FPS);
    comp.layers.addSolid([0.04, 0.045, 0.06], "BG", W, H, 1.0, DUR);

    var darkFill = [0.09, 0.105, 0.135];
    var accentFill = [0.12, 0.16, 0.11];
    var mutedStroke = [0.28, 0.33, 0.42];
    var limeStroke = [0.76, 0.96, 0.24];

    // 1. GRID (0.0 - 1.0s): 4x3 staggered chamfer grid
    addLabel(comp, "01 · GRID", 0.0, 1.0);
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 4; c++) {
        var accent = (r + c) % 3 === 0;
        var card = addChamferCard(comp, 310, 190, 28, 12, accent ? accentFill : darkFill, accent ? limeStroke : mutedStroke, 3);
        card.inPoint = 0.0; card.outPoint = 1.0;
        card.property("Position").setValue([450 + c * 340, 340 + r * 220]);
        var d = (r + c) * 0.14;
        card.property("Scale").expression = "var s = 92 + Math.sin(time * 7 - " + d.toFixed(2) + ") * 8; [s, s];";
      }
    }

    // 2. CAROUSEL (1.0 - 2.0s): 7-card perspective arc
    addLabel(comp, "02 · CAROUSEL", 1.0, 2.0);
    for (var i = -3; i <= 3; i++) {
      var isHero = i === 0;
      var card2 = addChamferCard(comp, 280, 360, 32, 14, isHero ? accentFill : darkFill, isHero ? limeStroke : mutedStroke, isHero ? 4 : 2.5);
      card2.inPoint = 1.0; card2.outPoint = 2.0;
      card2.property("Position").expression =
        "var a = (" + i + " + Math.sin((time - 1.0) * Math.PI * 2) * 0.45) * 0.42;" +
        "[960 + Math.sin(a) * 680, 580 + (1 - Math.cos(a)) * 120];";
      card2.property("Scale").expression =
        "var a = (" + i + " + Math.sin((time - 1.0) * Math.PI * 2) * 0.45) * 0.42;" +
        "var s = 62 + Math.max(0, Math.cos(a)) * 42; [s, s];";
      card2.property("Rotation").expression =
        "var a = (" + i + " + Math.sin((time - 1.0) * Math.PI * 2) * 0.45) * 0.42; a * 18;";
    }

    // 3. ORBIT (2.0 - 3.0s): 8-card elliptical ring
    addLabel(comp, "03 · ORBIT", 2.0, 3.0);
    for (var o = 0; o < 8; o++) {
      var accO = o % 2 === 0;
      var card3 = addChamferCard(comp, 210, 150, 24, 10, accO ? accentFill : darkFill, accO ? limeStroke : mutedStroke, 3);
      card3.inPoint = 2.0; card3.outPoint = 3.0;
      var baseA = (o / 8) * Math.PI * 2;
      card3.property("Position").expression =
        "var a = " + baseA.toFixed(3) + " + (time - 2.0) * 1.4;" +
        "[960 + Math.cos(a) * 560, 585 + Math.sin(a) * 230];";
      card3.property("Scale").expression =
        "var a = " + baseA.toFixed(3) + " + (time - 2.0) * 1.4;" +
        "var s = 72 + (Math.sin(a) * 0.5 + 0.5) * 38; [s, s];";
    }

    // 4. MARQUEE (3.0 - 4.0s): 3-row opposing ticker ribbon
    addLabel(comp, "04 · MARQUEE", 3.0, 4.0);
    for (var mr = 0; mr < 3; mr++) {
      var dir = mr % 2 === 0 ? 1 : -1;
      for (var mc = 0; mc < 5; mc++) {
        var accM = (mr + mc) % 2 === 0;
        var card4 = addChamferCard(comp, 340, 155, 26, 12, accM ? accentFill : darkFill, accM ? limeStroke : mutedStroke, 3);
        card4.inPoint = 3.0; card4.outPoint = 4.0;
        var bx = 220 + mc * 380;
        card4.property("Position").expression =
          "var x = (" + bx + " + (time - 3.0) * " + (dir * 260) + "); [x, " + (365 + mr * 205) + "];";
        card4.property("Rotation").setValue(-3.5);
      }
    }

    // 5. DECK (4.0 - 5.0s): Hero deck showcase
    addLabel(comp, "05 · DECK", 4.0, 5.0);
    var deckOffsets = [-2, -1, 1, 2, 0];
    for (var di = 0; di < deckOffsets.length; di++) {
      var k = deckOffsets[di];
      var isCenter = k === 0;
      var card5 = addChamferCard(comp, 460, 320, 36, 16, isCenter ? accentFill : darkFill, isCenter ? limeStroke : mutedStroke, isCenter ? 4 : 2.5);
      card5.inPoint = 4.0; card5.outPoint = 5.0;
      card5.property("Position").expression =
        "var shift = Math.sin((time - 4.0) * Math.PI * 2) * 85;" +
        "[960 + " + (k * 260) + " + shift, 575 + " + (Math.abs(k) * 24) + "];";
      var sc5 = isCenter ? 102 : (Math.abs(k) === 1 ? 82 : 64);
      card5.property("Scale").setValue([sc5, sc5]);
    }

    // 6. BENTO (5.0 - 6.0s): Asymmetric recursive magazine Bento
    addLabel(comp, "06 · BENTO", 5.0, 6.0);
    var bentoSpecs = [
      { x: 560, y: 465, w: 620, h: 370, acc: true },
      { x: 1120, y: 375, w: 450, h: 190, acc: false },
      { x: 1500, y: 375, w: 260, h: 190, acc: true },
      { x: 1255, y: 585, w: 720, h: 180, acc: false },
      { x: 430, y: 785, w: 360, h: 220, acc: false },
      { x: 845, y: 785, w: 420, h: 220, acc: true },
      { x: 1345, y: 785, w: 530, h: 220, acc: false }
    ];
    for (var bi = 0; bi < bentoSpecs.length; bi++) {
      var b = bentoSpecs[bi];
      var card6 = addChamferCard(comp, b.w, b.h, 30, 14, b.acc ? accentFill : darkFill, b.acc ? limeStroke : mutedStroke, b.acc ? 3.5 : 2.5);
      card6.inPoint = 5.0; card6.outPoint = 6.0;
      card6.property("Position").setValue([b.x, b.y]);
      card6.property("Scale").expression =
        "var p = Math.sin((time - 5.0) * Math.PI * 2 + " + (bi * 0.5).toFixed(2) + ");" +
        "var s = 97 + p * 3.5; [s, s];";
    }

    var outFile = new File("/tmp/chamfergrid_showcase.aep");
    proj.save(outFile);
  } catch (err) {}
  app.endSuppressDialogs(false);
})();
