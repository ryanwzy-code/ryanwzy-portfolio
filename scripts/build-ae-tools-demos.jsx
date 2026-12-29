(function () {
  var logLines = [];
  function log(msg) {
    logLines.push(String(msg));
  }

  function setPropIfFound(effect, names, val) {
    for (var i = 0; i < names.length; i++) {
      try {
        var p = effect.property(names[i]);
        if (p) {
          p.setValue(val);
          return p;
        }
      } catch (e) {}
    }
    return null;
  }

  function addKeysIfFound(effect, names, times, vals) {
    for (var i = 0; i < names.length; i++) {
      try {
        var p = effect.property(names[i]);
        if (p) {
          for (var k = 0; k < times.length; k++) {
            p.setValueAtTime(times[k], vals[k]);
          }
          return p;
        }
      } catch (e) {}
    }
    return null;
  }

  function addRoundedRect(shapeLayer, w, h, roundness, fillColor, strokeColor, strokeWidth) {
    var contents = shapeLayer.property("ADBE Root Vectors Group");
    var grp = contents.addProperty("ADBE Vector Group");
    var vectors = grp.property("ADBE Vectors Group");
    var rect = vectors.addProperty("ADBE Vector Shape - Rect");
    rect.property("ADBE Vector Rect Size").setValue([w, h]);
    rect.property("ADBE Vector Rect Roundness").setValue(roundness);
    if (fillColor) {
      var fill = vectors.addProperty("ADBE Vector Graphic - Fill");
      fill.property("ADBE Vector Fill Color").setValue(fillColor);
    }
    if (strokeColor && strokeWidth > 0) {
      var stroke = vectors.addProperty("ADBE Vector Graphic - Stroke");
      stroke.property("ADBE Vector Stroke Color").setValue(strokeColor);
      stroke.property("ADBE Vector Stroke Width").setValue(strokeWidth);
    }
    return grp;
  }

  function addText(comp, str, pos, size, color) {
    var t = comp.layers.addText(str);
    var td = t.property("Source Text").value;
    td.fontSize = size;
    td.fillColor = color;
    td.justification = ParagraphJustification.CENTER_JUSTIFY;
    t.property("Source Text").setValue(td);
    t.property("Position").setValue(pos);
    return t;
  }

  app.beginSuppressDialogs();
  try {
    var proj = app.newProject();
    var W = 1920, H = 1080, FPS = 30, DUR = 5.0;

    // -----------------------------------------------------------------------
    // 1. GLASSFX DEMO (Real GlassFX.plugin on Adjustment Shape Layer)
    // -----------------------------------------------------------------------
    var cGlass = proj.items.addComp("demo_glassfx", W, H, 1.0, DUR, FPS);
    cGlass.layers.addSolid([0.04, 0.05, 0.08], "BG", W, H, 1.0, DUR);

    // Vibrant kinetic backdrop shapes + bold typography to refract
    var orb1 = cGlass.layers.addShape();
    addRoundedRect(orb1, 520, 520, 260, [0.76, 0.96, 0.24], null, 0);
    orb1.property("Position").setValue([560, 540]);

    var orb2 = cGlass.layers.addShape();
    addRoundedRect(orb2, 460, 460, 230, [0.22, 0.56, 1.0], null, 0);
    orb2.property("Position").setValue([1360, 540]);

    addText(cGlass, "GLASSFX", [960, 460], 220, [0.96, 0.97, 1.0]);
    addText(cGlass, "OPTICAL REFRACTION", [960, 680], 110, [0.76, 0.96, 0.24]);

    var lens = cGlass.layers.addShape();
    lens.name = "GlassFX Lens";
    addRoundedRect(lens, 720, 420, 140, [1, 1, 1], null, 0);
    lens.adjustmentLayer = true;
    var lp = lens.property("Position");
    lp.setValueAtTime(0.0, [680, 540]);
    lp.setValueAtTime(2.5, [1240, 540]);
    lp.setValueAtTime(5.0, [680, 540]);

    try {
      var fxGlass = lens.Effects.addProperty("GlassFX");
      if (fxGlass) {
        log("GlassFX added OK, props: " + fxGlass.numProperties);
        setPropIfFound(fxGlass, ["Magnify"], 45);
        setPropIfFound(fxGlass, ["Depth"], 75);
        setPropIfFound(fxGlass, ["Splay"], 55);
        setPropIfFound(fxGlass, ["Frost"], 6);
        setPropIfFound(fxGlass, ["Dispersion"], 45);
        setPropIfFound(fxGlass, ["Light Intensity"], 110);
        addKeysIfFound(fxGlass, ["Light Angle"], [0.0, 2.5, 5.0], [-45, 135, 315]);
      }
    } catch (e) {
      log("GlassFX err: " + e.toString());
    }

    // -----------------------------------------------------------------------
    // 2. GRIDWARP DEMO (Real GridWarp.plugin with Elastic Wave + Grid Overlay)
    // -----------------------------------------------------------------------
    var cGridSrc = proj.items.addComp("src_gridwarp", W, H, 1.0, DUR, FPS);
    cGridSrc.layers.addSolid([0.05, 0.06, 0.09], "BG", W, H, 1.0, DUR);
    addText(cGridSrc, "GRIDWARP", [960, 430], 210, [0.95, 0.96, 0.98]);
    addText(cGridSrc, "ELASTIC DEFORMATION", [960, 620], 92, [0.76, 0.96, 0.24]);
    addText(cGridSrc, "01 · 02 · 03 · 04 · 05 · 06", [960, 790], 64, [0.55, 0.62, 0.72]);

    var cGrid = proj.items.addComp("demo_gridwarp", W, H, 1.0, DUR, FPS);
    var gridLayer = cGrid.layers.add(cGridSrc);
    try {
      var fxGrid = gridLayer.Effects.addProperty("GridWarp");
      if (fxGrid) {
        log("GridWarp added OK, props: " + fxGrid.numProperties);
        setPropIfFound(fxGrid, ["Num Columns"], 8);
        setPropIfFound(fxGrid, ["Num Rows"], 6);
        addKeysIfFound(fxGrid, ["Amplitude"], [0.0, 1.5, 3.5, 5.0], [18, 52, 28, 18]);
        setPropIfFound(fxGrid, ["Frequency"], 1.6);
        setPropIfFound(fxGrid, ["Speed"], 1.2);
        setPropIfFound(fxGrid, ["Enable Visualization"], 1);
        setPropIfFound(fxGrid, ["Stroke Width"], 2.5);
        setPropIfFound(fxGrid, ["Opacity"], 75);
      }
    } catch (e) {
      log("GridWarp err: " + e.toString());
    }

    // -----------------------------------------------------------------------
    // 3. COSMIC DEMO (Real Cosmic.plugin Oklab Depth Field + Glow)
    // -----------------------------------------------------------------------
    var cCosmic = proj.items.addComp("demo_cosmic", W, H, 1.0, DUR, FPS);
    cCosmic.layers.addSolid([0.03, 0.03, 0.05], "BG", W, H, 1.0, DUR);

    var cosmicShape = cCosmic.layers.addShape();
    cosmicShape.name = "Cosmic Orb";
    addRoundedRect(cosmicShape, 680, 680, 340, [1, 1, 1], null, 0);
    cosmicShape.property("Position").setValue([960, 540]);
    var csScale = cosmicShape.property("Scale");
    csScale.setValueAtTime(0.0, [94, 94]);
    csScale.setValueAtTime(2.5, [106, 106]);
    csScale.setValueAtTime(5.0, [94, 94]);

    try {
      var fxCosmic = cosmicShape.Effects.addProperty("Cosmic");
      if (fxCosmic) {
        log("Cosmic added OK, props: " + fxCosmic.numProperties);
        setPropIfFound(fxCosmic, ["Palette"], 5); // Aurora
        setPropIfFound(fxCosmic, ["Bulge"], 130);
        setPropIfFound(fxCosmic, ["Turbulence"], 32);
        addKeysIfFound(fxCosmic, ["Gradient Phase"], [0.0, 5.0], [0, 360]);
        addKeysIfFound(fxCosmic, ["Offset"], [0.0, 2.5, 5.0], [-40, 60, -40]);
      }
    } catch (e) {
      log("Cosmic err: " + e.toString());
    }

    // -----------------------------------------------------------------------
    // 4. CHAMFERGRID DEMO (4x3 Modular Procedural Chamfer Grid Wave)
    // -----------------------------------------------------------------------
    var cCGrid = proj.items.addComp("demo_chamfergrid", W, H, 1.0, DUR, FPS);
    cCGrid.layers.addSolid([0.04, 0.045, 0.06], "BG", W, H, 1.0, DUR);
    var cols = 4, rows = 3;
    var cellW = 340, cellH = 220, gap = 28;
    var startX = (W - (cols * cellW + (cols - 1) * gap)) / 2 + cellW / 2;
    var startY = (H - (rows * cellH + (rows - 1) * gap)) / 2 + cellH / 2;

    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var cell = cCGrid.layers.addShape();
        var isAccent = (r + c) % 3 === 0;
        addRoundedRect(
          cell,
          cellW,
          cellH,
          44,
          isAccent ? [0.11, 0.14, 0.10] : [0.09, 0.10, 0.13],
          isAccent ? [0.76, 0.96, 0.24] : [0.28, 0.32, 0.40],
          3
        );
        cell.property("Position").setValue([startX + c * (cellW + gap), startY + r * (cellH + gap)]);
        var delay = (r + c) * 0.22;
        var sc = cell.property("Scale");
        sc.expression =
          "var w = Math.sin(time * 2.5 - " + delay.toFixed(2) + ");" +
          "var s = 92 + w * 8;" +
          "[s, s];";
        var rt = cell.property("Rotation");
        rt.expression = "Math.sin(time * 2.5 - " + delay.toFixed(2) + ") * 3.5;";
      }
    }

    // -----------------------------------------------------------------------
    // 5. CHAMFERRIG DEMO (Live Parametric Chamfer & Round Corners Rig)
    // -----------------------------------------------------------------------
    var cCRig = proj.items.addComp("demo_chamferrig", W, H, 1.0, DUR, FPS);
    cCRig.layers.addSolid([0.04, 0.045, 0.06], "BG", W, H, 1.0, DUR);

    var rigShape = cCRig.layers.addShape();
    rigShape.name = "ChamferRig Hero";
    var rigContents = rigShape.property("ADBE Root Vectors Group");
    var rigGrp = rigContents.addProperty("ADBE Vector Group");
    var rigVec = rigGrp.property("ADBE Vectors Group");
    var rigPath = rigVec.addProperty("ADBE Vector Shape - Group");
    rigPath.property("ADBE Vector Shape").expression =
      "var t = Math.sin(time * Math.PI * 0.4);" +
      "var hw = 380 + t * 90;" +
      "var hh = 220 - t * 30;" +
      "var ch = 24 + (t * 0.5 + 0.5) * 110;" +
      "var pts = [" +
      "  [-hw + ch, -hh], [hw - ch, -hh]," +
      "  [hw, -hh + ch], [hw, hh - ch]," +
      "  [hw - ch, hh], [-hw + ch, hh]," +
      "  [-hw, hh - ch], [-hw, -hh + ch]" +
      "];" +
      "createPath(pts, [], [], true);";

    var rigRound = rigVec.addProperty("ADBE Vector Filter - RC");
    rigRound.property("ADBE Vector RoundCorner Radius").expression =
      "12 + (Math.sin(time * Math.PI * 0.4) * 0.5 + 0.5) * 34;";

    var rigFill = rigVec.addProperty("ADBE Vector Graphic - Fill");
    rigFill.property("ADBE Vector Fill Color").setValue([0.09, 0.11, 0.14]);
    var rigStroke = rigVec.addProperty("ADBE Vector Graphic - Stroke");
    rigStroke.property("ADBE Vector Stroke Color").setValue([0.76, 0.96, 0.24]);
    rigStroke.property("ADBE Vector Stroke Width").setValue(5);
    rigShape.property("Position").setValue([960, 540]);

    addText(cCRig, "CHAMFERRIG", [960, 558], 78, [0.95, 0.96, 0.98]);

    // Save project for aerender
    var outFile = new File("/tmp/ae_tools_demos.aep");
    proj.save(outFile);
    log("Saved /tmp/ae_tools_demos.aep OK");
  } catch (err) {
    log("FATAL: " + err.toString());
  }
  app.endSuppressDialogs(false);

  var logFile = new File("/tmp/ae_tools_build.log");
  logFile.open("w");
  logFile.write(logLines.join("\n"));
  logFile.close();
})();
