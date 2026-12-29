(function () {
  function addSliderKeys(layer, name, times, vals) {
    var fx = layer.Effects.addProperty("ADBE Slider Control");
    fx.name = name;
    var p = fx.property("ADBE Slider Control-0001");
    for (var i = 0; i < times.length; i++) {
      p.setValueAtTime(times[i], vals[i]);
    }
  }

  function addParametricChamferLayer(comp, name, fillColor, strokeColor, strokeW, pathExpr, roundExpr) {
    var layer = comp.layers.addShape();
    layer.name = name;
    var contents = layer.property("ADBE Root Vectors Group");
    var grp = contents.addProperty("ADBE Vector Group");
    var vec = grp.property("ADBE Vectors Group");
    var p = vec.addProperty("ADBE Vector Shape - Group");
    p.property("ADBE Vector Shape").expression = pathExpr;
    var rc = vec.addProperty("ADBE Vector Filter - RC");
    rc.property("ADBE Vector RoundCorner Radius").expression = roundExpr;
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
    td.fontSize = 34;
    td.fillColor = [0.76, 0.96, 0.24];
    td.justification = ParagraphJustification.CENTER_JUSTIFY;
    t.property("Source Text").setValue(td);
    t.property("Position").setValue([960, 82]);
    t.inPoint = startT;
    t.outPoint = endT;
    return t;
  }

  app.beginSuppressDialogs();
  try {
    var proj = app.newProject();
    var W = 1920, H = 1080, FPS = 30, DUR = 7.5;
    var comp = proj.items.addComp("demo_chamfergrid", W, H, 1.0, DUR, FPS);
    comp.layers.addSolid([0.04, 0.045, 0.06], "BG", W, H, 1.0, DUR);

    var darkFill = [0.085, 0.10, 0.13];
    var accentFill = [0.11, 0.155, 0.105];
    var mutedStroke = [0.28, 0.33, 0.42];
    var limeStroke = [0.76, 0.96, 0.24];

    // =========================================================================
    // 01 · GRID (0.0 - 1.5s)
    // Master Null drives Cell W/H up, Gap tightens, Chamfer down, Roundness = Chamfer * 0.5
    // =========================================================================
    var mGrid = comp.layers.addNull();
    mGrid.name = "M_GRID";
    mGrid.inPoint = 0.0; mGrid.outPoint = 1.5;
    addSliderKeys(mGrid, "Cell W", [0.0, 1.5], [260, 360]);
    addSliderKeys(mGrid, "Cell H", [0.0, 1.5], [160, 224]);
    addSliderKeys(mGrid, "Gap", [0.0, 1.5], [56, 14]);
    addSliderKeys(mGrid, "Chamfer", [0.0, 1.5], [58, 16]);

    var gridPathExpr =
      "var m = thisComp.layer('M_GRID');" +
      "var hw = m.effect('Cell W')('Slider') / 2;" +
      "var hh = m.effect('Cell H')('Slider') / 2;" +
      "var ch = Math.min(m.effect('Chamfer')('Slider'), hw * 0.45, hh * 0.45);" +
      "createPath([[-hw+ch,-hh],[hw-ch,-hh],[hw,-hh+ch],[hw,hh-ch],[hw-ch,hh],[-hw+ch,hh],[-hw,hh-ch],[-hw,-hh+ch]],[],[],true);";
    var gridRoundExpr =
      "var m = thisComp.layer('M_GRID');" +
      "var hw = m.effect('Cell W')('Slider') / 2;" +
      "var hh = m.effect('Cell H')('Slider') / 2;" +
      "Math.min(m.effect('Chamfer')('Slider'), hw * 0.45, hh * 0.45) * 0.5;";

    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 4; c++) {
        var accG = (r + c) % 3 === 0;
        var cardG = addParametricChamferLayer(
          comp, "G_" + r + "_" + c,
          accG ? accentFill : darkFill, accG ? limeStroke : mutedStroke, 3,
          gridPathExpr, gridRoundExpr
        );
        cardG.inPoint = 0.0; cardG.outPoint = 1.5;
        cardG.property("Position").expression =
          "var m = thisComp.layer('M_GRID');" +
          "var w = m.effect('Cell W')('Slider');" +
          "var h = m.effect('Cell H')('Slider');" +
          "var g = m.effect('Gap')('Slider');" +
          "var cx = (" + c + " - 1.5) * (w + g);" +
          "var cy = (" + r + " - 1.0) * (h + g);" +
          "[960 + cx, 560 + cy];";
      }
    }
    addLabel(comp, "01 · GRID", 0.0, 1.5);

    // =========================================================================
    // 02 · CAROUSEL (1.5 - 3.0s)
    // Master Null Offset scrolls continuously in ONE direction (new cards in, old out)
    // Roundness = Chamfer * 0.5
    // =========================================================================
    var mCar = comp.layers.addNull();
    mCar.name = "M_CAROUSEL";
    mCar.inPoint = 1.5; mCar.outPoint = 3.0;
    addSliderKeys(mCar, "Offset", [1.5, 3.0], [0, 2.6]);
    addSliderKeys(mCar, "Chamfer", [1.5], [34]);

    var carPathExpr =
      "var hw = 145, hh = 190;" +
      "var ch = Math.min(thisComp.layer('M_CAROUSEL').effect('Chamfer')('Slider'), hw * 0.45, hh * 0.45);" +
      "createPath([[-hw+ch,-hh],[hw-ch,-hh],[hw,-hh+ch],[hw,hh-ch],[hw-ch,hh],[-hw+ch,hh],[-hw,hh-ch],[-hw,-hh+ch]],[],[],true);";
    var carRoundExpr =
      "Math.min(thisComp.layer('M_CAROUSEL').effect('Chamfer')('Slider'), 145 * 0.45, 190 * 0.45) * 0.5;";

    var totalCar = 10;
    for (var ci = 0; ci < totalCar; ci++) {
      var accC = ci % 3 === 0;
      var cardC = addParametricChamferLayer(
        comp, "CAR_" + ci,
        accC ? accentFill : darkFill, accC ? limeStroke : mutedStroke, 3,
        carPathExpr, carRoundExpr
      );
      cardC.inPoint = 1.5; cardC.outPoint = 3.0;
      cardC.threeDLayer = true;
      var angCode =
        "var off = thisComp.layer('M_CAROUSEL').effect('Offset')('Slider');" +
        "var raw = ((" + ci + " - off) % " + totalCar + " + " + totalCar + ") % " + totalCar + ";" +
        "var rel = raw > " + (totalCar / 2) + " ? raw - " + totalCar + " : raw;" +
        "var a = rel * (Math.PI * 2 / " + totalCar + ");";
      cardC.property("Position").expression =
        angCode + "[960 + Math.sin(a) * 860, 565, (1 - Math.cos(a)) * 620];";
      cardC.property("ADBE Transform Group").property("ADBE Rotate Y").expression = angCode + "-(a * 180 / Math.PI) * 0.85;";
      cardC.property("Opacity").expression =
        angCode + "var deg = Math.abs(a * 180 / Math.PI); linear(deg, 78, 108, 100, 0);";
    }
    addLabel(comp, "02 · CAROUSEL", 1.5, 3.0);

    // =========================================================================
    // 03 · ORBIT (3.0 - 4.5s)
    // Master Null Offset orbits continuously with exaggerated front vs back scale
    // Roundness = Chamfer * 0.5
    // =========================================================================
    var mOrb = comp.layers.addNull();
    mOrb.name = "M_ORBIT";
    mOrb.inPoint = 3.0; mOrb.outPoint = 4.5;
    addSliderKeys(mOrb, "Offset", [3.0, 4.5], [0, 165]);
    addSliderKeys(mOrb, "Chamfer", [3.0], [24]);

    var orbPathExpr =
      "var hw = 105, hh = 76;" +
      "var ch = Math.min(thisComp.layer('M_ORBIT').effect('Chamfer')('Slider'), hw * 0.45, hh * 0.45);" +
      "createPath([[-hw+ch,-hh],[hw-ch,-hh],[hw,-hh+ch],[hw,hh-ch],[hw-ch,hh],[-hw+ch,hh],[-hw,hh-ch],[-hw,-hh+ch]],[],[],true);";
    var orbRoundExpr =
      "Math.min(thisComp.layer('M_ORBIT').effect('Chamfer')('Slider'), 105 * 0.45, 76 * 0.45) * 0.5;";

    var totalOrb = 8;
    for (var oi = 0; oi < totalOrb; oi++) {
      var accO = oi % 2 === 0;
      var cardO = addParametricChamferLayer(
        comp, "ORB_" + oi,
        accO ? accentFill : darkFill, accO ? limeStroke : mutedStroke, 3,
        orbPathExpr, orbRoundExpr
      );
      cardO.inPoint = 3.0; cardO.outPoint = 4.5;
      var oAngCode =
        "var deg = " + (oi * (360 / totalOrb)) + " + thisComp.layer('M_ORBIT').effect('Offset')('Slider');" +
        "var a = deg * Math.PI / 180;";
      cardO.property("Position").expression =
        oAngCode + "[960 + Math.cos(a) * 620, 565 + Math.sin(a) * 235];";
      cardO.property("Scale").expression =
        oAngCode + "var d = (Math.sin(a) + 1) * 0.5; var s = 42 + d * 108; [s, s];";
      cardO.property("Opacity").expression =
        oAngCode + "var d = (Math.sin(a) + 1) * 0.5; 28 + d * 72;";
    }
    addLabel(comp, "03 · ORBIT", 3.0, 4.5);

    // =========================================================================
    // 04 · DECK (4.5 - 6.0s)
    // Master Null Offset sweeps continuously; transition-only 3D flip entering/leaving center
    // Roundness = Chamfer * 0.5
    // =========================================================================
    var mDeck = comp.layers.addNull();
    mDeck.name = "M_DECK";
    mDeck.inPoint = 4.5; mDeck.outPoint = 6.0;
    addSliderKeys(mDeck, "Offset", [4.5, 6.0], [0, 2.5]);
    addSliderKeys(mDeck, "Chamfer", [4.5], [36]);

    var deckPathExpr =
      "var hw = 215, hh = 150;" +
      "var ch = Math.min(thisComp.layer('M_DECK').effect('Chamfer')('Slider'), hw * 0.45, hh * 0.45);" +
      "createPath([[-hw+ch,-hh],[hw-ch,-hh],[hw,-hh+ch],[hw,hh-ch],[hw-ch,hh],[-hw+ch,hh],[-hw,hh-ch],[-hw,-hh+ch]],[],[],true);";
    var deckRoundExpr =
      "Math.min(thisComp.layer('M_DECK').effect('Chamfer')('Slider'), 215 * 0.45, 150 * 0.45) * 0.5;";

    var totalDeck = 7;
    for (var di = 0; di < totalDeck; di++) {
      var accD = di % 2 === 0;
      var cardD = addParametricChamferLayer(
        comp, "DECK_" + di,
        accD ? accentFill : darkFill, accD ? limeStroke : mutedStroke, 3.5,
        deckPathExpr, deckRoundExpr
      );
      cardD.inPoint = 4.5; cardD.outPoint = 6.0;
      cardD.threeDLayer = true;
      var dCode =
        "var off = thisComp.layer('M_DECK').effect('Offset')('Slider');" +
        "var d = " + di + " - 1.0 - off;";
      cardD.property("Position").expression =
        dCode + "[960 + d * 420, 565, Math.min(1, Math.abs(d)) * 420];";
      // Signature transition-only 3D flip: 0 deg at center (d=0) & at rest (|d|>=1), peaks at |d|=0.5
      cardD.property("ADBE Transform Group").property("ADBE Rotate Y").expression =
        dCode + "var ad = Math.abs(d); var bell = ad < 1 ? Math.sin(ad * Math.PI) : 0; (d >= 0 ? -1 : 1) * bell * 62;";
      cardD.property("ADBE Transform Group").property("ADBE Rotate X").expression =
        dCode + "var ad = Math.abs(d); var bell = ad < 1 ? Math.sin(ad * Math.PI) : 0; bell * 16;";
      cardD.property("Opacity").expression =
        dCode + "linear(Math.abs(d), 1.4, 2.2, 100, 0);";
    }
    addLabel(comp, "04 · DECK", 4.5, 6.0);

    // =========================================================================
    // 05 · BENTO (6.0 - 7.5s)
    // Fixed outer frame (1520 x 760), ONLY animating X & Y Split ratios!
    // Roundness = Chamfer * 0.5
    // =========================================================================
    var mBen = comp.layers.addNull();
    mBen.name = "M_BENTO";
    mBen.inPoint = 6.0; mBen.outPoint = 7.5;
    addSliderKeys(mBen, "Split X1", [6.0, 6.75, 7.5], [36, 62, 44]);
    addSliderKeys(mBen, "Split Y1", [6.0, 6.75, 7.5], [60, 38, 54]);
    addSliderKeys(mBen, "Split X2", [6.0, 6.75, 7.5], [62, 35, 58]);
    addSliderKeys(mBen, "Split Y2", [6.0, 6.75, 7.5], [42, 64, 46]);
    addSliderKeys(mBen, "Chamfer", [6.0], [30]);

    var bentoCells = [
      {
        acc: true,
        rect: "var x0=200,y0=180,W=1520,H=760,g=18,m=thisComp.layer('M_BENTO');" +
              "var lx=m.effect('Split X1')('Slider')/100, ty=m.effect('Split Y1')('Slider')/100;" +
              "var x1=x0+W*lx-g/2, y1=y0+H*ty-g/2; return [x0,y0,x1,y1];"
      },
      {
        acc: false,
        rect: "var x0=200,y0=180,W=1520,H=760,g=18,m=thisComp.layer('M_BENTO');" +
              "var lx=m.effect('Split X1')('Slider')/100, ty=m.effect('Split Y1')('Slider')/100;" +
              "var x1=x0+W*lx-g/2, yA=y0+H*ty+g/2, y1=y0+H; return [x0,yA,x1,y1];"
      },
      {
        acc: false,
        rect: "var x0=200,y0=180,W=1520,H=760,g=18,m=thisComp.layer('M_BENTO');" +
              "var lx=m.effect('Split X1')('Slider')/100, rx=m.effect('Split X2')('Slider')/100, ry=m.effect('Split Y2')('Slider')/100;" +
              "var rL=x0+W*lx+g/2, rW=x0+W-rL;" +
              "var x1=rL+rW*rx-g/2, y1=y0+H*ry-g/2; return [rL,y0,x1,y1];"
      },
      {
        acc: true,
        rect: "var x0=200,y0=180,W=1520,H=760,g=18,m=thisComp.layer('M_BENTO');" +
              "var lx=m.effect('Split X1')('Slider')/100, rx=m.effect('Split X2')('Slider')/100, ry=m.effect('Split Y2')('Slider')/100;" +
              "var rL=x0+W*lx+g/2, rW=x0+W-rL;" +
              "var xA=rL+rW*rx+g/2, x1=x0+W, y1=y0+H*ry-g/2; return [xA,y0,x1,y1];"
      },
      {
        acc: false,
        rect: "var x0=200,y0=180,W=1520,H=760,g=18,m=thisComp.layer('M_BENTO');" +
              "var lx=m.effect('Split X1')('Slider')/100, ry=m.effect('Split Y2')('Slider')/100;" +
              "var rL=x0+W*lx+g/2, yA=y0+H*ry+g/2; return [rL,yA,x0+W,y0+H];"
      }
    ];

    for (var bi = 0; bi < bentoCells.length; bi++) {
      var spec = bentoCells[bi];
      var bPathExpr =
        "var r = (function(){" + spec.rect + "})();" +
        "var hw = Math.max(20, (r[2] - r[0]) / 2), hh = Math.max(20, (r[3] - r[1]) / 2);" +
        "var ch = Math.min(thisComp.layer('M_BENTO').effect('Chamfer')('Slider'), hw * 0.4, hh * 0.4);" +
        "createPath([[-hw+ch,-hh],[hw-ch,-hh],[hw,-hh+ch],[hw,hh-ch],[hw-ch,hh],[-hw+ch,hh],[-hw,hh-ch],[-hw,-hh+ch]],[],[],true);";
      var bRoundExpr =
        "var r = (function(){" + spec.rect + "})();" +
        "var hw = Math.max(20, (r[2] - r[0]) / 2), hh = Math.max(20, (r[3] - r[1]) / 2);" +
        "Math.min(thisComp.layer('M_BENTO').effect('Chamfer')('Slider'), hw * 0.4, hh * 0.4) * 0.5;";
      var cardB = addParametricChamferLayer(
        comp, "BEN_" + bi,
        spec.acc ? accentFill : darkFill, spec.acc ? limeStroke : mutedStroke, spec.acc ? 3.5 : 2.5,
        bPathExpr, bRoundExpr
      );
      cardB.inPoint = 6.0; cardB.outPoint = 7.5;
      cardB.property("Position").expression =
        "var r = (function(){" + spec.rect + "})(); [(r[0]+r[2])/2, (r[1]+r[3])/2];";
    }
    addLabel(comp, "05 · BENTO", 6.0, 7.5);

    var outFile = new File("/tmp/chamfergrid_showcase.aep");
    proj.save(outFile);
  } catch (err) {
    var lf = new File("/tmp/cg_err.log");
    lf.open("w");
    lf.write(err.toString() + " @ line " + err.line);
    lf.close();
  }
  app.endSuppressDialogs(false);
})();
